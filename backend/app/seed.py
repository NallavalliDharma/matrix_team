from sqlalchemy.orm import Session

from app.models import Contact


def seed_database(db: Session) -> None:
    if db.query(Contact).count() > 0:
        return

    sample_contacts = [
        Contact(name="Aisha Rahman", email="aisha@example.com", phone="+91 98765 43210"),
        Contact(name="Marcus Chen", email="marcus@example.com", phone="+91 91234 56789"),
    ]
    db.add_all(sample_contacts)
    db.commit()
