# HIL and workflow levels

## Authority and decisions

While using the workflow, preserve local instructions, the request, and valid authorization. Record in `decisions.md` the ID, gate, relevant human text, source, scope, source files, and SHA-256 hashes of the versions presented. Do not transcribe private conversation beyond what is needed. Inspect manual files before writing; adapt templates to existing destinations without implicit overwrite.

Authorization follows content and scope. If it remains valid, continue without asking again. Silence, elapsed time, a snapshot, a verdict, or passing tests approve nothing. An editorial change with no decision effect permits recorded reconciliation; a material change requires a decision on the affected part and invalidates the corresponding derivatives. A new hash identifies content, not consent. There is no `auto` mode in v1.

Before asking, prepare a concrete package with sources, scope, consequences, limits, options, and a justified recommendation. Present the context before the question so the person can decide without guessing. Pause only work dependent on the answer. Product approval does not automatically authorize deployment, a paid service, publication, or external configuration. Closing a delivery does not create a commit, push, or deployment.

## Presenting a human question

For every question that requires a user answer, call a suitable native question tool if the current client and mode expose one and the call is permitted. Do not merely write the question in a message when that tool is callable. Present the necessary context before the call. For clear alternatives, ask one objective question, put the recommended option first and mark it as recommended, describe relevant consequences, and preserve free text or another-option input when supported. Use single selection for mutually exclusive choices and multiple selection only for genuinely independent choices.

For an open-ended question, call the native tool with a free-text field when available and suitable; do not invent choices. If no suitable native tool is exposed or the call is unavailable in this mode, ask in clear text. For choices in text, identify the options and recommendation. Record the tool limitation when it affects evidence or continuation; do not simulate a native form or assume that a tool documented for another client is available here.

A preselected option, an opened or closed form, silence, elapsed time, or a timeout is not a human decision. Require an explicit submitted answer, reconcile free-text alternatives with the proposed scope, and keep dependent work in `waiting_hil` until valid authorization arrives. Do not repeat a valid prior decision for unchanged content and scope merely to use a different question interface.

When a question tool returns before the human answers, preserve the ordered question and option mapping in the current decision record or handoff so a later reply can be interpreted. On the next turn, compare the submitted answer with that mapping and the actual questions sent before asking again. A numbered or lettered reply is usable when it maps unambiguously to the presented options; record its meaning and scope, then continue the authorized work. If it is genuinely ambiguous, identify the conflicting question or option precisely. Ending an agent turn while awaiting an asynchronous reply does not close the workflow or approve a gate.

An asynchronous tool's acknowledgement that a question was displayed is not an answer. If the client dismisses its form when the agent sends a final message, keep the turn open and await the submitted answer through an available host wait mechanism. A single wait interval expiring is not a reason to close an otherwise usable form: repeat supported, bounded waits while the answer is pending and the host permits. Stop waiting on a submitted answer, cancellation, user direction, or a real host or session limit; do not busy-poll or promise unlimited availability. Do not send a final message that makes the form unusable while asking the person to answer it. If the session cannot keep the form answerable until submission, treat that tool as unsuitable for this question: ask in clear text, preserve the same context and options, and record the client limitation. Never infer a decision from a waiting interval or a transient form.

## Choose the level — HIL 0

| Level | Signals and result |
| --- | --- |
| `focused` | Unambiguous, local, reversible change without a public contract, critical area, concurrency, or open decision. Up to three production files in one module is a reference point, not automatic authorization. Short plan, proportional review, and acceptance. Record when the request already authorizes product and technical choices. |
| `lean` | Limited change that does not meet every focused signal. Short PRD and compact solution/tasks. HIL 1 and 2 may be one decision on the concrete package; independent review and HIL 3 remain. |
| `complete` | Public contract, critical area, irreversible data, open product/architecture decision, or multiple obligations/modules. PRD, TechSpec, DAG/tasks, HIL 0/1/2/3, and applicable additional gates. |
| `concept-design` | Complete plus design uncertainty: multiple architectures, a subsystem without precedent, three or more modules or a service boundary, or insufficient triage. At least two signals are required, one with evidence. Adds concept and product/design lenses. |

Mark a signal without a source `unknown`; if it could change the level, recommend conservatively and expose the gap. High risk with a known solution does not by itself require deep concept work. The human may choose another level; record consequences, costs, and availability of independent contexts. A new material signal reopens only affected gates.

## Gates and continuation

| Gate | Ready package | Continuation |
| --- | --- | --- |
| HIL 0 | Evidence-backed signals, level, effort, and alternatives | Human choice or explicit prior authorization for the same request. |
| Hypothesis / Brief | First hypothesis and options; then a brief with lenses, limitations, and proposed answers | Human anchors the hypothesis, approves the brief, iterates, or ends; only on the applicable concept branch. |
| HIL 1 | PRD with requirements and acceptance, plus product review where applicable | Approved product permits dependent planning within scope. |
| HIL 2 | TechSpec, DAG/tasks, selected profiles, dependencies, effects, risks, and validation | Authorizes bounded implementation or corrections. |
| Resolution / design ceiling | Classified findings, proposed edits, and cost of another round | Decide fixes, optional pending items, another round, or return to drafting. |
| Exception | New fact, contract impact, options, and a written recommendation | Only dependent work waits; independent authorized work may continue. |
| Visual verification | Current artifact, walkthrough, and evidence | Human checks before overall review for applicable UI or visual results. Without an environment, it remains pending. |
| Qualifications | Optional items with impact and effort | Human chooses fixes or accepts pending items; an absent essential obligation remains blocking. |
| HIL 3 | Corresponding review, integrated evidence, limits, and applicable manual/visual checks | A valid response permits closure and archiving; without one, record `waiting_hil`. |

A pending essential requirement, security obligation, or validation prevents technical success even when the human consents to accept a risk. Describe the open item and route a scope decision where applicable; do not label it an optional qualification. Two rounds without proven progress require diagnosis and an exception. A round ceiling is not approval.
