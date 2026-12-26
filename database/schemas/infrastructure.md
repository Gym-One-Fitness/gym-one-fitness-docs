# Reliable operations and configuration

Schema `infrastructure` · APP-008 · REQ-079 · [Catalogue](../README.md)

These tables are design proposals except the Foundation outbox. [API #10](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/10) implements `outbox_events` and `processed_events` in migration `20261225190942_DurableOutbox`: commit a fictional business change and its event together, deliver to a registered in-process handler and commit the local effect, marker and acknowledgement together. The Worker waits for the migration and runtime column grants before polling.

## Tables

Apply [common columns and types](../conventions.md) to every row below. A trailing `?` marks a nullable field.

| Table | Additional columns | Rules |
| --- | --- | --- |
| `idempotency_keys` | `actor_id uuid`, `operation text`, `request_key text`, `request_hash text`, `outcome_ref text?`, `expires_at instant` | Unique actor, operation and key. Bind to the request hash. |
| `outbox_events` | `event_type text`, `aggregate_id uuid`, `payload jsonb`, `available_at instant`, `attempts int`, `locked_by text?`, `locked_until instant?`, `delivered_at instant?`, `exhausted_at instant?`, `last_error text?` | Commit with business writes. Pair the lease fields. A row can be leased, delivered or exhausted at most once at a time. Store only a sanitised error classification (64 characters maximum). Minimise payloads and exclude clinical data. |
| `processed_events` | `consumer text`, `event_id uuid`, `processed_at instant` | Unique consumer and event. Save with local outcome. Runtime roles can insert and read keys but cannot change or delete markers. |
| `feature_flags` | `name text`, `enabled boolean` | Unique key. Audit changes. Never override authorisation. |
| `content_pages` | `slug text`, `revision int`, `body text`, `published_at instant?` | Unique slug and revision. Provisional home for managed content pending CMS selection. |

## Relationships

```mermaid
erDiagram
    users__users ||--o{ idempotency_keys : actor_id
    outbox_events ||--o{ processed_events : event_id
```

A double underscore separates an external schema from its table. The reference list includes self-references.

| Column | Target primary key | Relationship |
| --- | --- | --- |
| `idempotency_keys.actor_id` | [`users.users`](users.md) | Module reference |
| `processed_events.event_id` | `infrastructure.outbox_events.id` | Foreign key |
