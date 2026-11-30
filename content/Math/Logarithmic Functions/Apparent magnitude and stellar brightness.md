---
type: qod
publish: true
course:
- Mathematics 30-2
- Mathematics 30-1
topic: Evaluating Logarithmic Expressions
domain: Logarithmic Functions
learning_order: 3612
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
qod_id: QOD-9AB104ECE8845DF28713FA38
title: Apparent magnitude and stellar brightness
aliases: []
used_in: []
---

Astronomers use **apparent magnitude** to describe how bright a star appears from Earth. The brightness measured by a telescope depends on the amount of light reaching it, not simply on how much light the star produces. On the magnitude scale, smaller numbers indicate brighter stars.

When observations are made through the same light filter, the conventional magnitude model is

$$m=-2.5\log_{10}\left(\frac{F}{F_0}\right),$$

where $m$ is apparent magnitude (measured in magnitudes, abbreviated mag), $F$ is the received light flux and $F_0$ is a fixed reference flux corresponding to magnitude zero. Both fluxes are measured in watts per square metre ($\mathrm{W/m^2}$) for the same band of light. The ratio $F/F_0$ has no units.

The schematic below shows two stars observed with the same telescope and the same light filter.

![[Assets/logarithmic-scale-stellar-brightness-diagram.png]]

An astronomer compares two hypothetical stars.

1. Star A has a flux equal to $0.18$ times the reference flux. Determine its apparent magnitude, to the nearest tenth of a magnitude.
2. Star B has an apparent magnitude of $3.4$. Determine its flux as a fraction of the reference flux (give $F/F_0$ to four decimal places).
3. Which star appears brighter, and how many times as much light does it deliver per unit area as the other star? Round the factor to the nearest tenth.

Use unrounded values in subsequent calculations.

> [!info]- Hint 1
> Pay close attention to the negative coefficient in the model. In part 3, compare the actual flux ratios rather than the numerical magnitudes.

> [!info]- Scientific references
> **Rodrigo, C., Cruz, P., Aguilar, J. F., et al. (2024). Photometric segregation of dwarf and giant FGK stars using the SVO Filter Profile Service and photometric tools.** *Astronomy & Astrophysics*, 689, A93.  
> https://doi.org/10.1051/0004-6361/202449998  
> **Sloan Digital Sky Survey — Photometric Flux Calibration.**  
> https://sdss2.org/dr7/algorithms/fluxcal.php  
> The research article and calibration documentation support the conventional magnitude equation; the stars and flux values are illustrative.

> [!abstract] Review First
> - [[Math/Logarithmic Functions/Calculator evaluation of logarithms with varied bases|Calculator evaluation of logarithms with varied bases]]
> - [[Math/Logarithmic Functions/Rewriting logarithmic statements as powers|Rewriting logarithmic statements as powers]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Logarithmic Functions/Earthquake magnitude from seismograph amplitude|Earthquake magnitude from seismograph amplitude]]
> - [[Math/Logarithmic Functions/Musical pitch and semitone intervals|Musical pitch and semitone intervals]]
> - [[Math/Logarithmic Functions/Hydrogen-ion concentration and ocean acidification|Hydrogen-ion concentration and ocean acidification]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._

## Solution

> [!example]- Show solution
> **1. Determine Star A's apparent magnitude.**
>
> $$m_A=-2.5\log_{10}(0.18)\approx1.86182$$
>
> Therefore, $\boxed{m_A\approx1.9\,\mathrm{mag}}$.
>
> **2. Determine Star B's relative flux.**
>
> $$\begin{aligned}3.4&=-2.5\log_{10}\left(\frac{F_B}{F_0}\right)\\-1.36&=\log_{10}\left(\frac{F_B}{F_0}\right)\\\frac{F_B}{F_0}&=10^{-1.36}\\&\approx0.0436516.\end{aligned}$$
>
> Thus $\boxed{F_B/F_0\approx0.0437}$ (unitless).
>
> **3. Compare the received fluxes.**
>
> Star A has the smaller magnitude and the larger relative flux. Since both fluxes use the same reference, their ratio is
>
> $$\frac{F_A}{F_B}=\frac{0.18}{10^{-1.36}}\approx4.12356\approx\boxed{4.1}.$$
>
> Star A appears brighter and delivers about 4.1 times as much light per unit area in the chosen band. The comparison does not establish which star emits more total light.
