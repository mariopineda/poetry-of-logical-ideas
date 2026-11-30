---
type: qod
publish: true
course:
- Mathematics 30-2
- Mathematics 30-1
topic: Evaluating Logarithmic Expressions
domain: Logarithmic Functions
learning_order: 3613
show_solution: false
source: Original contextual logarithmic-scale exercise; model supported by scientific
  references in note
source_kind: original
source_question: null
source_topic: 'Topic 1: Evaluating Logarithmic Expressions'
source_format: written-response
source_equivalence: null
source_percent_correct: null
source_mean_score: null
assessment_metadata_origin: author_estimated
curriculum_alignment:
- Mathematics 30-2 RF4
- Mathematics 30-2 RF5.4
- Mathematics 30-1 RF7
- Mathematics 30-1 RF10
curriculum_review_required: false
calculator: required
estimated_minutes: 7
question_format: written-response
cognitive_level:
- Problem Solving
performance_standard: []
diploma_eligible: true
diploma_ready: false
review_status: author-reviewed-pending-teacher-validation
review_date: '2026-11-30'
tags:
- qod
- logarithmic-scales
qod_id: QOD-2EB7C419A89A51C89F79100C
title: Musical pitch and semitone intervals
aliases: []
used_in: []
---

A musician uses an electronic tuner to measure the frequency of a note. Frequency is measured in hertz (Hz), meaning vibrations per second. A higher frequency produces a higher pitch for these musical tones.

On a standard equally tempered musical scale, an octave is an interval in which frequency doubles. Each octave is divided into 12 equal pitch intervals called **semitones** (the distance between adjacent piano keys, including black keys).

The standard reference note A4 has a frequency of $440\,\mathrm{Hz}$. The signed pitch difference from A4, in semitones, is

$$n=12\log_2\left(\frac{f}{440}\right),$$

where $f$ is the numerical frequency in Hz. A positive $n$ means the pitch is above A4; a negative $n$ means it is below A4.

The diagram shows the reference note A4, the octave above it, and the idea of semitone steps on a keyboard.

![[Assets/logarithmic-scale-music-keyboard-diagram.png]]

Use the ideal equal-temperament model.

1. A tuner measures a note at $370\,\mathrm{Hz}$. Determine its pitch difference from A4 to the nearest tenth of a semitone. State whether it is above or below A4.
2. The musician wants a second note seven semitones above A4. Determine its frequency to the nearest tenth of a hertz.
3. How many times as large is the second note's frequency as the first note's frequency? Round to the nearest hundredth.

Use unrounded values in subsequent calculations.

> [!info]- Hint 1
> A pitch difference can be negative even though a frequency cannot. In part 2, identify the exponent that corresponds to the base-2 logarithm.

> [!info]- Scientific references
> **Hinrichsen, H. (2016). Revising the musical equal temperament.** *Revista Brasileira de Ensino de Física*, 38(1), 1310, Sections 2.3–2.4.  
> https://doi.org/10.1590/S1806-11173812105  
> The article explains the standard equal-temperament frequency and pitch relationships used in this question.

> [!abstract] Review First
> - [[Math/Logarithmic Functions/Calculator evaluation of logarithms with varied bases|Calculator evaluation of logarithms with varied bases]]
> - [[Math/Logarithmic Functions/Rewriting logarithmic statements as powers|Rewriting logarithmic statements as powers]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Logarithmic Functions/Earthquake magnitude from seismograph amplitude|Earthquake magnitude from seismograph amplitude]]
> - [[Math/Logarithmic Functions/Apparent magnitude and stellar brightness|Apparent magnitude and stellar brightness]]
> - [[Math/Logarithmic Functions/Calculating noise levels near a wildlife refuge|Calculating noise levels near a wildlife refuge]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._

## Solution

> [!example]- Show solution
> **1. Determine the first note's pitch difference.**
>
> $$n=12\log_2\left(\frac{370}{440}\right)\approx-2.999739$$
>
> Thus $\boxed{n\approx-3.0\text{ semitones}}$, or 3.0 semitones below A4. A calculator with a base-2 logarithm function can evaluate the expression directly.
>
> **2. Determine the second note's frequency.**
>
> $$\begin{aligned}7&=12\log_2\left(\frac{f}{440}\right)\\\frac{7}{12}&=\log_2\left(\frac{f}{440}\right)\\2^{7/12}&=\frac{f}{440}\\f&=440(2^{7/12})\\&\approx659.2551.\end{aligned}$$
>
> The required frequency is $\boxed{659.3\,\mathrm{Hz}}$.
>
> **3. Compare the frequencies.**
>
> $$\frac{f_2}{f_1}=\frac{440(2^{7/12})}{370}\approx1.78177\approx\boxed{1.78}.$$
>
> The second note vibrates about 1.78 times as frequently as the first. This is a frequency ratio, not a ratio of loudness.
