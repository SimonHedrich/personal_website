---
title: Zero-Trust Reasoning framework
summary: A security framework that limits the damage a compromised AI agent can do, with an interactive simulator that shows how untrusted data spreads.
context: inovex
period: 10/2025 – 11/2025
end: 2025-11
tags: [LLM agents, Agent security, JavaScript, SVG]
links:
  - { label: Article on the inovex blog, url: "https://www.inovex.de/de/blog/the-inovex-zero-trust-reasoning-ztr-framework-a-concise-overview/" }
---
Zero-Trust Reasoning (ZTR) is a security and architecture framework for autonomous AI agents. It assumes that an agent can be compromised and limits the damage: as long as the agent's context is tainted by external, untrusted data, write actions and other side effects are blocked. I built an interactive drag-and-drop simulator without external dependencies that shows how taint spreads through a workflow, in low-stakes and high-stakes scenarios, and designed example workflows, from simple read operations to payment routes, that demonstrate policy violations and correct de-tainting.
