# Node: `triggerAutomation`

**Role:** Enroll the **same lead** into another automation (sub-workflow).

## Fields

| Field | Notes |
|-------|-------|
| `targetAutomationId` | Required id |
| `targetAutomationName` | Display cache only |
| `payloadFields` | Up to 50 `{ key, value }` pairs passed as trigger variables |

Reserved keys (do not use in payload): `leadId`, `parentAutomationId`, `parentEnrollmentId`, `parentNodeId`.

## Dependencies

- Target automation exists and is `ACTIVE` (unless test rules apply)
- **Max chain depth 3** — avoid deep nesting

## Plumbing demo

Main “New lead” automation → `triggerAutomation` → long-running nurture sequence.