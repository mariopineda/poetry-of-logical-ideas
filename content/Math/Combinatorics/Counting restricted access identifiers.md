---
type: qod
publish: true
course:
- Mathematics 30-2
topic: Probability
show_solution: true
qod_id: DIP-30-2-J19-006
diploma_eligible: true
diploma_ready: true
review_status: reviewed-batch10
question_format: written-response
diploma_cognitive_level: Problem Solving
diploma_performance_standard: Excellence
diploma_outcomes: '4'
diploma_original_item_format: multiple-choice
diploma_historical_percent_correct: 55.1
tags:
- qod
- diploma-preparation
- written-response
diploma_original_percent_correct: 55.1
diploma_original_topic: PR
certified_batch: 10
title: "Counting restricted access identifiers"
aliases: []
domain: null
learning_order: null
estimated_minutes: null
calculator: null
curriculum_alignment: []
cognitive_level: ["Problem Solving"]
performance_standard: ["Excellence"]
source: null
source_kind: null
source_question: null
source_topic: "PR"
source_format: "multiple-choice"
source_equivalence: null
source_percent_correct: 55.1
source_mean_score: null
assessment_metadata_origin: null
review_date: null
curriculum_review_required: null
used_in: []
related:
  - "Counting three-part exhibit descriptions"
  - "Counting alternative meal bundles"
prerequisites:
  - "Counting constrained identification codes"
  - "Fundamental Counting Principle with Restrictions 1"
---

A museum uses three-character entry identifiers. The first character is one of the six letters $A$–$F$. The second character is $X$ or $Y$. The final character must satisfy these rules:

- When the middle character is $X$, the final character is a digit from $1$ through $7$.
- When the middle character is $Y$, the final character is one of $2,4,6,8$.

Calculate the total number of identifiers and show why the two cases must be **added**, not multiplied.

## Solution

> [!example]- Show solution
> The two middle-character cases cannot occur simultaneously.
>
> With $X$, there are $6\cdot7=42$ identifiers. With $Y$, there are $6\cdot4=24$ identifiers.
>
> Therefore, the total is $\boxed{42+24=66}$ identifiers. Multiplying the case counts would incorrectly require both middle letters in the same code.

> [!abstract] Review First
> - [[Math/Fundamental Counting Principle/Counting constrained identification codes|Counting constrained identification codes]]
> - [[Math/Combinatorics/Fundamental Counting Principle with Restrictions 1|Fundamental Counting Principle with Restrictions 1]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Counting Methods/Counting three-part exhibit descriptions|Counting three-part exhibit descriptions]]
> - [[Math/Combinatorics/Counting alternative meal bundles|Counting alternative meal bundles]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._
