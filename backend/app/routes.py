from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import func, or_
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Contact
from app.schemas import ContactCreate, ContactResponse, ContactUpdate

router = APIRouter(prefix="/api", tags=["contacts"])


@router.get("/health")
def health_check(db: Session = Depends(get_db)):
    try:
        db.execute(func.now())
        return {"status": "ok", "database": "connected"}
    except Exception:
        return {"status": "degraded", "database": "disconnected"}


@router.get("/contacts", response_model=list[ContactResponse])
def list_contacts(
    search: str | None = Query(default=None, description="Search by name, email, or phone"),
    db: Session = Depends(get_db),
):
    query = db.query(Contact).order_by(Contact.name)

    if search:
        term = f"%{search.strip()}%"
        query = query.filter(
            or_(
                Contact.name.ilike(term),
                Contact.email.ilike(term),
                Contact.phone.ilike(term),
            )
        )

    return query.all()


@router.post("/contacts", response_model=ContactResponse, status_code=201)
def create_contact(payload: ContactCreate, db: Session = Depends(get_db)):
    contact = Contact(name=payload.name, email=payload.email, phone=payload.phone)
    db.add(contact)
    db.commit()
    db.refresh(contact)
    return contact


@router.put("/contacts/{contact_id}", response_model=ContactResponse)
def update_contact(contact_id: int, payload: ContactUpdate, db: Session = Depends(get_db)):
    contact = db.query(Contact).filter(Contact.id == contact_id).first()
    if not contact:
        raise HTTPException(status_code=404, detail="Contact not found")

    contact.name = payload.name
    contact.email = payload.email
    contact.phone = payload.phone
    db.commit()
    db.refresh(contact)
    return contact


@router.delete("/contacts/{contact_id}", status_code=204)
def delete_contact(contact_id: int, db: Session = Depends(get_db)):
    contact = db.query(Contact).filter(Contact.id == contact_id).first()
    if not contact:
        raise HTTPException(status_code=404, detail="Contact not found")

    db.delete(contact)
    db.commit()
