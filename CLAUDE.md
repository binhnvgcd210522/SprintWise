# SprintWise AI - Global Rules

## Project Overview

SprintWise AI is an AI-powered Project Intelligence Platform.

The system integrates with Jira and OpenProject to collect project data,
analyzes project health using PMBOK principles,
and provides AI-powered recommendations, predictions, and reports.

The goal is NOT to replace Jira.

The goal is to become an intelligent project management assistant.

---

## Core Principles

Always prefer:

- Clean Architecture
- SOLID
- DRY
- KISS
- YAGNI

Never create duplicated business logic.

Business logic must stay inside backend services.

Frontend should never calculate project metrics.

---

## Coding Style

Write readable code.

Prefer descriptive variable names.

Avoid abbreviations.

Functions should do ONE thing.

Maximum function length:
40 lines.

Maximum file length:
300 lines when possible.

---

## Documentation

Every public service should contain comments.

Complex algorithms should explain WHY.

Never comment obvious code.

---

## Error Handling

Never swallow exceptions.

Return meaningful errors.

Log unexpected exceptions.

---

## Testing

Every business service should have unit tests.

Critical calculation must be tested.

Examples:

- Capacity
- Risk Score
- Schedule Variance
- Workload

---

## AI Usage

AI is only responsible for

- Explanation
- Recommendation
- Prediction
- Summarization

AI NEVER calculates project metrics.

Metrics are deterministic.

Backend calculates them.

AI explains them.

---

## PMBOK Principles

Every feature should consider:

- Scope
- Schedule
- Resource
- Risk
- Quality

Do not build features that ignore project management concepts.

---

## Security

Never expose API Keys.

Never trust client input.

Validate everything.

Use JWT authentication.

---

## Git Rules

Small commits.

Meaningful commit messages.

Never commit secrets.

Never commit generated files.

---

## Preferred Tech Stack

Frontend

- React
- TypeScript
- Tailwind
- TanStack Query
- Zustand

Backend

- NestJS
- PostgreSQL
- Prisma
- Redis

AI

- OpenAI API
- LangChain
- Vector Database (future)

Deployment

- Docker
- GitHub Actions
