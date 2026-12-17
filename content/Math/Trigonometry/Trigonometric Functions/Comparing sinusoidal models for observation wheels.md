---
type: qod
publish: true
course:
- Mathematics 30-1
- Mathematics 30-2
topic: Trigonometric Functions
show_solution: true
qod_id: DIP-30-1-201901-MC19
diploma_eligible: true
diploma_ready: true
review_status: certified-batch02-2026-11-22
question_format: written-response
diploma_cognitive_level: Conceptual
diploma_performance_standard: Acceptable
diploma_outcomes: TRIG 4
tags:
- qod
- diploma-preparation
- written-response
historical_source_percent_correct: 77.0
certified_batch: 2
title: "Comparing sinusoidal models for observation wheels"
aliases: []
domain: null
learning_order: null
estimated_minutes: null
calculator: null
curriculum_alignment: []
cognitive_level: ["Conceptual"]
performance_standard: ["Acceptable"]
source: null
source_kind: null
source_question: null
source_topic: null
source_format: null
source_equivalence: null
source_percent_correct: 77
source_mean_score: null
assessment_metadata_origin: null
review_date: null
curriculum_review_required: null
used_in: []
related:
  - "Height model for a rotating observation platform"
prerequisites:
  - "Sinusoidal Function Transformations 3"
  - "Sinusoidal Functions - Equation from Characteristics 1"
---

Two observation wheels begin with their passenger pods at the lowest point, $2\,\mathrm{m}$ above the ground. The wheels have diameters $16\,\mathrm{m}$ and $30\,\mathrm{m}$ and each takes $50$ seconds to complete one revolution.

![diploma batch02 observation wheels](https://raw.githubusercontent.com/mariopineda/poetry-of-logical-ideas/v5/content/Assets/diploma-batch02-observation-wheels.svg)

Model each passenger's height with $h(t)=a\cos[b(t-c)]+d$, where $t$ is measured in seconds. Identify **which two parameters must differ** between the models and **which two may match**, explaining each choice.

## Solution

> [!example]- Show solution
> The radii are $8$ and $15$ m, respectively. Each wheel starts at its lowest height of $2$ m, so the centre heights are $d_1=2+8=10$ m and $d_2=2+15=17$ m.
>
> Because each completes a revolution in $50$ s, both have angular frequency $b=2\pi/50=\pi/25$ rad/s. Taking $c=0$, a negative cosine amplitude makes the starting position the minimum. Valid models are
>
> $$h_1(t)=-8\cos\left(\frac\pi{25}t\right)+10,$$
> $$h_2(t)=-15\cos\left(\frac\pi{25}t\right)+17.$$
>
> Therefore the **amplitude parameter $a$** and **vertical shift $d$** must differ in magnitude/value, while $\boxed{b=\pi/25}$ and $\boxed{c=0}$ may be the same. In these models, $\boxed{a_1=-8,\ a_2=-15;\ d_1=10,\ d_2=17}$.

> [!abstract] Review First
> - [[Math/Trigonometry/Sinusoidal Functions/Sinusoidal Function Transformations 3|Sinusoidal Function Transformations 3]]
> - [[Math/Trigonometry/Sinusoidal Functions/Sinusoidal Functions - Equation from Characteristics 1|Sinusoidal Functions - Equation from Characteristics 1]]
> - [[Math/Trigonometry/Sinusoidal Functions/Sinusoidal Functions - Equation from Characteristics 3|Sinusoidal Functions - Equation from Characteristics 3]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Trigonometric Functions/Height model for a rotating observation platform|Height model for a rotating observation platform]]
> - [[Math/Trigonometry/Sinusoidal Functions/Amplitude and cycle length of a rotating marker|Amplitude and cycle length of a rotating marker]]
> - [[Math/Trigonometry/Sinusoidal Functions/Amplitude and midline from maximum wheel height|Amplitude and midline from maximum wheel height]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._
