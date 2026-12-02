# Node: `meeting`

**Role:** Create or update a **Meeting** record from webhook/scheduling payload fields (Cal.com-style defaults).

## Fields

Expression-backed defaults include:

- `externalId`, `previousExternalId`
- `startTime`, `meetingUrl`
- `status`, `messageOfLead`
- `rescheduleReason`, `cancellationReason`

## Dependencies

Usually a **WEBHOOK** trigger with scheduling provider payload. Paths like `{{Trigger.item.json.payload.startTime}}`.

## Plumbing demo

Use when booking tool webhooks into Recall; native booking tools may come later.