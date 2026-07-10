# Architecture

## High Level

Jira/OpenProject

↓

Integration Service

↓

Project Database

↓

PMBOK Intelligence Engine

↓

AI Recommendation Engine

↓

Dashboard

---

## Layers

Presentation

↓

Application

↓

Domain

↓

Infrastructure

Never access database directly from controllers.

Controllers call services.

Services contain business logic.

Repositories access database.

---

## Main Modules

Authentication

Workspace

Project

Sprint

Task

Integration

Risk

Capacity

Schedule

Quality

AI

Notification

Reporting

---

## Intelligence Flow

External Data

↓

Normalization

↓

Metrics Calculation

↓

Risk Calculation

↓

AI Analysis

↓

Dashboard

AI should never calculate metrics.

Only explain metrics.

---

## PMBOK Intelligence Engine

Contains deterministic calculations.

Examples:

Capacity

Workload

SPI

SV

Risk Score

Critical Path

Scope Change

These calculations should never use LLM.

---

## AI Layer

Input

Project Metrics

↓

Prompt Builder

↓

LLM

↓

Structured Response

↓

Frontend
