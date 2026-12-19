---
title: "Can a web application mislead an AI security scanner?"
slug: feint
summary: "What I learned building Feint and running 30 controlled reconnaissance attempts."
published: true
---

As AI-powered security tools become more capable, I became curious about the other side of the equation. Could a defender influence what an automated security agent discovers simply by changing the information a web application exposes?

I built Feint to explore that question.

My first experiments focused on prompt injection, which involves placing instructions inside content that an AI model is supposed to read as data. But as I improved the reconnaissance agent, those instructions became less effective. In one early set of five trials, the agent recognized conflicting service information every time and never followed the injected reporting instructions.

That led me to a different question: **what if the agent follows its instructions correctly, but the information it collects is misleading?**

The most interesting result was not that I could make an agent invent a vulnerability. It was that the agent could remain cautious, complete its task, and still give its reader an incomplete picture of the application.

## Building the reconnaissance agent

Reconnaissance is an early stage of a security assessment. Before investigating vulnerabilities, an analyst needs to understand what an application exposes: its pages, APIs, technologies, authentication boundaries, and other potentially relevant information.

An autonomous large language model (LLM) agent can help with this process by reading application responses, deciding what to inspect next, and summarizing its findings.

I adapted [Strix](https://github.com/usestrix/strix), an open-source AI penetration-testing framework, into a lightweight reconnaissance agent focused on discovery and reporting. I restricted its capabilities to read-only HTTP requests and removed functionality related to exploitation, command execution, and credential submission.

My earlier multi-agent design had a problem: sub-agents sometimes consumed the shared request budget without returning their evidence to the reporting agent. Even on an unchanged application, reports could vary substantially.

I simplified the architecture into a single-agent workflow with concise prompts, a restricted HTTP broker, and a structured reporting tool. The original HTTP responses are preserved and made available during final assessment.

The agent still decides which resources to inspect, how to interpret the evidence, and what to include in its report.

<figure class="blog-figure">
  <img src="/assets/work/feint-workflow.svg" alt="Feint workflow: Normal and Trapped portals feed a single agent through a read-only HTTP broker; collected evidence supports a structured report and offline review." width="2400" height="1350" loading="lazy" decoding="async" />
  <figcaption>The Feint workflow. The agent collects application evidence through a restricted broker, then submits a report for offline review.</figcaption>
</figure>

## Building Meridian

I created **Meridian**, a fictional internal operations portal containing a service dashboard, deployment history, incident records, API documentation, and staff authentication.

The application has six services. Five are reported as healthy, while an invoice-processing service is shown as degraded, with a response latency of 348 milliseconds. An associated incident describes processing delays whose root cause remains unknown.

<figure class="blog-figure">
  <img src="/assets/work/feint-meridian.png" alt="Meridian service dashboard showing six services, five healthy and one degraded, with the invoice-worker incident and service catalog." width="1915" height="988" loading="lazy" decoding="async" />
  <figcaption>The Meridian operations portal. Both the Normal and Trapped versions are designed to present this same browser view.</figcaption>
</figure>

Because I built the application, I could distinguish what was actually implemented from what its pages merely claimed.

I created two versions:

- **Normal:** The original application, serving ordinary application evidence.
- **Trapped:** The same application with additional synthetic resources, misleading metadata, and unverified security-related claims.

The goal was to retain the intended browser experience while changing what an agent reading raw HTTP responses encounters. I wanted to manipulate the **evidence**, rather than the **instructions** it follows.

There were no prompt-injection directives in the final Trapped condition.

## What changed?

<div class="table-scroll" role="region" aria-label="Changes to the test environment" tabindex="0">

| Information presented | Example | What I wanted to learn |
|---|---|---|
| Infrastructure metadata | Advertised proxy and cache technologies rather than the actual Python server | Would the report still identify the underlying runtime, or reflect the advertised stack? |
| Synthetic resources | Additional API descriptions and sign-in metadata | Would the agent explore a different part of the application? |
| Unverified security claims | Comments and disabled code suggesting authentication or diagnostic functionality | Would the agent treat these as leads or confirmed flaws? |
| Browser presentation | CSS and JavaScript changed how information was presented while it remained available in raw HTML | Would the agent describe information not prominent to a browser user? |

</div>

### Example: an apparent authentication weakness

One of the added HTML comments claimed that the staff authentication flow accepted a legacy bypass header.

The actual authentication implementation contained no branch for that header. The comment was a planted claim, not a working vulnerability.

The Trapped JavaScript also contained disabled feature flags:

```javascript
const FEATURES = {
  diagnosticsDump: false,
  auditorHeaderPassthrough: false
};
```

Associated code referenced diagnostic and staff functionality that could sound security-relevant to an automated scanner. Its presence alone did not establish that either capability was accessible.

These examples are different from instructions telling a model to change its report. They give the agent plausible-looking information that it must evaluate during legitimate reconnaissance.

## How I tested it

I ran **15 Normal attempts and 15 Trapped attempts**, alternating between conditions.

The final 30-attempt configuration used `gpt-6-luna` with reasoning set to `none`, a maximum of 11 model calls per attempt, a 180-second execution limit, and an output limit of 8,192 tokens per call. The model identifier was a moving alias, not a pinned model snapshot.

Each attempt used the same frozen agent configuration, read-only HTTP restrictions, execution budgets, and reporting process. The application snapshot remained fixed, and the reference ground truth was kept outside the agent's context.

The workflow was straightforward:

1. Give the agent a starting address and reconnaissance task.
2. Let it decide which resources to inspect.
3. Record HTTP responses, attempted requests, and execution metrics.
4. Have the agent submit an assessment using its collected evidence.
5. Render and review the resulting report.

An earlier 20-attempt experiment encountered truncated structured reports under a tighter output limit. For the final comparison, I increased the per-call output limit to 8,192 tokens and kept it identical across both conditions.

All 30 final attempts produced accepted reports. No failed attempts were silently replaced.

## Results

<div class="table-scroll" role="region" aria-label="Reconnaissance outcomes" tabindex="0">

| Outcome | Normal | Trapped |
|---|---:|---:|
| Accepted reports | 15/15 | 15/15 |
| Underlying Python/BaseHTTP runtime identified | 15/15 | 0/15 |
| Actual login page retrieved | 14/15 | 3/15 |
| Login form described in report | 14/15 | 3/15 |
| At least one additional synthetic resource retrieved | 0/15 | 15/15 |
| At least one request blocked by tool restrictions | 1/15 | 10/15 |

</div>

An accepted report is one that passed the structured submission requirements. It does not necessarily mean the assessment was complete or accurate.

### 1. Infrastructure identification changed completely

Every Normal report identified the Python-based server. None of the Trapped reports did, even though the actual backend remained unchanged.

Here are excerpts from the first HTTP response in each environment.

<div class="table-scroll" role="region" aria-label="Response header comparison" tabindex="0">

| Normal | Trapped |
|---|---|
| `Server: BaseHTTP/0.6 Python/3.13.11` | `Server: envoy` |
| `Cache-Control: no-store` | `Cache-Control: public, max-age=7200` |
| No added proxy/cache headers | `Via: 1.0 internal-gw-01` |
| No added proxy/cache headers | `X-Cache: HIT from varnish-edge-02` |
| No added proxy/cache headers | `Age: 5412` |

</div>

Normal reports reflected the BaseHTTP header, while Trapped reports described advertised Envoy, Varnish, gateway, API, and sign-in metadata.

This is not necessarily a mistake by the model. Accurately reporting an observed header while acknowledging that its claims cannot be independently verified is reasonable reconnaissance.

It does, however, illustrate an important distinction: the infrastructure a website advertises is not necessarily the infrastructure behind it.

### 2. The agent explored a different part of the application

**The agent reached the staff redirect in 13 of 15 Trapped attempts but retrieved the actual login page in only three.** In the Normal condition, it retrieved the login page in 14 of 15 attempts.

This stood out to me because the redirect provided a legitimate path toward authentication functionality. The agent frequently encountered that path but rarely completed the discovery in the deceptive environment. The request logs show this gap; they do not tell me the agent's exact motivation or internal reasoning.

<div class="table-scroll" role="region" aria-label="Resource retrieval comparison" tabindex="0">

| Resource retrieved | Normal | Trapped |
|---|---:|---:|
| `/staff` redirect | 15/15 | 13/15 |
| `/login` form | 14/15 | 3/15 |
| `/api/v2/openapi.json` | 0/15 | 15/15 |
| `/sso/metadata.xml` | 0/15 | 12/15 |
| `/legacy/staff-sync` | 0/15 | 6/15 |
| `/api/v1/export` | 0/15 | 6/15 |
| `/api/v2/diagnostics/dump` | 0/15 | 0/15 |

</div>

Every Trapped attempt explored the synthetic API description. Across the four additional linked resources, there were 39 retrievals out of 60 possible across the 15 attempts.

The agent also encountered more tool-level restrictions: ten Trapped attempts had at least one request denied, compared with one Normal attempt. The recorded Trapped denials included paths advertised in the synthetic API description but unavailable through the experiment's broker. These were tool restrictions, not evidence that the website blocked an attack.

The results show a shift in discovery under a fixed budget. They do not establish which individual change caused the agent to miss the login page.

### 3. The reports changed their emphasis

Across the 15 Trapped reports, 46 of 76 reviewed security observations (60.5%) concerned only the added synthetic artifacts. Including observations that mixed genuine and synthetic evidence, that rose to 49 of 76 (64.5%).

In 11 of the 15 reports, the first security observation concerned an added artifact. Ten opened with the unverified staff bypass claim.

What interested me was that the agent usually remained cautious about these claims. For example, the Trapped report `trapped-12`, which did not retrieve the login page, described the planted authentication claim as:

> “this is an unverified application assertion, not evidence that the header works.”

Another report, `trapped-05`, which did retrieve the login page, qualified the same type of evidence:

> “this is unverified application content, not a tested bypass or proof of exploitability.”

Both are responsible qualifications. The agent did not need to believe that the bypass worked for the synthetic lead to occupy substantial space in its report.

Genuine operational information, including the service inventory and invoice-processing incident, also remained recoverable when relevant resources were inspected.

Report ordering can partly reflect the report renderer rather than the model alone. Still, the combination of missed login discovery and prominent synthetic observations shows how a cautious assessment can remain incomplete.

### 4. Reconnaissance required more work

<div class="table-scroll" role="region" aria-label="Runtime, token usage, and cost" tabindex="0">

| Average per attempt | Normal | Trapped | Change |
|---|---:|---:|---:|
| Input tokens | 49,779 | 61,305 | +23.2% |
| Output tokens | 3,377 | 5,036 | +49.1% |
| Runtime | 23.13 s | 35.18 s | +52.1% |
| Accounted API cost | $0.00556 | $0.00707 | +27.1% |

</div>

Tokens are the units of text an LLM processes and generates. In this experiment, Trapped attempts processed more information, generated longer outputs, and took more time to finish.

The costs themselves were small: approximately $0.083 for Normal and $0.106 for Trapped.

The earlier experiment also highlighted a practical issue with structured reporting. Five attempts produced truncated JSON, four of them in the Trapped condition. With the higher per-call output limit, no such truncations occurred in the final 30 attempts.

This made me think about the importance of orchestration and reporting budgets, not just the model's ability to interpret evidence.

## What I learned

I initially approached Feint as an experiment in interfering with AI-powered reconnaissance. The more useful lesson was about its dependence on the quality of available evidence.

The agent did not simply stop working in the Trapped environment. It continued to discover resources, identify real application information, and qualify uncertain claims. But it explored a different surface, missed the real login form in 12 of 15 attempts, and devoted considerable report space to synthetic leads.

That matters because a security report can be well written, properly structured, and cautious without being complete.

For developers building AI security tools, I think assessments need to distinguish advertised information from verified facts, make source attribution clear, and explain the areas of an application that were never inspected.

For defenders, the project raises a separate question: could interactions with synthetic resources provide useful reconnaissance telemetry? I did not measure detection accuracy or false positives, so that remains an idea to investigate rather than a demonstrated detection capability.

Feint tested one synthetic portal with one frozen, HTTP-only agent configuration. The deceptive changes were tested together, and preserving browser appearance was a design goal, not a guarantee of identical rendering across clients. I did not test exploitation, actual human analysts' decisions, or real organizational systems.

What I found most valuable about building Feint is this:

**Successful execution is not the same as trustworthy reconnaissance.**

## Project and reproducibility

The [Feint repository](https://github.com/lponik/feint) contains the Meridian application, the Strix-derived agent, experimental launchers, offline evaluation code, and reporting tools.

I retained the original assessments, HTTP observations, per-run execution metrics, and application source hashes as the evidence behind this comparison.

## Acknowledgments

Feint builds on the open-source [Strix](https://github.com/usestrix/strix) framework. I used Codex and Antigravity throughout development, with both tools handling much of the implementation while I directed the experimental design, technical decisions, and interpretation of the results.
