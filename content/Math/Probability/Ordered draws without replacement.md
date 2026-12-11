---
type: qod
publish: true
course:
- Mathematics 30-2
topic: Probability
show_solution: true
qod_id: DIP-30-2-2016-MC14
diploma_eligible: true
diploma_ready: true
review_status: certified-batch08
question_format: written-response
diploma_cognitive_level: Procedural
diploma_performance_standard: Acceptable
diploma_outcomes: '3'
tags:
- qod
- diploma-preparation
- written-response
diploma_original_percent_correct: 50.8
diploma_original_item_format: multiple-choice
diploma_original_topic: PR
certified_batch: 8
title: "Ordered draws without replacement"
aliases: []
domain: null
learning_order: null
estimated_minutes: null
calculator: null
curriculum_alignment: []
cognitive_level: ["Procedural"]
performance_standard: ["Acceptable"]
source: null
source_kind: null
source_question: null
source_topic: "PR"
source_format: "multiple-choice"
source_equivalence: null
source_percent_correct: 50.8
source_mean_score: null
assessment_metadata_origin: null
review_date: null
curriculum_review_required: null
used_in: []
related:
  - "Sequential coloured tokens without replacement"
  - "Two photographic prints drawn in sequence"
prerequisites:
  - "Probability of repeated success with replacement"
---

A bag contains **3 striped**, **4 plain**, and **2 dotted** marbles. Two marbles are drawn one after the other **without replacement**.

Find the exact probability that the **first** marble is striped and the **second** marble is *not striped*. Explain why the second probability uses a different denominator.

## Solution

> [!example]- Show solution
> Initially there are $3+4+2=9$ marbles. The probability of striped first is $3/9$. If that occurs, 8 marbles remain and **all 6 non-striped marbles are still present**, so
>
> $$P(\text{striped then non-striped})=\frac39\cdot\frac68=\frac{18}{72}=\boxed{\frac14}.$$
>
> The denominator falls to 8 because the first marble is not replaced. Order is specified; the reverse order is **not** added.

> [!abstract] Review First
> - [[Math/Probability/Probability of repeated success with replacement|Probability of repeated success with replacement]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Probability/Sequential coloured tokens without replacement|Sequential coloured tokens without replacement]]
> - [[Math/Combinatorics/Two photographic prints drawn in sequence|Two photographic prints drawn in sequence]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._
