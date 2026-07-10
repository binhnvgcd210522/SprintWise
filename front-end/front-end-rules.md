# Frontend Rules

## Responsibilities

Frontend is responsible for

- UI
- User interaction
- State
- API communication

Frontend NEVER contains project management calculations.

---

## Stack

React

TypeScript

Vite

TailwindCSS

Shadcn UI

TanStack Query

React Hook Form

Zod

Zustand

---

## Folder Structure

app/

components/

pages/

hooks/

services/

store/

types/

utils/

layouts/

---

## State Management

Server State

TanStack Query

Global State

Zustand

Local State

React Hooks

Never duplicate state.

---

## API

Never call fetch directly.

Always use API services.

Example

services/projectService.ts

---

## UI

Use reusable components.

Avoid duplicated layouts.

Use loading skeletons.

Use optimistic update when appropriate.

---

## Forms

Use React Hook Form.

Always validate using Zod.

---

## Accessibility

All buttons need labels.

Forms need validation messages.

Keyboard navigation should work.

---

## Performance

Lazy load pages.

Memoize expensive components.

Avoid unnecessary re-render.

---

## Charts

Prefer Recharts.

Charts must display

Capacity

Workload

Risk

Velocity

Burndown

Schedule Variance

---

## AI Components

AI Output must clearly distinguish

Fact

Recommendation

Prediction

Never mix them.

Example

Fact

Current workload is 125%.

Recommendation

Move Task-21.

Prediction

Sprint success probability: 72%.
