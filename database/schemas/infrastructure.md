# Reliable operations and configuration

Schema `infrastructure` · APP-008 · REQ-079 · [Catalogue](../README.md)

These tables are design proposals. [API #10](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/10) defines the first exercise: commit a fictional change and its outbox event together, deliver to a local sink and verify one durable effect after interrupted acknowledgement. The [Foundation migrations](../migrations.md#foundation-baseline) do not yet create an outbox.

## Tables

Apply [common columns and types](../conventions.md) to every row below. A trailing `?` marks a nullable field.

| Table | Additional columns | Rules |
| --- | --- | --- |
| `idempotency_keys` | `actor_id uuid`, `operation text`, `request_key text`, `request_hash text`, `outcome_ref text?`, `expires_at instant` | Unique actor, operation and key. Bind to the request hash. |
| `outbox_events` | `event_type text`, `aggregate_id uuid`, `payload jsonb`, `available_at instant`, `attempts int`, `delivered_at instant?` | Commit with business writes. Minimise payloads and exclude clinical data. |
| `processed_events` | `consumer text`, `event_id uuid`, `processed_at instant` | Unique consumer and event. Save with local outcome. |
| `feature_flags` | `name text`, `enabled boolean` | Unique key. Audit changes. Never override authorisation. |
| `content_pages` | `slug text`, `revision int`, `body text`, `published_at instant?` | Unique slug and revision. Provisional home for managed content pending CMS selection. |

## Relationships

```mermaid
erDiagram
    users__users ||--o{ idempotency_keys : actor_id
```

A double underscore separates an external schema from its table. The reference list includes self-references.

| Column | Target primary key | Relationship |
| --- | --- | --- |
| `idempotency_keys.actor_id` | [`users.users`](users.md) | Module reference |
