# Customer replied (branch)

**Type:** `customerReplied`

Branch step with **true** / **false** handles (same as IF). At run time, Recall finds the **latest** inbound conversation message after **`enrollment.startedAt`** that passes all **`customerRepliedFilters`** (reply channel + lead tag rows).

## Configuration (`customerRepliedFilters[]`)

Same row UI as the **Customer replied** trigger: **Add filter** → **Tag** or **Reply channel**. All rows must match; we use the **latest** qualifying inbound since `enrollment.startedAt`.

| Row type | Meaning |
|----------|---------|
| **Reply channel** | That message must be on one of the selected channels. |
| **Tag** | Lead tags **when this step runs** (contains / does not contain). |

**No filters** = any inbound since enrollment start.

### Filter row JSON (CLI / agents)

```json
{
  "customerRepliedFilters": [
    {
      "id": "crf-1",
      "type": "tag",
      "operator": "contain",
      "tagId": "…",
      "tagName": "missed-call-text-back"
    },
    {
      "id": "crf-2",
      "type": "replyChannel",
      "channels": ["SMS", "WHATSAPP"]
    }
  ]
}
```

Legacy fields `replyChannels`, `tagMatch`, `tagIds` on this node type are migrated to `customerRepliedFilters` when opened in the builder.

## Output (`{{Step name.item.json}}`)

| Field | Description |
|--------|-------------|
| `replied` | `true` if a matching inbound exists |
| `branch` | `true` or `false` (handle id) |
| `messageId` | Conversation message id when `replied` is true |
| `reply.channel` | Channel of the matched inbound |
| `reply.message` | Plaintext body (decrypted when HIPAA encryption applies) |
| `reply.createdAt` | ISO timestamp of the inbound message |

Expressions: `{{Customer replied.item.json.reply.message}}`, etc.

## Typical pattern

```
sendMessage → wait → customerReplied ─true→ notify / journey
                              └─false→ follow-up sendMessage
```

Pair with a **Wait** step before this node so the false branch runs after your timeout.

## Cancel-on-reply

Automations that contain this step **are not cancelled** when the lead replies (so the enrollment can take the true branch after a wait). Other active enrollments for the same lead still cancel on reply as before.