# Node: `sendMessage`

**Role:** Send an outbound message on an **agent channel** tied to the automation’s **primary agent** (conversational SMS/email/chat/WhatsApp per `CHANNEL`).

## Fields

| Field | Required | Notes |
|-------|----------|-------|
| `channel` | Yes | Prisma `CHANNEL` enum (e.g. `SMS`, `EMAIL`, `LIVE_CHAT`, `WHATSAPP`) |
| `text` | Yes | 1–8000 chars; expressions allowed |
| `emailSubject` | EMAIL | Optional subject |

## Dependencies

- **`primaryAgentId`** on automation must have the channel **connected** (integrations / agent channels).
- Lead must have reachable address for channel (e.g. phone for SMS).

## Plumbing demo

Post–qualification nudge via SMS to `{{lead.phone}}`. Not the same as **`notification`** (operational blast without agent thread semantics).