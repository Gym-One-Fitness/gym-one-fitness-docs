# Test deployment record — <release or feature>

Complete one record for each candidate deployment or re-deployment. Keep earlier records when a candidate changes. This is evidence of deployment and observed behaviour, not a production approval. Use fictional data and redact secrets, tokens, connection strings and identifiable records.

## Candidate and promotion

- Release-candidate ticket:
- Deployment date and operator:
- Environment: Test (called staging in older tickets)
- Promotion PR(s) and target branch: `test`
- Deployment workflow / run URL:
- Previous working candidate or release:
- Rollback or safe-stop reference:

| Repository | `dev` source SHA | Reviewed promotion head SHA | Image digest / build ID | Deployment status |
| --- | --- | --- | --- | --- |
| API | | | | Unverified |
| Mobile | | | | Unverified |
| Web | | | | Unverified |

Record each deploying repository independently. A shared release ticket does not require unrelated repositories to promote together.

## Data and configuration

- Contract revision(s):
- Migration history per database and schema:
- Configuration revision or safe change reference:
- Fictional fixture labels and control counts:
- External integrations disabled and isolation checks:
- Worker / scheduler initial state and intended access:
- Backup or restore reference, if used:

Do not include secret values. A healthy readiness probe alone does not prove that migrations, account mappings or client callbacks work.

## Deployment checks

| Check | Observed result | Evidence link | Status |
| --- | --- | --- | --- |
| Candidate and artefact identity verified | | | Unverified |
| Required CI and promotion review verified | | | Unverified |
| Service health and database migration histories verified | | | Unverified |
| Untrusted build cannot deploy or access protected credentials | | | Unverified |
| External sends and live integrations remain disabled | | | Unverified |
| Rollback or safe-stop path confirmed | | | Unverified |

## Observed Test results

Link the [release checklist](release-checklist.md) for detailed journeys. Summarise only observed results here, including refusals, retries, device checks and recovery where applicable.

- Passed checks:
- Failed checks and linked defect tickets:
- Deferred or unverified checks:
- Actual loss, downtime or recovery time, if measured:

## Re-promotion and decision

- Findings fixed on `dev`:
- New candidate SHA and deployment record:
- Affected checks repeated:
- Remaining risks and follow-up owners:
- Candidate accepted / held / returned for fixes, decision owner and date:

Production promotion is a separate `test` → `main` decision requiring the owning repository’s reviewed manifest and explicit owner approval.
