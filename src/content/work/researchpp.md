---
title: Research++
slug: researchpp
summary: I built a web research CLI inspired by OpenAI's Research mode to draft reports and review their supporting evidence.
kind: experiment
published: true
selectionOrder: 4
technologies: [Python, LangGraph, Pydantic, Tavily]
code: https://github.com/lponik/researchpp
related: [terris]
---

## Research workflow

LangGraph connects planning, search, extraction, writing, and review. Typed state and Pydantic schemas define the data each stage accepts. Search and extraction run concurrently by subquestion. A failed request leaves the other subquestions available to the workflow.

The writer builds its source list from extracted notes. The review step can request more research or a rewrite. [The workflow code](https://github.com/lponik/researchpp/blob/db1127bf4e80b28da6c0c54c78d79d9b56f3f80b/workflow.py) allows one retry.

## Review limits

In the [saved review](https://github.com/lponik/researchpp/blob/db1127bf4e80b28da6c0c54c78d79d9b56f3f80b/outputs/review.json), the model still requests more research after the retry. The JSON records unsupported sections and revision instructions.

Search snippets can omit context. Model review cannot replace independent fact-checking. The retry limit caps extra API calls, but a report can still need human review.
