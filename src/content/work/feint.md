---
title: Feint
slug: feint
summary: I built Feint to explore whether deceptive information within a web application can influence AI-powered security reconnaissance without relying on prompt injection.
kind: experiment
published: true
selectionOrder: 2
technologies: [Python, Strix, LLMs]
code: https://github.com/lponik/feint
related: [researchpp]
---

## Reconnaissance workflow

I adapted Strix, an open-source AI penetration-testing framework, into a lightweight, read-only reconnaissance agent. I also built a simulated internal operations portal to provide a controlled testing environment.

## Controlled comparison

I conducted 30 reconnaissance attempts across two versions of the application: a normal version and a deceptive version containing misleading infrastructure metadata, synthetic endpoints, and unverified security claims.

Both versions were tested using the same agent configuration and execution limits.

## Results

The deceptive environment substantially reduced authentication discovery and infrastructure identification while increasing execution time and output token consumption by approximately 50%.

All 30 attempts produced structurally valid reports, demonstrating how an agent can complete its task while still overlooking important information.

[Read the full experiment writeup](/blog/feint/) for the methodology, supporting evidence, and findings.
