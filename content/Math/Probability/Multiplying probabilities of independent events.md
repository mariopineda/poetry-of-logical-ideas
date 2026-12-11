---
type: qod
publish: true
course:
- Mathematics 30-2
topic: Probability
show_solution: true
qod_id: DIP-30-2-2013-NR8
diploma_eligible: true
diploma_ready: true
review_status: certified-batch08
question_format: written-response
diploma_cognitive_level: Problem Solving
diploma_performance_standard: Acceptable
diploma_outcomes: '3'
tags:
- qod
- diploma-preparation
- written-response
diploma_original_percent_correct: 31.8
diploma_original_item_format: numerical-response
diploma_original_topic: PR
certified_batch: 8
title: "Multiplying probabilities of independent events"
aliases: []
domain: null
learning_order: null
estimated_minutes: null
calculator: null
curriculum_alignment: []
cognitive_level: ["Problem Solving"]
performance_standard: ["Acceptable"]
source: null
source_kind: null
source_question: null
source_topic: "PR"
source_format: "numerical-response"
source_equivalence: null
source_percent_correct: 31.8
source_mean_score: null
assessment_metadata_origin: null
review_date: null
curriculum_review_required: null
used_in: []
related:
  - "Probability of repeated success with replacement"
  - "Independent spinner outcomes without a picture"
---

A transit agency categorizes delays by **time of day** and separately by **month**. The two summary tables are:

| Time of day | Morning | Afternoon | Evening |
|---|---:|---:|---:|
| Probability | 0.22 | 0.48 | 0.30 |

| Month category | December | Every other month combined |
|---|---:|---:|
| Probability | 0.16 | 0.84 |

Assuming that the time-of-day and month classifications are **independent**, what is the probability of a delay occurring in the **morning during December**? Round to the nearest hundredth and explain why multiplication is appropriate.

## Solution

> [!example]- Show solution
> The two events have probabilities $P(M)=0.22$ and $P(D)=0.16$. Because independence is explicitly assumed,
>
> $$P(M\cap D)=P(M)P(D)=0.22(0.16)=0.0352.$$
>
> Rounded to the nearest hundredth, this is $\boxed{0.04}$. The unrounded product is 0.0352; this is a **joint probability**, not the sum $0.38$.

> [!abstract] Review First
> - [[Math/Set Theory/Set Theory - Venn - Practice 5 - Tea and Coffee Survey|Set Theory - Venn - Practice 5 - Tea and Coffee Survey]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Probability/Probability of repeated success with replacement|Probability of repeated success with replacement]]
> - [[Math/Combinatorics/Independent spinner outcomes without a picture|Independent spinner outcomes without a picture]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Combinatorics/Designing a fair spinner game|Designing a fair spinner game]]
> - [[Math/Probability/Fair outcomes with differently labelled dice|Fair outcomes with differently labelled dice]]
