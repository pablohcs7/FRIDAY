# TASK-ID — Task title

[Português (Brasil)](../../plans/TASK-TEMPLATE.md)

> **Status:** PLANNED
>
> **Stage:** stage name

## Objective

Define the observable outcome and delivery-specific criteria.

## Sources of truth

Consult AGENTS, relevant sources, EXECUTION-STATE, and the approved specification or stage plan. Reference only existing documents, with valid relative paths.

## Dependencies and authorization

Record required tasks and conditions, authorized scope, and already valid HIL decisions. State explicitly when there are no dependencies.

## Identified state

Describe only the facts needed for execution: structure, existing implementations, conventions, validations, and limits. Do not use this section as a development diary.

## Scope and exclusions

Define the deliverable and the limits that inference must not expand.

## Decisions allowed autonomously

Identify local, reversible details that can be resolved within the authorization. Material decisions about product, architecture, security, data, contracts, infrastructure, or scope require HIL with a concrete proposal.

## ADRs and impacts

Record durable decisions and possible effects on APIs, installation, persistence, compatibility, security, and observability. State when an impact or migration does not apply.

## Implementation plan

Describe verifiable steps, with dependencies, expected result, and evidence. Reconcile the plan before a material deviation.

## Expected files and modules

Identify relevant locations without creating speculative structures or empty files for future features.

## Validation strategy

Define applicable checks, real commands, required environment, and limitations. Reuse available tools. Declare lint, typecheck, tests, and build passed only when executed; explicitly mark inapplicable checks.

## Known risks

Record concrete risks, their source, and treatment. Keep unavailable decisions or evidence pending.

## Acceptance criteria

- [ ] Specific result delivered and verified.
- [ ] Applicable validations completed, with limitations recorded.
- [ ] Durable documentation and decisions updated.
- [ ] All changes reviewed and limited to scope.
- [ ] Execution state updated; completed plan moved to `completed/`.

Add task-specific criteria before implementation.

## Execution result

Fill in when completing or blocking: status, delivery summary, commands and results, impacts, material deviations, and continuity. Report commit, push, and CI only when they exist and belong to the authorization; otherwise state their absence.
