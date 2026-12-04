# Missed call text back (MCTB) automations

| Order | Slug | Role |
|-------|------|------|
| 1 | `miss-call-text-back` | **WEBHOOK** — inbound missed-call / telephony hook; can enroll `mctb-sequence` via `triggerAutomation` |
| 2 | `mctb-sequence` | **LEAD_ENROLLED** — SMS wait/reply sequence for unanswered calls |
| 3 | `customer-replied-mctb` | **CUSTOMER_REPLIED** — when the lead texts back; references sequence id `fcfd5be2-…` |

Sync: `automation get <id>` → update `flow.json` + `automation.yaml` in each folder (buffers in `.temp/`).