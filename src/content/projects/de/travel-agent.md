---
title: inovex Travel Agent
summary: Ein Multi-Agenten-Assistent für Geschäftsreisen auf Databricks, der Hotels und Züge bucht, mit Guardrails und Tracing.
context: inovex
period: 09/2025 – 02/2026
end: 2026-02
tags: [LangChain, LangGraph, Databricks, MLflow Tracing, React, TypeScript, GitLab CI/CD]
---
Der inovex Travel Agent ist ein auf Databricks gehostetes Multi-Agenten-System, das als handlungsfähiger Geschäftsreise-Assistent dient und zugleich KI-gestützte Workflows und Sicherheitskonzepte wie Zero-Trust Reasoning demonstriert. Ich habe das Agenten-Backend mit LangChain und LangGraph implementiert, mit Tools, Skills und Guardrail-Middleware für Hotel, Zug und Kalender, und ein React/TypeScript-Chat-Frontend über einen lokalen API-Proxy angebunden. Das Deployment läuft über Databricks Asset Bundles und GitLab-Pipelines für Staging und Produktion, mit Code-Quality-Checks (ruff, biome) und Tests (pytest, Playwright); MLflow Tracing überwacht die Agenten-Workflows in allen Umgebungen.
