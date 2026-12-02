# Workspace

Central brief for this RecallSync **business workspace**.  
`AGENTS.md` = how agents operate here. This file = **who the business is and what we are building.**

---

## Business (Recall tenant)

| | |
|---|---|
| **Workspace** | `recall-agent` (this repo) |
| **Platform** | RecallSync CRM (`https://app.recallsync.com`) |
| **Auth** | API key in `.env` → always `--api-key` on `recallsync` |
| **businessId** | `59a0f4f5-44e1-42f4-9639-2c836c499877` |
| **Display name** | *Unknown from CLI — set when we have it from the dashboard* |
| **CRM state** | Web Receptionist + **Lead Qualified** automation (ACTIVE); `enrollQualified` tool wired. Auto-connect → **Contacting**. Slack **#leads** (`C0CNUANAXS8`) on automation. |
| **Primary agent** | Qualification Agent (`b73f85f7-174e-44e1-9ad5-9b0e5f15e9bf`) |
| **Channel agent** | Web Receptionist — LIVE_CHAT / RECALLSYNC (`f1a67ae5-4004-41e9-ad99-a7b1e5bfe7ac`), paused |

API key is a **prerequisite**. No key → no Recall actions.

---

## Who this is for

**Target:** US independent plumbing companies (~3–20 techs).

**Sell:** We recover and convert website leads they already paid for.  
**Do not sell:** We replace their CRM / ServiceTitan / Jobber.

Buyer mental model: *every form fill and chat gets answered, qualified, and pushed toward a booked, paid job — without hiring another office person.*

This system **sits alongside** existing tools. It is not a full CRM.

---

## What we are building (v1)

**Lead-to-job conversion** for **website enquiries only** (chat widget, contact form, or request-a-quote). **No** missed-call / AI phone receptionist in v1.

Story to prove in ~5 minutes:

1. Visitor submits an enquiry (or opens chat).
2. Agent understands the job and captures contact details.
3. Agent books a visit **or** an estimate using **real** availability from tools.
4. Optional: acknowledges a quote is being prepared by the team.
5. Follows up on quote approval / payment **without inventing numbers**.
6. Lead state stays coherent on the app side (ids, booking ref, quote ref from the platform).

### Agent (product)

A **website receptionist / qualification agent**:

- Friendly local-plumber tone (US English). Helpful dispatcher, not salesy. Short messages; one question at a time when possible.
- Collects: problem/service, location/ZIP (decline out of area per demo rules), urgency/window, name, phone, email.
- Qualifies lightly: emergency vs scheduleable, dispatch vs estimate-first, repeat customer if mentioned.
- **Books only via tools.** Never invents slots, prices, confirmation codes, warranties, or ETAs.
- Quotes/pricing: human-owned. Can send/reference a quote link and follow up. Must not invent dollar amounts.
- Tool failure: brief apology, human/callback handoff, no hallucination.

### Owned in this repo

Agent graph, prompts, tool wiring **against platform APIs**, local testing, demo transcripts/scripts.

### Owned in `recallsync-app`

Platform APIs, leads/journey, quotes, booking routes, embed/widget, plumber dashboard. Coordinate via the user — do not implement platform there from this workspace.

---

## Folder map (this repo)

```
WORKSPACE.md          ← you are here (business + solution)
INTEGRATIONS.md       ← this tenant: which integrations are connected
business.config.yaml  ← notify email, pipeline/stage ids, automation placeholders
AGENTS.md             ← coding-agent operating contract
documentation/        ← CLI guides by topic (pipeline/, website/, automation/, integrations/, …)
websites/             ← optional on-disk page/form JSON + ids (see websites/README.md)
.cursor/rules/        ← always-on rules (CLI + API key first)
.env                  ← business API key (gitignored)
agents/               ← primary + channel agent definitions
crm/                  ← pipeline YAML synced from CLI
automations/          ← optional flow JSON + ids (see automations/README.md)
.claude/skills/       ← operator playbooks (not created yet)
```

---

## Out of scope (v1)

- Telephony / LiveKit / missed-call receptionist
- Full Jobber/ServiceTitan sync
- Building the plumber dashboard
- Prisma migrations / production deploy of the platform

---

## Open (forward to recallsync-app when needed)

- Tool contracts: `getServices`, `getAvailability`, `bookAppointment`, lead ingest, quote/payment link + status
- How website enquiries **enter** (widget webhook vs form POST → lead + conversation)
- Journey events after book / quote send
- Test `businessId` confirmed; display name + demo service area still TBD
- Booking HTTP tools (getServices / getAvailability / bookAppointment) still need platform routes before `agent channel tools set`
- Automation enrollment list/cancel not in CLI
- Stage reorder still dashboard-only
