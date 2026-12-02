# Website enquiry path (form → lead)

How a **published funnel form** becomes a **lead** in this business. Runtime is platform (`POST /api/funnels/forms/[formId]/submit`). Workspace agents **do not** call that URL; they **wire** form + page + optional webhook.

## Happy path

1. Form exists, **`isActive: true`**, fields include identity keys the platform understands.
2. Page has a `form` element with that **`formId`** and is **published**.
3. Visitor submits on the live/staging site.
4. Platform:
   - Stores a **FunnelFormSubmission**
   - If **email or phone** is present, **creates or matches a Lead** (`LEAD_SOURCE.LANDING_PAGE`)
   - Appends a **journey** event: `Submitted funnel form "<name>"`
   - If **`externalWebhookUrl`** is set on the form, POSTs the submission outbound (can point at an **automation webhook**)

No lead is created if both email and phone are empty after mapping.

## Field keys the platform maps to the lead

Submission `data` keys (first match wins):

| Lead field | Accepted form field keys |
|------------|---------------------------|
| First / last name | `firstName` / `first_name`, `lastName` / `last_name`, or `name` / `fullName` split on space |
| Email | `email`, `emailAddress`, `email_address` |
| Phone | `phone`, `phoneNumber`, `phone_number`, `mobile` |
| Message | `message`, `description`, `notes`, `comment` |

Plumbing contact form example uses `name`, `email`, `phone`, `zip`, `message` — see `websites/_examples/contact.create.json`. **`zip` is stored on the submission** (and journey metadata); it is **not** a built-in lead column unless you copy it with **`updateLead`** in an automation.

## Optional: enroll an automation

Form submit does **not** auto-enroll automations by itself.

To start a workflow on submit:

1. Automation trigger = **`WEBHOOK`**
2. `automation get <id>` → `webhookPath` (`/api/webhook/automation/<id>`) and `webhookSecret`
3. Public URL: `{RECALL_HOST}{webhookPath}?token={webhookSecret}`
4. Set the form’s **`externalWebhookUrl`** to that URL (`funnel form update`)
5. Map lead identity on the trigger node (`leadMapping` email/phone/name paths into the webhook JSON)

Alternatively keep `LEAD_ENROLLED` and enroll from dashboard / `automation trigger` for tests.

Chat widget / LIVE_CHAT receptionist is a **separate** ingest path (channel agent), not this form POST.

## Checklist

- [ ] Form fields include `email` or `phone` (required for a lead)
- [ ] Form active; page published
- [ ] Optional `externalWebhookUrl` only if you want outbound / automation
- [ ] Test on staging URL from `funnel page get` (`stagingPath` / `livePath`)