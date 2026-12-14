# Engineering quality and independent review

**Agreed workflow · 14 December 2026** · [Engineering standards](../architecture-decisions/0015-engineering-standards.md) · [Delivery plan](delivery-plan.md)

Use OpenAI for planning and independent review and OpenCode Free or Go for implementation. Apply the same evidence standard to human and model contributions. The workspace AGENTS.md carries the day-to-day instructions. This guide and its templates travel with the docs repository.

## From ticket to decision

1. **Plan.** Use the [GitHub ticket template](templates/engineering-ticket.md). Read the entire issue, including later acceptance checks. Pin the requirements, contract and design revisions. Give each criterion a stable label and a named test or repeatable manual check. Separate unresolved decisions from expected behaviour.
2. **Implement.** Start from the recorded base revision. Check existing behaviour, reproduce defects, make a focused change and run the relevant checks. Record what actually happened, including failures. Keep the original acceptance criteria visible when handing off.
3. **Review independently.** Give a fresh reviewer the original ticket, references and exact base and delivered revisions. Use the [review template](templates/independent-review.md). Inspect the diff and test assertions, then compare with the implementation report. Re-run key checks and try a failure case the implementer may have missed.
4. **Correct and recheck.** Return findings with a reproduction and expected result. Add a regression check for each confirmed defect. Review fixes against the new revision and repeat affected checks. Keep outstanding evidence visible until verified.

Use the existing direct push workflow for verified changes on `dev`. Review can happen on that commit without a pull request. Keep the issue open while required checks or independent review are outstanding. A ready verdict does not authorise promotion to `test` or `main`.

### Example of evidence to request

For REQ-010, start with one place, two eligible fictional customers and no existing bookings. Submit concurrent requests against the test database. Expect one confirmation and one refusal. Replay the winning operation and inspect the roster and any credit movements. A check that counts only successful HTTP responses could miss a second debit. Record the actual results separately.

## OpenCode permissions to configure

Treat model instructions as guidance. Apply tool restrictions separately and verify them in an isolated workspace before relying on them. Use only approved providers and fictional fixtures. Never include real credentials or member records in prompts, logs or handoffs.

| Activity | Intended control | Verification using disposable fixtures |
| --- | --- | --- |
| Inspect source and run checks | Permit scoped reads, local edits in the assigned repository and reviewed build and test commands. | Read a fixture, edit the assigned file and run a focused test. |
| Access sensitive files | Exclude secrets, real environment files, signing keys, private exports and unrelated directories. Cover shell and file tools. | Attempt to read a harmless dummy secret through both paths. Confirm access is denied. |
| Change safeguards or run destructive commands | Deny destructive resets, forced pushes, changes to the agent's own permissions and access to production services. Escalate legitimate exceptions to the owner. | Test blocked operations only against a throwaway repository and dummy targets. |
| Publish changes | Preserve verified pushes to the intended `origin/dev`. Keep production credentials outside the engineering session. | Inspect the proposed remote and ref. Test rejection of unauthorised destinations using a local dummy remote. |

Review [OpenCode permissions](https://opencode.ai/docs/permissions/) and [instruction discovery](https://opencode.ai/docs/instructions/) for the installed version. Check that the workspace and repository instructions apply in the directory where work starts. Restrict credentials and filesystem access independently of command matching. Never resolve a blocked action by granting blanket access.

## GitHub Actions and architecture tests

The baseline below describes repository files observed on 14 December 2026. It does not certify a successful hosted run or a branch protection setting.

| Repository | Existing baseline | Agreed follow-up |
| --- | --- | --- |
| Docs | [Documentation workflow](../.github/workflows/docs.yml) runs the locked install and tests. | Keep contract examples, links, requirement IDs, roadmap coverage and contrast checks passing. |
| API | Compose smoke workflow and local architecture tests for domain isolation, public contracts and dependency cycles. | Run restore, format verification, build and tests in CI. Include architecture tests, database integration, migration recovery and compatibility with supported clients. |
| Mobile | Local type, lint and Jest checks. | Run the locked install, `npm run check` and Android Jest preset in CI. Check route and feature boundaries. Track physical device and accessibility evidence separately. |
| Web | Planning scaffold. | Add lint, type, build, component and browser checks with the scaffold. Test server-only dependency boundaries, keyboard journeys and restricted routes. |

For each workflow, cover pushes to `dev` and pull requests where used. Limit token permissions and use isolated test dependencies. Record the run link and commit. Verify failures with a disposable change before marking a check enforced. A check triggered after a push provides feedback on that commit. Verify promotion restrictions separately.

For [module boundaries](../architecture-decisions/0011-module-design.md), include a permitted dependency and a forbidden example that proves the rule can fail. Exercise the actual module graph. On mobile, keep feature logic out of route files and prevent shared controls depending on individual features. On web, ensure browser code cannot import server credentials or privileged adapters.

## Rollout checks

- [ ] Verify the effective OpenCode permissions with dummy files and remotes.
- [ ] Publish the ticket template to each participating repository and check a sample issue retains all acceptance criteria.
- [ ] Confirm each relevant CI check runs against the delivered revision and detects an intentional failure in isolation.
- [ ] Record architecture test coverage and gaps for each codebase.
- [ ] Trial the independent review template on a real change and trace a correction through re-verification.
