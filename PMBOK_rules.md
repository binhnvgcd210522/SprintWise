# PMBOK Business Rules

## Purpose

This document defines deterministic business rules.

These rules MUST NOT be implemented by AI.

All calculations belong to backend services.

AI only explains the results.

---

# Core Metrics

## Capacity

Definition

Actual productive working hours available during a sprint.

Formula

Capacity =
Working Hours
- Meeting Hours
- Leave Hours
- Training Hours
- Support Hours
- Company Holidays

Example

Working Hours = 80

Meetings = 10

Support = 8

Leave = 8

Capacity = 54 hours

---

## Workload

Formula

Workload % =
Estimated Hours
/
Capacity
×100

Threshold

<80%
Healthy

80-100%
Normal

100-120%
High

>120%
Critical

---

## Schedule Variance

SV =
Earned Value
-
Planned Value

SV < 0

Project is behind schedule.

---

## Schedule Performance Index

SPI =
EV
/
PV

Threshold

SPI >=1

Healthy

SPI 0.9-1

Warning

SPI <0.9

High Risk

---

## Resource Utilization

Resource Utilization =
Assigned Hours
/
Capacity

Threshold

Target

80%

Maximum

100%

---

## Risk Score

Risk Score =
0.35 × Workload Score
+
0.25 × Delay Score
+
0.20 × Blocked Task Score
+
0.20 × Quality Score

Normalize score to

0-100

Risk Level

0-30

Low

31-60

Medium

61-80

High

81-100

Critical

---

## Scope Creep

Detect when

Story Points increase after sprint starts

or

New Tasks are added

or

Sprint Goal changes

Severity

<10%

Low

10-20%

Medium

>20%

High

---

## Quality Score

Based on

Bug Rate

Reopen Rate

Failed Build

Rollback

Test Coverage

---

## Critical Path

The longest dependency chain.

Any delay on Critical Path delays release.

AI should explain impact.

Backend calculates path.

---

## Resource Leveling

Goal

Balance workload.

Suggest moving tasks only if

Skill matches

Capacity available

Dependency satisfied

Priority maintained

---

## AI Restrictions

AI MUST NOT

Calculate Capacity

Calculate SPI

Calculate Risk Score

Calculate Workload

Calculate Schedule Variance

AI MAY

Explain metrics

Recommend actions

Generate reports

Predict trends

Summarize sprint health