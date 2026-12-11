---
type: qod
publish: true
course:
- Mathematics 30-1
- Mathematics 30-2
topic: Permutations and Combinations
show_solution: true
qod_id: DIP-30-1-2016-NR12
diploma_eligible: true
diploma_ready: true
review_status: certified-batch06
question_format: written-response
diploma_cognitive_level: Problem Solving
diploma_performance_standard: Acceptable
diploma_outcomes: '2'
tags:
- qod
- diploma-preparation
- written-response
certified_batch: 6
diploma_original_percent_correct: 70.5
diploma_original_item_format: numerical-response
title: "Counting PIN lengths without repetition"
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
source_topic: null
source_format: "numerical-response"
source_equivalence: null
source_percent_correct: 70.5
source_mean_score: null
assessment_metadata_origin: null
review_date: null
curriculum_review_required: null
used_in: []
related:
  - "Counting ordered codes of several possible lengths"
prerequisites:
  - "Nonrepeating workshop serial suffixes"
  - "Ordered four-symbol labels"
---

A device permits a PIN consisting of three or four digits chosen from 1 through 7, with no repeats. How many PINs are possible? Count both lengths.

## Solution

> [!example]- Show solution
> A PIN is ordered and may be either length. With digits $1,\ldots,7$ and no repetition:
>
> $$N_3={}_7P_3=7\cdot6\cdot5=210,\qquad N_4={}_7P_4=7\cdot6\cdot5\cdot4=840.$$
>
> These cases are disjoint because they have different lengths, so add:
>
> $$\boxed{210+840=1050\text{ PINs}}.$$
>
> A leading digit is always allowed here; these are PINs, not integers subject to a nonzero leading-digit rule.

> [!abstract] Review First
> - [[Math/Combinatorics/Nonrepeating workshop serial suffixes|Nonrepeating workshop serial suffixes]]
> - [[Math/Combinatorics/Ordered four-symbol labels|Ordered four-symbol labels]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Permutations and Combinations/Counting ordered codes of several possible lengths|Counting ordered codes of several possible lengths]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._
