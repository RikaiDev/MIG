---
title: "Pattern: asking for a movement"
nav: Asking for a movement
order: 8
group: Patterns
description: Show the movement itself, slowly and repeatedly, then follow the person.
---

# Asking for a movement

## Usage guide

Use when: the person has to turn, raise or shift part of the body. Do not use when the mirror can get what it needs while the person simply stands there.

## Demonstration

<img src="assets/ask-for-movement.webp" alt="A friendly line-drawn face seen from the front, half turned, and turned to the side, above an arrow that fills in the same direction." width="1500" height="700" loading="lazy" />

The face turns slowly, waits, and turns back. When the person turns, face and arrow follow them.

## Specification

- States: demonstrate, wait, follow the person, done. Leaving or skipping ends the step from any state.
- One movement at a time. The voice asks for the same movement at the same moment.
- Left and right are the person's own: see [Information & layout](layout.html#rule-pos-02).

```rule en
id: MOV-01
title: Ask for a movement by showing that movement
version: v0.2.0
normative: should
evidence: cross-domain
tech: both
gate: lint
scope: Any step that needs the person to move: turn the head, raise an arm, step back.
statement: Show the whole movement being made. An arrow or symbol may support it, never replace it.
why: In a study of healthcare symbols with 40 middle-aged and 40 older adults in Taiwan, older adults understood static and simply animated symbols less well; with detailed animation the difference was no longer significant.
wrong: An arrow alone, with a voice that explains it. Without the voice nobody knows what should turn.
do: A line-drawn face turns to the side while an arrow shows the same direction.
impl: Mark each step with what it asks for, and reject a movement step that has no movement in it.
verify: Sound off: does a first-time person make the movement?
gaps: The study used healthcare symbols on a screen, not guidance on a mirror. Its abstract was read, not the full paper.
```

```rule en
id: MOV-02
title: Repeat the demonstration until the person has done it
version: v0.2.0
normative: should
evidence: decision
tech: both
gate: test
scope: Movement guidance.
statement: Demonstrate slowly, pause, return, and repeat. Once the person starts to move, the picture follows their movement. It ends when they finish, leave or skip, never because time ran out.
why: People hear, see and move at different speeds. A demonstration shown once is missed by those who need it most.
wrong: The arrow plays once in half a second, then the step times out.
do: The face turns, waits, and turns back, again and again, until the person turns too.
impl: The reduced-motion version steps between still pictures: facing front, half turned, fully turned. Nothing repeats after the step has ended.
verify: Stand still for a minute: the demonstration is still running and nothing has been lost.
gaps: Two seconds or more for one movement is a candidate from one project, not a finding.
```

```rule en
id: MOV-03
title: Draw a face only to demonstrate a movement
version: v0.2.0
normative: should
evidence: decision
tech: both
gate: lint
scope: Any drawn person on a mirror.
statement: A simple, friendly line-drawn face may appear while it demonstrates a head movement, and at no other time. It is not a portrait, a camera picture or a character. Offer more than one face, choose only from what the person has told you, and never guess gender from the camera.
why: The person already sees themself. A drawn person competes with the reflection unless it shows something the reflection cannot: the movement before it is made.
wrong: A cartoon host stays on the glass. Or the mirror decides from the camera that a visitor is a woman.
do: The face appears, turns, follows the person, and leaves when the step ends.
impl: Allow the drawing in demonstration steps only, by name, and reject it everywhere else.
verify: Ask first-time viewers what the picture is and what it wants. Both answers must be right.
gaps: Lining the drawing up with the reflected face needs tracking and suffers from parallax: see POS-01. Which face people prefer has not been tested.
```

## Verification and evidence

Test with the sound off and nothing explained. Record how many people make the right movement, and how long they take. The study behind MOV-01 is listed in [Research](research.html).

## Known gaps

How far a drawn head must turn before people see it as turning, and whether some people find a face over their own reflection unpleasant, are both untested.
