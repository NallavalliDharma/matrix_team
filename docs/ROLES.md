# Agile Team Roles

This document defines each role on the Team Matrix project, aligned with Scrum best practices and the application's live data.

---

## Product Owner

**Team Member:** Aisha Rahman  
**Email:** aisha.rahman@teammatrix.io

### Purpose
The Product Owner maximizes the value of the product by managing and ordering the product backlog. They represent stakeholder interests and ensure the team builds the right thing.

### Responsibilities
- Define product vision and roadmap for Team Matrix
- Write and prioritize user stories in the backlog
- Set acceptance criteria for each feature
- Accept or reject sprint deliverables
- Communicate with stakeholders and evaluators

### Sprint 1 Tasks
- Prioritize backlog for Sprint 2 (Backlog)

---

## Scrum Master

**Team Member:** Marcus Chen  
**Email:** marcus.chen@teammatrix.io

### Purpose
The Scrum Master ensures the team follows Scrum practices, facilitates ceremonies, and removes impediments so the team can deliver consistently.

### Responsibilities
- Facilitate daily standups, sprint planning, reviews, and retrospectives
- Track and remove blockers
- Coach team on agile principles
- Protect the team from scope creep
- Maintain Jira board hygiene and sprint metrics

### Sprint 1 Tasks
- Coordinate sprint ceremonies and track velocity

---

## Dev Team

**Team Members:** Priya Nair, James Okafor  
**Emails:** priya.nair@teammatrix.io, james.okafor@teammatrix.io

### Purpose
The Development Team is a cross-functional group responsible for delivering potentially shippable increments every sprint — frontend, backend, and database integration.

### Responsibilities
- Implement React UI components and pages
- Build FastAPI REST endpoints and SQLAlchemy models
- Design and maintain MySQL schema
- Write clean, tested, reviewable code
- Participate in estimation and code reviews

### Sprint 1 Tasks
- Design team architecture page (Done) — Priya
- Build skills matrix heatmap (In Progress) — James
- Implement sprint kanban board (Review) — Priya

---

## Tester

**Team Member:** Elena Vasquez  
**Email:** elena.vasquez@teammatrix.io

### Purpose
The Tester ensures quality across all layers — validating features against acceptance criteria, finding defects early, and maintaining test coverage.

### Responsibilities
- Create test plans and test cases for API and UI
- Execute manual and automated tests each sprint
- Log defects in Jira with clear reproduction steps
- Verify fixes and perform regression testing
- Sign off on sprint quality before release

### Sprint 1 Tasks
- Write test cases for API endpoints (To Do)

---

## Role Interaction Matrix

| From \ To | PO | SM | Dev | Tester |
|-----------|----|----|-----|--------|
| **PO** | — | Backlog priorities | User stories | Acceptance criteria |
| **SM** | Sprint goals | — | Blockers | Process coaching |
| **Dev** | Clarifications | Impediments | Code reviews | Bug fixes |
| **Tester** | Defect severity | Quality gates | Bug reports | Test automation |
