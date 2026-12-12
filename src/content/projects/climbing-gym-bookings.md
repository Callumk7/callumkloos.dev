---
# Sample case study — replace with a real project.
title: Climbing gym bookings
summary: Replacing a spreadsheet-and-email booking process with a small web app.
year: 2026
role: Solo developer
stack: [Astro, TypeScript, SQLite, Stripe]
url: https://example.com
order: 1
---

A local bouldering gym took session bookings through a shared spreadsheet. Staff copied entries in from emails and Instagram messages, and capacity was checked by eye. Double bookings happened most weekends.

## Constraints

- Two part-time staff would be the only admins, neither technical.
- The gym already paid for Stripe and didn't want another payment provider.
- Hosting had to cost close to nothing.

## What I built

A booking page that shows each session's remaining spaces, takes payment through Stripe Checkout, and sends a confirmation email. Staff get a single admin page listing the day's sessions, with check-in buttons and a way to move someone to another slot.

Capacity is enforced in the database rather than the UI. A booking is a row insert guarded by a count of existing rows for that session, inside one transaction:

```sql
INSERT INTO bookings (session_id, email, stripe_id)
SELECT ?, ?, ?
WHERE (SELECT count(*) FROM bookings WHERE session_id = ?) < (
  SELECT capacity FROM sessions WHERE id = ?
);
```

If the insert affects no rows, the payment is refunded automatically.

## What I'd change

I built recurring sessions as copies created a month ahead by a scheduled job. It works, but editing a recurring session means editing every copy. Storing a rule and generating sessions on read would have been simpler to change later.
