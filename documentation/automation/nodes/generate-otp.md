# Node: `generateOtp`

**Role:** Generate a one-time password for the lead (stored on lead for verification step).

## Fields

Only `id`, `type`, `name` — no extra config.

## Dependencies

- A later **`verifyOtp`** node in the same flow (typical pattern)
- Lead must have delivery channel for OTP (usually SMS via separate step)

## Plumbing demo

Not required for v1 plumbing website funnel unless building verified phone capture.