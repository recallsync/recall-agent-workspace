# Node: `slackMessage`

**Role:** Post a message to a Slack channel (internal team alert).

## Fields

| Field | Notes |
|-------|-------|
| `channelId` | Slack channel id |
| `channelName` | Optional display cache |
| `text` | Message body; expressions allowed |

## Dependencies

**Slack integration** connected for the business.

## Plumbing demo

Optional: notify office channel on new high-urgency webhook lead.