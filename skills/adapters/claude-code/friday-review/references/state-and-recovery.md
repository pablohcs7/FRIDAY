# State, ownership, and recovery

## Destinations and owners

Reuse the consuming project's conventions and record one destination map. Without an equivalent, use `docs/friday/features/<slug>/`. Create only artifacts needed for the phase: brief, PRD, TechSpec, `tasks.md`, `tasks/active/`, `tasks/completed/`, `decisions.md`, `checkpoint.json`, `snapshot.md`, and `reviews/<id>/`. Do not move existing files merely to follow the fallback; never maintain competing sources of truth.

| Role | Permitted writing |
| --- | --- |
| Flow coordinator | Checkpoint and decision record. Integrates proposals from other roles without inventing a human decision. |
| Task/fix coordinator | DAG, manifest, and task moves; hands updates to the flow coordinator. |
| Product/solution author | Their contracts and explicitly reconciled derivatives. |
| Executor | Assigned files and handoff for the exact task. Does not change the DAG or global checkpoint. |
| Reviewer | New report and own evidence; does not correct the target while issuing a verdict. |
| Checkpoint | Prepares snapshot and update; persists the index only when acting as designated coordinator without another writer. |

One session may perform roles sequentially while respecting these boundaries. Do not run concurrent writers on the same unit. Without an active coordinator, designate a single responsible writer in the session before updating the index. Delegation requires authorization and real capability; serial execution is normal.

Preserve contracts, decisions, evidence, IDs, and completed plans. An issued report is immutable: a new review references the prior one. Historical artifacts from another delivery do not establish current behavior and must not be retroactively updated; consult current code, tests, and durable documentation.

## Documentary index

The checkpoint example is an authoring aid, not an executable schema or helper. Preserve its proposed fields without promising automated validation. Before writing persistence code, validate formats, enums, and compatibility in its own task.

| Field | Documentary meaning |
| --- | --- |
| `schemaVersion`, `generation` | Illustrative version 1; increment generation only after verified writing. Unknown version prevents automatic use. |
| `featureId`, `objective`, `level` | Exact delivery and outcome; decided level or `null` before HIL 0. |
| `phase` | `triage`, `concept`, `product`, `solution`, `tasks`, `execution`, `review`, `fixes`, `acceptance`, `completed`. |
| `status` | `active`, `waiting_hil`, `paused`, `blocked`, `completed`. |
| `sources` | Existing sources with paths relative to the consuming project's current root; missing sources get no fictional path. |
| `approvedSources` | Entries with `path`, `sha256`, `decisionId`, and `scope`, resolving to real human decisions and content. |
| `pendingHil`, `blockers`, `reviewStatus` | Gate/question/affected items, evidence-backed blockers, and current verdict, or `null` if absent. |
| `correctionRound`, `roundsWithoutProgress` | Counters persisted across sessions, without reset to bypass escalation. |
| `base`, `limitations` | Resolved HEAD or `null` without Git/commit; limitations and evidence of changes, including untracked files. |
| `nextAction` | Concrete action, required capability, and sources/sections to read; may await authorization. |

Document paths are relative to the consuming project's current root; confirm that root and destination map on resumption. Reject paths escaping the root or pointing to unexpected resources. Do not execute inherited absolute paths after a clone or move. Actual owner, PID/host, handles, and local worktree evidence belong in ignored local runtime data such as `.friday/runtime/`; do not version these data, home paths, tokens, or credentials. Check the consuming project's ignore rules before writing runtime data; if the change is unauthorized, leave that part pending and do not write sensitive data.

## Save, pause, and recover

### Context continuity

At coherent boundaries between units and before a large dependent step, consider any context-pressure signal actually exposed by the current host. Prefer a current measured reading; distinguish a host-provided estimate from a measurement, and report unavailable or stale data honestly. Never invent a percentage, window size, token count, or client capability. Upstream thresholds are not universal FRIDAY limits. Without a usable signal, continue authorized work and preserve state at normal boundaries; do not repeatedly ask about context or infer pressure from elapsed time alone.

When a host warns that context is running low, or its reliable reading reaches a threshold configured for that host, prepare a continuity choice. If there is time, finish the current bounded unit; under an urgent signal, stop at the next consistent point and record partial work and the exact next action. Reconcile active writers and processes, persist authoritative sources and verify the checkpoint and snapshot using the steps below. If a process cannot be reconciled or persistence fails, report that limitation and do not claim a safe handoff.

Once the handoff is ready, present the relevant signal and its source, what was completed, pending work and gates, snapshot location and a concrete host-appropriate way to resume if known. Recommend a fresh session when context pressure warrants it; offer continuation where the host permits and preserve free response. Use the question contract in `hil.md`. If the user chooses to continue, preserve that choice and avoid asking again at every boundary unless pressure materially changes or the host requires it. If the host compacts or imposes a hard stop before a choice, retain the checkpoint and resume from actual sources; do not claim a new session was created.

Session continuity and HIL approval are separate decisions. A pending question or gate remains pending across a handoff; no default, timeout, silence, checkpoint, restart, or compaction approves it. A new session is not automatically an independent reviewer. Do not install or configure a context tool, trigger a reset marker, or open a session unless the host capability and authorization for that action are established. When resuming, follow the checks below and respect all still-valid decisions.

1. First update the authoritative contract, decision, handoff, or review. Check actual state, references, obligations, and active writers or processes. An inaccessible handle does not prove completion.
2. Before replacing an existing index, validate its current version and persist an independent copy at a distinct destination without overwriting another still-needed valid copy. Reread the copy, check byte or hash equality against the validated version, and record its destination, generation, and check before replacement. Skill examples, conversation history, and a private copy unavailable to the consuming project do not satisfy preservation. If the current index is invalid, preserve its bytes separately and keep the last valid copy intact; recover from current sources. Record the absence of a prior index on first write.
3. Prepare a temporary index in the same directory, parse JSON, and check types, values, paths, sources, and decisions. Only then replace the index through a safe local operation supported by the environment. Reread the result, compare it to the validated temporary file, and recheck the preserved copy. Record these checks in the handoff. Any failed check leaves persistence pending: preserve originals and partial files, record the limit, and do not claim an intact checkpoint.
4. Record a safe pause only after confirming no active writer or process and complete persistence. Do not estimate context percentage as telemetry. Failed writing or missing sources leave obligations pending; preserve partial files for recovery.
5. On resumption: local instructions → relevant index and decisions → sources, hashes, and actual state → snapshot by triggers → next unit's artifacts. Avoid loading the entire history.
6. Preserve an unreadable or corrupt checkpoint. Reconstruct from the last valid version and current sources without inventing missing approval. Reopen units only with ID, cause, and evidence, preserving history.

A snapshot is a clue, not a contract. Record coverage, validity, and entries with `now`, `on-select`, `on-edit`, and `on-run` triggers; read only matching entries. Changed code, configuration, environment, or scope invalidates the affected review; a file move or status does not prove completion. Updating a hash without analysis does not restore authorization. Without HEAD, `base: null`, file hashes, and a limitation suffice for documentary resumption; never invent a commit.
