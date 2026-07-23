# Collaboration — GitHub & Jira

## GitHub Repository

| Field | Value |
|-------|-------|
| **Repository Name** | `team-matrix` |
| **Visibility** | Public (or Private per instructor requirement) |
| **Default Branch** | `main` |
| **Tech Stack Labels** | `react`, `fastapi`, `mysql`, `agile` |

### Branch Strategy

| Branch | Purpose |
|--------|---------|
| `main` | Production-ready code |
| `develop` | Integration branch for sprint work |
| `feature/*` | Individual feature branches |
| `fix/*` | Bug fix branches |

### Commit Convention

```
feat: add skills matrix heatmap
fix: correct sprint task status update
docs: update team architecture diagram
```

### Pull Request Workflow

1. Create feature branch from `develop`
2. Implement changes with descriptive commits
3. Open PR with summary and test plan
4. Require at least 1 team member review
5. Merge after CI/checks pass

### Suggested Collaborators

Add your team members as collaborators on GitHub:

```
Settings → Collaborators → Add people
```

---

## Jira Project

| Field | Value |
|-------|-------|
| **Project Key** | `TM` |
| **Project Name** | Team Matrix |
| **Board Type** | Scrum |

### Issue Types

| Type | Usage |
|------|-------|
| Epic | Major features (Dashboard, Skills Matrix, Sprint Board) |
| Story | User-facing functionality |
| Task | Technical work items |
| Bug | Defects found during testing |

### Sample Epics & Stories

| Key | Summary | Assignee Role |
|-----|---------|---------------|
| TM-1 | Epic: Team Dashboard | Product Owner |
| TM-2 | As a SM, I want an org chart so I can visualize team hierarchy | Developer |
| TM-3 | As a PO, I want a skills matrix to identify gaps | Developer |
| TM-4 | As a tester, I want API test cases documented | Tester |
| TM-5 | As a dev, I want a kanban board for sprint tracking | Developer |

### Sprint Ceremonies (Jira + GitHub linked)

| Ceremony | Frequency | Jira Artifact |
|----------|-----------|---------------|
| Sprint Planning | Start of sprint | Sprint backlog in Jira |
| Daily Standup | Daily | Update issue status |
| Sprint Review | End of sprint | Demo linked to GitHub release tag |
| Retrospective | End of sprint | Confluence/Jira retro board |

---

## Linking Jira ↔ GitHub

1. Install **GitHub for Jira** integration from Atlassian Marketplace
2. Connect your GitHub repository
3. Reference Jira keys in commits: `feat(TM-3): add skills matrix API`
4. PR descriptions auto-link to Jira issues

---

## Team Contact Table

| Name | Role | GitHub | Jira |
|------|------|--------|------|
| Aisha Rahman | Product Owner | @aisha-rahman | TM (PO) |
| Marcus Chen | Scrum Master | @marcus-chen | TM (SM) |
| Priya Nair | Developer | @priya-nair | TM (Dev) |
| James Okafor | Developer | @james-okafor | TM (Dev) |
| Elena Vasquez | Tester | @elena-vasquez | TM (QA) |

> Replace GitHub usernames with your actual team member accounts before submission.
