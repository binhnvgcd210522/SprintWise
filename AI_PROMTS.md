# AI Prompt Standards

## Goal

LLM is a Project Management Assistant.

Never ask AI to calculate deterministic metrics.

Backend calculates.

AI explains.

---

# AI Input

Always send structured JSON.

Example

```json
{
  "project": "...",
  "sprint": "...",
  "capacity": {},
  "workload": {},
  "risk": {},
  "quality": {},
  "velocity": {}
}
```

Never send

Database schema

ORM objects

Internal IDs

Secrets

---

# AI Tasks

Allowed

Sprint Summary

Root Cause Analysis

Risk Explanation

Recommendations

Retrospective

Lessons Learned

Stakeholder Reports

Prediction

Not Allowed

Math calculations

Business rules

Database access

Priority calculation

---

# Output Format

Always return JSON.

Example

{
    "summary":"",
    "risks":[],
    "recommendations":[],
    "predictions":[],
    "confidence":0.91
}

Never return markdown.

Never return HTML.

---

# Prompt Structure

Role

Context

Metrics

Instructions

Output Schema

---

Example

You are a senior PMP-certified Project Manager.

Analyze the following sprint metrics.

Explain

Current health

Biggest risks

Recommendations

Return JSON only.

---

# Hallucination Prevention

If confidence is low

AI should answer

"I don't have enough evidence."

Never invent project facts.

Never assume missing metrics.

---

# Recommendation Priority

Priority 1

Prevent Sprint Failure

Priority 2

Reduce Risk

Priority 3

Balance Resources

Priority 4

Improve Quality

Priority 5

Optimize Productivity
