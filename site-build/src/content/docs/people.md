---
title: Multiple people, inclusion, and privacy
nav: People & privacy
order: 5
group: Guide
description: Who operates? Who is captured? Who may be excluded? Control, handover, alternatives, heights and seating.
---

# Multiple people, inclusion, and privacy

Distance alone never settles interaction: orientation, movement, identity and role, and people's relation to the device all shape the design.

## Control and handover

```rule en
id: PPL-01
title: One visible controller at a time, with an explicit handover path
normative: should
evidence: decision
tech: both
gate: person
scope: Any mirror more than one person can see or reach.
statement: Exactly one party holds control, shown unambiguously; a second person joining never inherits the session — they queue, request, or start fresh. Leaving without confirming ends the session by default.
why: Silent session stealing is the fastest way to destroy trust in a public mirror; ambiguous control also corrupts evaluation data.
wrong: A friend waving beside the user hijacks the try-on session; the next visitor inherits the previous cart.
do: A highlighted silhouette shows the controller; the joiner gets queue, request, or restart.
fix: Show the controller (e.g. highlighted silhouette consent, not identity); offer join / take-over-with-confirm / restart; time out idle control back to attract state.
impl: Run two-person tests with a confederate; any silent transfer fails.
verify: Two-person test: confederate joins mid-task; record whether control transferred without explicit action — any silent transfer fails.
gaps: Fair queuing policies for high-traffic venues are deployment-specific.
```

## Bodies differ

Verify height, seated use, wheelchair use, standing distance, hand occlusion, and a second person entering. In exhibition settings also test "no instructor: can a visitor start alone". Alternatives to any single body-dependent operation must exist — no task may require standing, reaching, speaking, or seeing as its only path.

## Senses differ

```rule en
id: ACC-01
title: Every step works without sound, and again without the picture
version: v0.2.0
normative: must
evidence: decision
tech: both
gate: person
scope: Mirrors open to the public, or used by older people.
statement: With the sound off, the picture alone says what to do. With the picture covered, the voice alone says it. Both say the same thing at the same moment.
why: The World Health Organization reports that over a quarter of people above 60 have disabling hearing loss. Others see poorly or do not read. Nobody announces it at the mirror.
wrong: The arrow makes sense only after the voice has explained it.
do: The face turns while the voice asks for the same turn.
impl: Keep a record per step: who tried it by sight alone, who by hearing alone, and what they understood.
verify: Three people who were told nothing try each step with the sound off, and three others with the picture covered, an older person in each group.
gaps: Three people per group finds serious problems; it does not prove that a step works for everybody.
```
