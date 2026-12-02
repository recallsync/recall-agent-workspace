# Node: `respondToWebhook`

**Role:** Return HTTP status + body for automations whose trigger uses **`responseMode: RESPOND_TO_WEBHOOK`**.

## Fields

| Field | Default |
|-------|---------|
| `statusCode` | `200` (100–599) |
| `responseBody` | `'{"ok":true}'` (JSON string, max 16000) |

## Dependencies

- Trigger `triggerType: WEBHOOK` with `RESPOND_TO_WEBHOOK`
- Node must run on the webhook request path before the HTTP response completes (flow design)

## Plumbing demo

Rare for plumbing v1; form ingest usually async (`IMMEDIATELY`). Use when an external system needs a synchronous JSON ACK.