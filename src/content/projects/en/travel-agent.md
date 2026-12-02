---
title: inovex Travel Agent
summary: A multi-agent business-travel assistant on Databricks that books hotels and trains, with guardrails and tracing.
context: inovex
period: 09/2025 – 02/2026
end: 2026-02
tags: [LangChain, LangGraph, Databricks, MLflow Tracing, React, TypeScript, GitLab CI/CD]
---
The inovex Travel Agent is a multi-agent system hosted on Databricks that acts as a business-travel assistant able to take action, and doubles as a demonstrator for AI-assisted workflows and security concepts such as Zero-Trust Reasoning. I implemented the agent backend with LangChain and LangGraph, including tools, skills and guardrail middleware for hotels, trains and the calendar, and connected a React/TypeScript chat frontend through a local API proxy. Deployment runs through Databricks Asset Bundles and GitLab pipelines for staging and production, with code-quality checks (ruff, biome) and tests (pytest, Playwright); MLflow Tracing monitors the agent workflows in every environment.
