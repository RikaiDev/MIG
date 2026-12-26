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

<img src="assets/ask-for-movement.webp" alt="A line-drawn face above an arrow: the movement shown, the person turned halfway with the arrow half filled, and the movement complete." width="1500" height="700" loading="lazy" />

The face turns slowly, waits, and turns back. When the person turns, face and arrow follow them. Turned halfway, the arrow is half full.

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
statement: Demonstrate slowly, pause, return, and repeat. Once the person starts to move, the picture follows their movement. It ends when they finish, leave or skip. If they never start, it repeats several times and then moves on quietly: nothing is recorded, and nobody is told that they failed.
why: People hear, see and move at different speeds. A demonstration shown once is missed by those who need it most.
wrong: The arrow plays once in half a second, then the step times out.
do: The face turns, waits, and turns back, again and again, until the person turns too.
impl: The reduced-motion version steps between still pictures: facing front, half turned, fully turned. Nothing repeats after the step has ended.
verify: Stand still: the whole movement is shown at least twice after the cue, and the step ends without a failure.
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
statement: A simple, friendly line-drawn face may appear while it demonstrates a head movement, and at no other time. It is not a portrait, a camera picture or a character. Offer more than one face, choose only from what the person has told you, and never guess gender from the camera, neither for the face nor for a form of address.
why: The person already sees themself. A drawn person competes with the reflection unless it shows something the reflection cannot: the movement before it is made.
wrong: A cartoon host stays on the glass. Or the mirror decides from the camera that a visitor is a woman.
do: The face appears, turns, follows the person, and leaves when the step ends.
impl: Allow the drawing in demonstration steps only, by name, and reject it everywhere else. When nothing is known about the person, let the faces take turns.
verify: Ask first-time viewers what the picture is and what it wants. Both answers must be right.
gaps: Lining the drawing up with the reflected face needs tracking and suffers from parallax: see POS-01. Which face people prefer has not been tested.
```

```rule en
id: MOV-04
title: Fill only as far as the person has moved
version: v0.2.0
normative: should
evidence: decision
tech: both
gate: test
scope: Guided movements that must reach a certain range, such as recording a face from several sides.
statement: Progress follows the person's real movement. Half a turn fills half. If they stop short, what is missing stays visibly empty and the rest of the movement is shown again. Directions already done stay lit. A side counts only when it was reached and held.
why: It answers two questions without words: did it see me, and how much is left.
wrong: The arrow plays its own animation and looks full although the person hardly moved. Or the step ends in silence and nobody knows whether it worked.
do: The head turns halfway: half the arrow is filled, and half of that side of the mirror's frame is lit. The drawn face shows the remaining half. The head turns further, and the side is complete.
impl: Drive the fill from the measured angle, never from a clock. Measure against how this person looks straight ahead, and let staff lower the range for a stiff neck.
verify: Ask people to stop halfway on purpose. Can they say what is still missing?
gaps: Whether people with a stiff neck feel they have failed when a side stays empty is untested. Offer a way to finish without it.
```

```rule en
id: MOV-05
title: Count while a position is held, and start the count when the person is there
version: v0.2.0
normative: may
evidence: decision
tech: both
gate: test
scope: Movements that must be held for a moment, such as recording a face from several sides.
statement: Lead it like an exercise that people already know: a short call, then a steady count while they hold. The count begins only once the person has made the movement. Show the same count without sound.
why: A count tells people how long to hold and when they may let go. A familiar exercise also feels less like being photographed or tested.
wrong: "Hold still" with no end in sight. Or a beat that runs on while a slow person is still turning.
do: The head has turned. A voice counts one, two, three, four, and with each beat one of four lights fills. Then comes the call to turn back.
impl: Count also for someone who moved but did not get all the way, and record only what was really held. Count for nobody who stood still. Stop at once when the person leaves.
verify: Sound off: do people hold until the fourth light? Do they say that it felt like exercise?
gaps: One beat a second and four beats are candidates from one project. Which counts feel familiar differs between countries.
```

```rule en
id: MOV-06
title: Guide a movement as a familiar activity, never as an identity check
version: v0.2.0
normative: should
evidence: decision
tech: both
gate: lint
scope: Recording a face, a posture or a voice while the person follows guidance.
statement: Let the picture be understood by sight alone and lead the movement as something people already do for themselves, such as morning exercise. Put nothing around the face: no oval, no marks, no scanning line. Show progress at the edge of the glass.
why: A frame round the face is what banks and phones use to check who somebody is. It makes people stiff and careful, as if they could fail.
wrong: An oval with marks that light up while a voice says "hold still and look into the camera".
do: A drawn face leads an exercise. On the side the head turns to, the frame of the mirror turns to gold. When all sides are done, the whole mirror has its frame.
impl: Reject words of a check in spoken lines, such as line up, scan, verify or hold still. Test that progress stays away from the face. Friendly guidance never replaces consent: say before it starts that the face will be remembered.
verify: Ask afterwards what they were doing. "Exercise" is right; "a face scan" is not.
gaps: A decision from one project. No comparison with a ring round the face has been made.
```
## Verification and evidence

Test with the sound off and nothing explained. Record how many people make the right movement, and how long they take. The study behind MOV-01 is listed in [Research](research.html).

## Known gaps

How far a drawn head must turn before people see it as turning, and whether some people find a face over their own reflection unpleasant, are both untested.
