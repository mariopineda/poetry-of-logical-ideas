---
type: qod
publish: true
course:
  - Mathematics 30-2
  - Mathematics 30-1
topic: Evaluating Logarithmic Expressions
domain: Logarithmic Functions
learning_order: 3611
show_solution: true
source: Original contextual logarithmic-scale exercise; model supported by scientific references in note
source_kind: original
source_question:
source_topic: "Topic 1: Evaluating Logarithmic Expressions"
source_format: written-response
source_equivalence:
source_percent_correct:
source_mean_score:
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
review_date: 2026-11-30
tags:
  - qod
  - logarithmic-scales
qod_id: QOD-5A3DD8CDE774591F96EEE822
title: Earthquake magnitude from seismograph amplitude
aliases: []
used_in:
  - "2026-12-01|B1"
---

A seismograph records vibrations caused by earthquakes. The height of the largest recorded wave above its centre line is called its **amplitude**. The original Richter local magnitude scale uses a logarithm of this amplitude so that earthquakes with very different amplitudes can be compared.

Suppose a seismologist has adjusted the instrument readings to the standard reference distance of 100 km. For this model, the local magnitude $M_L$ is given by

$$M_L=\log_{10}\left(\frac{A}{A_0}\right),$$

where $A$ is the standardized seismograph trace amplitude in metres (m), and $A_0=10^{-6}\,\mathrm{m}$ is the reference amplitude. Since both amplitudes are expressed in metres, the ratio $A/A_0$ has no units. Earthquake magnitude also has no physical unit.

The following are hypothetical observations.

1. Earthquake A has a standardized amplitude of $0.0018\,\mathrm{m}$. Determine its local magnitude, to the nearest tenth.
2. Earthquake B has a local magnitude of $4.1$. Determine its standardized amplitude in metres, rounded to six decimal places.
3. How many times as large is the standardized amplitude of Earthquake B as that of Earthquake A? Round to the nearest tenth.

Use unrounded values in subsequent calculations.

> [!info]- Hint 1
> In part 2, the magnitude is known, but the value inside the logarithm is not. Recall how a logarithmic equation can be written as an exponential equation. Compare the amplitudes, not the magnitude readings.

> [!info]- Scientific references
> **Richter, C. F. (1935). An instrumental earthquake magnitude scale.** *Bulletin of the Seismological Society of America*, 25(1), 1–32.  
> https://authors.library.caltech.edu/records/fvdwy-s2c74  
> **Hutton, L. K., & Boore, D. M. (1987). The $M_L$ scale in Southern California.** *Bulletin of the Seismological Society of America*, 77(6), 2074–2094.  
> https://authors.library.caltech.edu/records/hx6kc-r2n98  
> The papers support the magnitude scale and reference-distance convention; the observations are illustrative.

## Solution

> [!example]- Show solution
> **1. Determine the magnitude of Earthquake A.**
>
> $$M_L=\log_{10}\left(\frac{0.0018\,\mathrm{m}}{10^{-6}\,\mathrm{m}}\right)=\log_{10}(1800)\approx3.25527$$
>
> Therefore, $\boxed{M_L\approx3.3}$ (unitless).
>
> **2. Determine the amplitude of Earthquake B.**
>
> $$\begin{aligned}4.1&=\log_{10}\left(\frac{A}{10^{-6}\,\mathrm{m}}\right)\\10^{4.1}&=\frac{A}{10^{-6}\,\mathrm{m}}\\A&=10^{4.1}\left(10^{-6}\,\mathrm{m}\right)\\&\approx0.0125892541\,\mathrm{m}.\end{aligned}$$
>
> Thus $\boxed{A\approx0.012589\,\mathrm{m}}$.
>
> **3. Compare the amplitudes.**
>
> $$\frac{A_B}{A_A}=\frac{10^{4.1}(10^{-6}\,\mathrm{m})}{0.0018\,\mathrm{m}}\approx6.99403\approx\boxed{7.0}.$$
>
> Earthquake B's standardized trace amplitude is about 7.0 times Earthquake A's. This is an instrument-amplitude ratio, not a ratio of released energy or local shaking intensity.

> [!abstract] Review First
> - [[Math/Logarithmic Functions/Calculator evaluation of logarithms with varied bases|Calculator evaluation of logarithms with varied bases]]
> - [[Math/Logarithmic Functions/Rewriting logarithmic statements as powers|Rewriting logarithmic statements as powers]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Logarithmic Functions/Apparent magnitude and stellar brightness|Apparent magnitude and stellar brightness]]
> - [[Math/Logarithmic Functions/Musical pitch and semitone intervals|Musical pitch and semitone intervals]]
> - [[Math/Logarithmic Functions/Calculating noise levels near a wildlife refuge|Calculating noise levels near a wildlife refuge]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._
