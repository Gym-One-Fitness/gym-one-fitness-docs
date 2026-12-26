# Schema changes and ClubManager imports

[Database guide](README.md) · [Migration plan](../docs/migration.md)

## Foundation baseline

The [API source at e0464cd](https://github.com/Gym-One-Fitness/gym-one-fitness-api/tree/e0464cde600244b4fc4bed3ce64914a6cb6abf23) contains four EF Core migrations. Each context records its history in `__ef_migrations_history` inside its own schema.

| Database and schema | Context | Migration and responsibility |
| --- | --- | --- |
| `gym_one_fitness` · `users` | `UsersDbContext` | [20261224153415_InitialCreate](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/e0464cde600244b4fc4bed3ce64914a6cb6abf23/src/Modules/GymOneFitness.Users/Infrastructure/Persistence/Migrations/20261224153415_InitialCreate.cs) creates the business user and unique issuer/subject mapping. |
| `gym_one_fitness` · `infrastructure` | `OutboxDbContext` | [20261225190942_DurableOutbox](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/e0464cde600244b4fc4bed3ce64914a6cb6abf23/src/BuildingBlocks/GymOneFitness.Infrastructure/Outbox/Migrations/20261225190942_DurableOutbox.cs) creates `outbox_events` and `processed_events` with the pending index. Role grants are applied separately. |
| `gym_one_identity` · `identity` | `IdentityDatabaseContext` | [20261224174043_InitialIdentity](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/e0464cde600244b4fc4bed3ce64914a6cb6abf23/src/Hosts/GymOneFitness.IdentityServer/Data/Migrations/Identity/20261224174043_InitialIdentity.cs) creates the ASP.NET Core Identity tables. |
| `gym_one_identity` · `operational` | `OperationalDatabaseContext` | [20261224174044_InitialOperational](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/e0464cde600244b4fc4bed3ce64914a6cb6abf23/src/Hosts/GymOneFitness.IdentityServer/Data/Migrations/Operational/20261224174044_InitialOperational.cs) creates the Duende operational store, including persisted grants. |

For local proof use the [API integration tests](https://github.com/Gym-One-Fitness/gym-one-fitness-api/tree/dev/tests/Integration/GymOneFitness.IntegrationTests) with disposable PostgreSQL. `UsersPersistenceTests` and `IdentityPersistenceTests` exercise clean installation, repeat execution and rollback. Check both the history rows and the resulting data. The opt-in identity seed and the separate business seeder must produce one Customer and one matching active mapping. Changing the issuer for the same fictional ID must leave the original mapping intact.

The stock Compose setup does not apply these migrations. A successful probe or an offline migration listing cannot establish that the target has the tables, grants or records. The separate [Test session database](../architecture-decisions/0016-browser-sessions.md) belongs to the web server and has no migration in this API baseline. For a rehearsal in Test record the exact target, artefact, histories, counts and failed-write result without printing connection strings or customer data.

## EF Core schema releases

1. Give each DbContext its own schema and migration history table. Place configurations and migrations under the module’s Infrastructure/Persistence directory. Track provider-managed identity migrations separately.
2. Generate a reviewed SQL script or migration bundle. Check extension permissions, locks, dependencies and any data loss. Add new fields compatibly, backfill in bounded batches, verify counts, then tighten constraints. Remove old fields only after older applications stop using them.
3. In CI, migrate an empty database and a representative previous version with fictional data using Testcontainers. Verify schema ownership, foreign keys, constraints and concurrent booking behaviour. Test both the previous and new application release during rollout.
4. Back up and rehearse recovery. Apply the reviewed artefact once per target with dedicated migration credentials. Disable automatic schema changes on API startup. Check history, pending migrations and application health before promotion.
5. If verification fails, stop promotion. Roll back compatible application changes or apply a tested forward repair. Reconcile new live writes before considering restoration.

## Legacy data

Confirm the actual staff system and permitted extraction route. Use authorised APIs, structured exports or supplier assistance. Restrict imports to the [migration schema](schemas/migration.md) and controlled module operations. Raw exports have no place in source control.

Dry-run mappings, validate identities and compare totals by service, currency and billing date. Rehearse interruption and rerun against the same snapshot. Reuse legacy mappings, quarantine uncertain matches and provision staff through verified invitations. Never import passwords or issue live charges as a side effect.

At handover, pause affected writes, capture final changes and confirm one writer per workflow. Reconcile mandates, pending collections, upcoming bookings, credit balances and access before reopening. Require staff sign-off. Preserve necessary ID mappings under a documented retention policy. Remove temporary credentials and purge staging records when approved.
