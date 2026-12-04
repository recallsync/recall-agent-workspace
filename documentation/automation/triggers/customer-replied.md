# Customer replied (trigger)

**Trigger type:** `CUSTOMER_REPLIED`

Enrolls the lead when Recall persists an **inbound lead message** on the conversation (any integrated channel path that uses `createConversationMessage`).

## Filters (`customerRepliedFilters[]`)

Add as many rows as you need in the builder (**Add filter**). **All** configured rows must pass (AND).

| Row type | Behavior |
|----------|----------|
| **Reply channel** | Inbound must be on one of the selected channels. |
| **Tag — Contains** | Lead must have that tag at reply time. |
| **Tag — Does not contain** | Lead must not have that tag. |

**No filters** = any inbound channel enrolls.

On the trigger node, store filters as `customerRepliedFilters[]` (not legacy `replyChannels` / `tagIds` alone). Example row shapes match [../nodes/customer-replied.md](../nodes/customer-replied.md).

## Trigger output (`{{Trigger.item.json}}`)

```json
{
  "reply": {
    "messageId": "…",
    "channel": "SMS",
    "message": "…",
    "createdAt": "2026-12-03T…"
  },
  "leadId": "…",
  "enrollmentTrigger": "CUSTOMER_REPLIED"
}
```

Trigger enroll uses plaintext from the inbound write path. The **Customer replied** branch node re-reads the row and decrypts via `decryptPhiMessageFields` before setting `reply.message`.

Use in Slack, notifications, journey, or downstream IF steps.

## Re-enrollment

Same rule as other triggers: one enrollment row per `(automationId, leadId)`. A new reply **replaces** an active/waiting run and starts fresh with updated trigger output.

## Cancel-on-reply

Enrollments for automations whose trigger is **Customer replied** are **not** cancelled when the lead sends another message (this automation is reply-driven). Flows that include a **Customer replied** branch node are also exempt from cancel-on-reply.