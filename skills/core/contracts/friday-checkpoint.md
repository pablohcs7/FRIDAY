# friday-checkpoint

## Trigger

Save or load selective context and prepare resumption of a FRIDAY unit. A snapshot does not replace a contract, handoff, or human approval.

- Positive example: “Save this unit's context and prepare the next action for resumption.”
- Outside this contract: “Approve the solution because the snapshot says it is complete.”

## Inputs and ownership

An unambiguous delivery or unit, partial state, current sources and decisions, and owners or processes to reconcile.

Produce a selective snapshot, proposed index update, and resumption instruction. Only the designated coordinator persists the index.

## Procedure

1. Determine whether to save or load and identify the exact unit. Read instructions, relevant index and decisions, and actual state; do not load the whole history to reconstruct what durable sources already say.
2. When saving, update the authoritative source first. Capture only facts needed for the next action, with source/section, coverage, validity, and triggers. Do not copy an entire PRD, TechSpec, or conversation.
3. Prepare the update for the checkpoint coordinator. If this session takes that role, confirm a single writer before writing. Follow the verified persistence and last-valid-version process in state and recovery; do not promise a nonexistent helper.
4. Before pausing, confirm writers and processes have finished and state is consistent. An inaccessible handle does not prove completion. Preserve an invalid checkpoint and recover from a previous version and current sources without assuming approval.
5. When loading, validate root and paths, hashes, sources, state, and snapshot triggers. A mismatch reduces the summary to a clue; current contract and evidence prevail. An independent reviewer receives only operational facts, without the author's narrative.
6. Without Git/HEAD, use `base: null`, a limitation, and file evidence including manual and untracked files. Report the next authorized action or pending gate; a snapshot or hash does not create consent.

For a context-pressure handoff, follow context continuity in state and recovery: preserve a consistent partial unit and pending human questions, distinguish measured, estimated, and unavailable host signals, verify persistence, and prepare an actionable resumption instruction. A checkpoint cannot create a new session or authorize a gate.

## Capabilities and missing resources

Use this contract's local resources and verified inputs. An existing valid artifact can satisfy an input without recreating the skill that produced it.

If a necessary source, capability, authorization, or environment is missing, record exactly what is missing, the dependent work, and the next possible action. Do not infer tool installation or client configuration, and do not fabricate evidence. Preserve independent authorized work.

## Contextual references

- For level selection, valid prior authorization, or a human decision: [hil.md](../references/hil.md).
- For destinations, ownership, state, or resumption: [state-and-recovery.md](../references/state-and-recovery.md).
- For profile selection, validation, verdicts, or independent contexts and lenses: [quality-and-independence.md](../references/quality-and-independence.md).

## Supporting outputs

Adapt only necessary templates, respecting manual files and existing conventions. Do not create placeholders in the consuming project.

- [snapshot.md](../templates/snapshot.md).
- [checkpoint.example.json](../templates/checkpoint.example.json) is a documentary example, not an executable schema or helper.

## Acceptance and handoff

Existing sources and actual state are reconciled; the owner's index is consistent, corruption is preserved, and the next action is authorized without inventing HEAD.

Report artifacts, sources, checks actually run, limitations, and the next action to the responsible role. Source references provide attribution, not an execution dependency.
