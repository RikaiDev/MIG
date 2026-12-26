---
title: "Pattern: from measuring to result"
nav: Measuring & results
order: 9
group: Patterns
description: The picture fills the glass while measuring, then shrinks and gives the middle to the figure.
---

# From measuring to result

## Usage guide

Use when: the mirror measures something and tells the person the value. Do not use for progress without a value, or for a history of many values. This page says nothing about whether a measurement is accurate.

## Demonstration

<img src="assets/measure-to-result.webp" alt="Three stages of a pulse measurement on a mirror: a large gold heart, the heart shrinking upward, and the figure 72 in the middle below a small heart." width="1500" height="700" loading="lazy" />

Left: measuring, only the heart. Centre: done, the heart shrinks. Right: the figure has the middle.

## Specification

| Stage | On the glass | Leaves when |
|---|---|---|
| Measuring | One large picture, repeating, no value | The measurement is complete, or the person leaves |
| Done | The picture shrinks to its place above the middle | The movement ends |
| Result | The figure in the middle, the small picture above it | The person has had time to read it, or the next measurement starts |

If the measurement fails, the picture leaves and no figure appears. When several values come from one measurement, the pictures take turns while measuring, and the results follow one at a time.

```rule en
id: MEA-01
title: While measuring, show the work, never a result
version: v0.2.0
normative: must
evidence: decision
tech: both
gate: type
scope: Any mirror that takes a measurement: pulse, blood pressure, temperature, posture.
statement: From start to finish of a measurement the mirror shows one repeating picture of what is being measured, and no figure, level or rate that could be read as a result.
why: The result does not exist yet. A level that stops, or a heart that beats at an exact rate, is read as an answer.
wrong: The gauge climbs to 128 and stays there while the camera is still collecting.
do: The level rises and falls in one steady rhythm until the measurement is done.
impl: Give the measuring state no value field, so that a screen cannot be written that shows one.
verify: Stop the measurement at a random moment and ask the person what their result is. The right answer is that there is none yet.
gaps: How long people stay still with one repeating picture has not been measured.
```

```rule en
id: MEA-02
title: When done, shrink the picture and give the middle to the figure
version: v0.2.0
normative: should
evidence: decision
tech: both
gate: test
scope: Any measurement that ends in a value.
statement: When the measurement ends, the picture shrinks to one fixed place directly above the middle of the glass, and the figure takes the middle. Every measurement does this in the same way, in the same place, one result at a time.
why: The change itself says that the measurement is over. The small picture is the only thing that says what the figure means, so it must be the same picture, near the figure.
wrong: The picture disappears and a bare 72 is left. Or each measurement puts its result somewhere else.
do: A large heart beats while measuring, shrinks upward, and 72 is written below it.
impl: Draw the small picture again with fewer, relatively thicker lines. Scaling the large one down makes its lines too thin.
verify: Show only the final screen and ask what the figure is about.
gaps: Recognition of the small pictures by first-time viewers has not been measured.
```

```rule en
id: MEA-03
title: Put figures in the middle of the glass, not at the top
version: v0.2.0
normative: should
evidence: decision
tech: both
gate: test
scope: Mirrors fixed to a wall or stand and used by people of different heights, including seated people.
statement: What must be read sits in the middle of the lit area. It may cover the face, because reading a result does not need the reflection.
why: The mirror does not move, but eye height does. A figure at the top makes short and seated people look up.
wrong: Results are lined up along the top edge to keep the face clear.
do: The figure stands in the middle. A tall person sees it over the face or neck, a short person just above the head.
impl: Test positions against the lowest and highest eye height you serve, not against one standing model.
verify: One short, one tall and one seated person each read the figure aloud without moving.
gaps: No range of eye heights is set here. Record the ones at your site.
```

```rule en
id: MEA-04
title: Draw the picture correctly, even across the face
version: v0.2.0
normative: should
evidence: decision
tech: both
gate: lint
scope: Pictures shown while the reflection is not needed for the task.
statement: Draw each picture in its true proportions, large and in the middle. Do not stretch, squeeze or move it to go around the face.
why: People recognise a thing by its shape. A heart pulled long to frame a face stops being a heart.
wrong: A tall, narrow heart that fits around the head.
do: A heart as wide as it is tall, across the face, for as long as the measurement lasts.
impl: Keep one master drawing per picture and scale it evenly. Reject different horizontal and vertical scales.
verify: Show the outline alone for two seconds and ask what it is.
gaps: Tasks that need the face, such as grooming, follow ZONE-01 instead.
```

```rule en
id: MEA-05
title: Fit the weight of the figures to the reader
version: v0.2.0
normative: should
evidence: decision
tech: both
gate: test
scope: Mirrors used by people of clearly different ages.
statement: For older people figures are tall and heavy. For younger people they may be fine. The mirror chooses, and when it does not know who is there it uses the heavy ones.
why: Contrast sensitivity falls with age, and a half-mirror already lowers contrast. A heavy figure costs a young reader nothing.
wrong: One elegant thin figure for everybody.
do: Unknown visitor: tall, heavy figures. A known younger user: fine ones.
impl: Make the heavy style the default value, so that a missing age can never produce thin figures.
verify: With no age given, check that the heavy figures appear.
gaps: Exact height and line width depend on viewing distance and glass. Record both; no size is fixed here.
```

```rule en
id: MEA-06
title: Keep the light of a measuring picture away from the signal
version: v0.2.0
normative: must
evidence: decision
tech: both
gate: test
scope: Mirrors that read the pulse, or anything else, from light on the face with a camera.
statement: A picture that repeats during a camera measurement moves in one slow, even sway. Three times its rate stays below the slowest value the measurement accepts, and its overall brightness stays the same.
why: The glass lights the face that the camera reads. Light that comes and goes at a heart-like rate can be counted as a heartbeat.
wrong: A heart that beats every second and sends out fading rings while the camera looks for a pulse.
do: A heart that swells and settles over five seconds, with no flash and no ring.
impl: Write the period next to the accepted range and test one against the other.
verify: Measure the same still person with the picture on and off, in random order, and compare both with a reference device.
gaps: The effect has not been measured on real glass.
```

```rule en
id: MEA-07
title: Measure first, move afterwards
version: v0.2.0
normative: must
evidence: decision
tech: both
gate: test
scope: Mirrors that measure the pulse or blood pressure and also lead a movement or a game.
statement: Take the measurement before any exercise or game in the same visit. A measurement that fails does not cancel what comes after it.
why: Movement and excitement raise the pulse and blood pressure, so the value would describe the exercise and not the person at rest.
wrong: A warm-up to break the ice, and then the pulse straight away.
do: Sit, rest a little, measure, hear the result, then exercise and play.
impl: Give the order one owner, and test that no exercise starts before the measurement.
verify: Go through a whole visit, once with a successful measurement and once with a failed one.
gaps: How long someone who has just walked up needs to rest has not been measured here.
```

## Verification and evidence

These rules are design decisions from one half-mirror project, checked on simulated reflections: an average person, a shorter person, and a white shirt. No users have been observed yet. The rules move up in evidence only after tests on real glass.

## Known gaps

Whether people want their values visible to others in a public place is open. Offer a way to hear or see them in private.
