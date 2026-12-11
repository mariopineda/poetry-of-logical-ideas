---
type: qod
publish: true
course:
- Mathematics 30-1
topic: Permutations and Combinations
show_solution: true
qod_id: DIP-30-1-2016-NR11
diploma_eligible: true
diploma_ready: true
review_status: certified-batch06
question_format: written-response
diploma_cognitive_level: Conceptual
diploma_performance_standard: Excellence
diploma_outcomes: '1'
tags:
- qod
- diploma-preparation
- written-response
certified_batch: 6
diploma_original_percent_correct: 61.1
diploma_original_item_format: numerical-response
title: "Comparing the number of formatted access codes"
aliases: []
domain: null
learning_order: null
estimated_minutes: null
calculator: null
curriculum_alignment: []
cognitive_level: ["Conceptual"]
performance_standard: ["Excellence"]
source: null
source_kind: null
source_question: null
source_topic: null
source_format: "numerical-response"
source_equivalence: null
source_percent_correct: 61.1
source_mean_score: null
assessment_metadata_origin: null
review_date: null
curriculum_review_required: null
used_in: []
prerequisites:
  - "Fundamental Counting Principle with Restrictions 1"
  - "Counting constrained identification codes"
---

One access-code format uses three letters followed by four digits. A second uses five letters followed by four digits. Each letter is chosen from a set of 22 permitted letters, and each digit from 0 to 9; repetition is allowed. How many times as many codes does the second format permit? Justify your ratio.

## Solution

> [!example]- Show solution
> With repetition permitted, the shorter code has $22^3\cdot10^4$ possible strings and the longer code has $22^5\cdot10^4$. Taking the ratio cancels the digits and three common letter positions:
>
> $$\frac{22^5\cdot10^4}{22^3\cdot10^4}=22^{5-3}=\boxed{484}.$$
>
> The ratio, rather than either raw total, is what the question asks.

> [!abstract] Review First
> - [[Math/Combinatorics/Fundamental Counting Principle with Restrictions 1|Fundamental Counting Principle with Restrictions 1]]
> - [[Math/Fundamental Counting Principle/Counting constrained identification codes|Counting constrained identification codes]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> _No linked questions yet._

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._
