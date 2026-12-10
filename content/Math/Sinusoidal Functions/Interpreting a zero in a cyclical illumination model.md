---
type: qod
publish: true
course:
- Mathematics 30-2
- Mathematics 30-1
topic: Sinusoidal Functions
show_solution: false
student_solution_hidden: true
qod_id: DIP-30-2-2016-MC27
diploma_eligible: true
diploma_ready: true
review_status: reviewed-batch09
question_format: written-response
diploma_cognitive_level: Conceptual
diploma_performance_standard: Acceptable
diploma_outcomes: '8'
tags:
- qod
- diploma-preparation
- written-response
diploma_original_item_format: multiple-choice
diploma_original_percent_correct: 68.1
diploma_original_topic: RF
certified_batch: 9
title: "Interpreting a zero in a cyclical illumination model"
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
source_topic: "RF"
source_format: "multiple-choice"
source_equivalence: null
source_percent_correct: 68.1
source_mean_score: null
assessment_metadata_origin: null
review_date: null
curriculum_review_required: null
used_in: []
---

A rotating light installation is modelled by the following graph of the percentage of its panel that is illuminated over a 24-hour cycle.

![Graph of illuminated area percentage over a 24-hour cycle](https://raw.githubusercontent.com/mariopineda/poetry-of-logical-ideas/81a2b132ed2850cd6219eaf4041b9cff3badae63/content/Assets/batch09-illumination-graph.svg)

Identify **which graphical feature** determines when the panel is completely dark. Estimate the first such time from the graph and explain what the corresponding point means in context. Verify your estimate using $I(t)=50+50\cos(\pi t/12)$.

> [!abstract] Review First
> - [[Math/Trigonometry/Sinusoidal Functions/Sinusoidal Functions - Characteristics from a Graph 1|Sinusoidal Functions - Characteristics from a Graph 1]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Sinusoidal Functions/Comparing periods of two periodic motion models|Comparing periods of two periodic motion models]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._

## Solution

> [!example]- Show solution
> Complete darkness means $I(t)=0$, so the relevant graph feature is an **$x$-intercept**.
>
> The graph touches the horizontal axis at about $t=12$ hours. Algebraically,
>
> $$0=50+50\cos\left(\frac{\pi t}{12}\right)\implies\cos\left(\frac{\pi t}{12}\right)=-1.$$
>
> On $0\le t\le24$, this first occurs when $\pi t/12=\pi$, so $\boxed{t=12\text{ h}}$.
>
> The point $(12,0)$ means that **0% of the panel is illuminated** 12 hours after the cycle begins; it is not the maximum or the midline.
