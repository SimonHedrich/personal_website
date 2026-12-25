---
title: Startup Creator multi-agent system
summary: An orchestrator coordinates specialised agents that turn a startup idea into market research, a financial model, a brand and a landing page.
orgs: [inovex]
type: proof of concept
period: 08/2025 – 10/2025
end: 2025-10
tags: [Python, LangChain, LangGraph, Chainlit, OpenRouter, pytest]
---
A multi-agent system that turns a user's idea into a complete business package for a startup. I developed the orchestrator agent that plans the route through the workflow and coordinates specialised sub-agents for ideation, market research with web search, product strategy, financial modelling, logo creation and landing-page generation. A final integration agent merges their outputs into one business report. The system manages its state centrally and reaches the language models through OpenRouter, with a Chainlit interface on top.
