---
# Sample case study — replace with a real project.
title: Offline field inspections
summary: A mobile web app for inspectors working on sites with no signal.
year: 2025
role: Frontend developer, team of four
stack: [React, IndexedDB, Service Workers, Node.js]
order: 2
---

A building inspection company had moved its paper forms to a web app, but inspectors often worked in basements and plant rooms with no signal. Forms were lost when a submission failed, and people had gone back to paper as a fallback.

## My part

I owned the client side of offline support: storing drafts locally, queuing submissions, and syncing when a connection came back. Another developer handled the API changes.

## Approach

Every form change is written to IndexedDB as it happens, so nothing depends on the network until submission. Submissions go into an outbox that a service worker retries with backoff.

The harder problem was photos. Inspectors attach dozens per visit, and uploading them all at once on a weak connection usually failed partway through. We split each inspection into:

1. The form data, sent first and small enough to get through on a poor connection.
2. Each photo as its own upload, keyed by inspection and photo ID so retries are idempotent.

The server marks an inspection complete only once every photo it expects has arrived.

## Outcome

Inspectors stopped carrying paper backups after a few weeks. The main remaining complaint is storage: older phones fill up when a sync is delayed for several days, which we now warn about on the device.

> The sync status indicator turned out to matter more than the sync itself. People trusted the app once they could see what hadn't been sent yet.
