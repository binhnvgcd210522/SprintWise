# Coding Standards

## Naming

Classes

PascalCase

Services

UserService

RiskService

Controllers

ProjectController

Variables

camelCase

Constants

UPPER_CASE

Database

snake_case

---

## File Naming

React

PascalCase.tsx

Hooks

useProject.ts

Services

project.service.ts

Repository

project.repository.ts

DTO

create-project.dto.ts

---

## Function Rules

One responsibility.

Maximum

40 lines.

Avoid nested if.

Extract helper methods.

---

## Clean Code

Prefer early return.

Avoid magic numbers.

Extract constants.

Prefer composition.

Avoid duplicated logic.

---

## API

RESTful naming.

Good

GET /projects

Bad

GET /getProjects

---

## Error Handling

Throw domain exceptions.

Never swallow errors.

Log unexpected errors.

---

## Validation

Always validate request.

Never trust frontend.

---

## Testing

Business logic

Minimum 90% coverage.

Critical modules

Capacity

Risk

Schedule

Quality

AI Prompt Builder

100% coverage.

---

## Git

Branch

feature/

bugfix/

hotfix/

Commit

feat:

fix:

refactor:

docs:

test:

style:

---

## Comments

Explain WHY.

Do not explain WHAT.

Bad

// increment i

Good

// Prevent duplicate sprint calculations caused by webhook retries.

---

## Performance

Avoid N+1 queries.

Use pagination.

Use caching.

Optimize joins.

---

## Security

Parameterized queries.

Escape user input.

Hash passwords.

Use environment variables.

Never expose secrets.

---

## Pull Request Checklist

Code compiles.

Tests pass.

Lint passes.

No duplicated logic.

No secrets.

Documentation updated.

Business rules preserved.