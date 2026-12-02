# Node: `notification`

**Role:** Send **operational** email, SMS, or WhatsApp (templates/Twilio) — distinct from **`sendMessage`** (agent conversational channel).

## Fields

| Field | Notes |
|-------|-------|
| `channel` | `EMAIL`, `SMS`, `WHATSAPP` |
| `emailDelivery` | `BUSINESS_MAIL` or `EMAIL_INTEGRATION` |
| `to` | `{{lead.email}}` or phone |
| `subject`, `body` | Email |
| `from` | SMS sender (Twilio) |
| `templateId`, `bodyValues`, `headerText`, `buttonValues` | WhatsApp template optional |

## Dependencies

- Email: business mail or email integration
- SMS/WhatsApp: Twilio / WhatsApp setup on business

## Plumbing demo

Office alert email when webhook marks `urgent: true` without using agent SMS thread.