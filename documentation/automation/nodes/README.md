# Automation nodes

Each **`flow.nodes[]`** entry has a `type` field. Fields below are the CLI/runtime **v1** shape (see [flow-and-cli.md](../flow-and-cli.md)).

| `type` | Doc | Summary |
|--------|-----|---------|
| `trigger` | [trigger.md](./trigger.md) | Entry — `LEAD_ENROLLED`, `WEBHOOK`, or `CUSTOMER_REPLIED` |
| `wait` | [wait.md](./wait.md) | Duration, wait-until expression, or fixed local date/time (`UNTIL_SPECIFIC`) |
| `sendMessage` | [send-message.md](./send-message.md) | Agent-channel outbound (SMS, email, chat, …) |
| `respondToWebhook` | [respond-to-webhook.md](./respond-to-webhook.md) | HTTP response for WEBHOOK trigger |
| `if` | [if.md](./if.md) | Branch on conditions (`true` / `false` edges) |
| `customerReplied` | [customer-replied.md](./customer-replied.md) | Branch on inbound since enrollment (`true` / `false`) |
| `slackMessage` | [slack-message.md](./slack-message.md) | Slack channel post |
| `opportunity` | [opportunity.md](./opportunity.md) | Create/update deal on pipeline stage |
| `tags` | [tags.md](./tags.md) | Add/remove lead tags |
| `task` | [task.md](./task.md) | Lead or opportunity notes/tasks |
| `updateLead` | [update-lead.md](./update-lead.md) | Patch lead / custom fields |
| `generateOtp` | [generate-otp.md](./generate-otp.md) | OTP for lead |
| `verifyOtp` | [verify-otp.md](./verify-otp.md) | Verify OTP |
| `meeting` | [meeting.md](./meeting.md) | Upsert meeting from webhook fields |
| `journey` | [journey.md](./journey.md) | Append lead journey event |
| `trackEvent` | [track-event.md](./track-event.md) | CRM tracking event (not pixel) |
| `getReview` | [get-review.md](./get-review.md) | Fetch review record |
| `notification` | [notification.md](./notification.md) | Operational email/SMS/WhatsApp |
| `triggerAutomation` | [trigger-automation.md](./trigger-automation.md) | Enroll same lead in another automation |
| `stopAutomations` | [stop-automations.md](./stop-automations.md) | Cancel this lead’s active/waiting runs in other automations |

## Shared fields

Most step nodes (not `trigger`):

- **`id`** — unique in flow
- **`type`** — literal from table
- **`name`** — display name; used in expressions (optional but recommended)

## Executor order

Workers walk **edges** from the trigger. **`wait`** nodes schedule resume time. **`if`** picks one outbound edge via `sourceHandle`.

## When adding a node in JSON

1. Add node object to `nodes[]`.
2. Add `edges` from upstream node (or from both handles after `if`).
3. Keep graph connected from `entryNodeId`.
4. Read the node’s doc for **dependencies** before marking automation `ACTIVE`.