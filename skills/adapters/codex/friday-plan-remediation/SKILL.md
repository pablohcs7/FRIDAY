---
name: friday-plan-remediation
description: "Turn an evidence-based audit report into reviewable workstreams and destinations; no specific audit tool or automatic implementation is required."
---

# friday-plan-remediation

In Codex, use natural-language selection or explicit `$friday-plan-remediation` mention when supported.

When a user answer is needed, present context and call the native question tool (such as `request_user_input` or `request_user_input_async`) if exposed and callable in this session. For clear alternatives, label the recommended option first and include other options and free response when supported. For open questions, use a free-text question. If the tool is unavailable, ask in clear text and record the limitation when relevant. Defaults and silence never approve. If a native question tool returns before an answer, preserve the ordered questions and options and keep the turn open with a supported wait until submission when the form would otherwise disappear. Repeat bounded waits while unanswered and permitted; stop on answer, cancellation, user direction, or a host limit. If no wait can keep it answerable, use clear text and record the limitation. On the next turn, check the actual question set against the reply before asking again or advancing. Use native progress tools when available.

Read this capability’s [contract](references/contract.md) when invoked. Follow its inputs, ownership, procedure, and acceptance; load references and templates only when the contract calls for them. Do not load other skill bodies to begin.

Preserve project instructions and authorization. Use only real host capabilities; delegation requires authorization and support. Invoking this skill does not approve gates, installation, or publication. If a branch needs an unavailable capability, record the open item and next route.

See [file origins and notices](references/provenance.md) for attribution. This tree contains instructions and local resources, without a checkpoint runtime or helper.
## Language / Idioma

Follow [language guidance](references/language.md) for conversation and generated artifacts. Keep technical IDs, paths, JSON keys, quotations, and notices unchanged.
