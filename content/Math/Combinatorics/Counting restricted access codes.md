---
type: qod
publish: true
course:
- Mathematics 30-1
- Mathematics 30-2
topic: Combinatorics
show_solution: true
qod_id: DIP-30-1-2017-NR10
diploma_eligible: true
diploma_ready: true
review_status: certified_batch04_proof_and_source_equivalence
question_format: written-response
diploma_original_format: numerical-response
diploma_cognitive_level: Problem Solving
diploma_performance_standard: Excellence
diploma_outcomes: PCBT 1
diploma_historical_percent_correct: 35.9
tags:
- qod
- diploma-preparation
- written-response
certified_batch: 4
title: "Counting restricted access codes"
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
source_topic: null
source_format: "numerical-response"
source_equivalence: null
source_percent_correct: 35.9
source_mean_score: null
assessment_metadata_origin: null
review_date: null
curriculum_review_required: null
used_in: []
related:
  - "Permutations with Restrictions - Practice 6 - Wildlife Tracker Codes"
prerequisites:
  - "Fundamental Counting Principle 9 - Archive Access Codes"
  - "Counting Odd Natural Numbers 1"
  - "Comparing codes with and without repetition"
---

A facility uses four-digit access codes; a leading zero is not permitted. The **first and last digits must be distinct nonzero even digits**. The **second digit must not be $7$**, and no digit may repeat anywhere in the code. A zero is allowed in the third position.

Determine the total number of valid codes. Give one valid order of choosing digits that avoids casework, and explain how many choices remain at every position.

## Solution

> [!example]- Show solution
> Choose the first and last digits first: they must be distinct members of $\{2,4,6,8\}$, giving $4$ choices for the first and $3$ for the last. These digits are even, so neither is the forbidden digit $7$.
>
> Choose the second digit next. Two digits are already used and $7$ is forbidden, leaving $10-2-1=7$ options. The third position may use any digit not yet used, including zero where available. Since three distinct positions are filled, it also has $10-3=7$ options. Therefore
>
> $$\boxed{4\cdot3\cdot7\cdot7=588\text{ valid codes}}.$$
>
> Counting the most restricted positions before the second and third ensures every choice count is constant and each code is counted exactly once.

> [!abstract] Review First
> - [[Math/Combinatorics/Fundamental Counting Principle 9 - Archive Access Codes|Fundamental Counting Principle 9 - Archive Access Codes]]
> - [[Math/Combinatorics/Counting Odd Natural Numbers 1|Counting Odd Natural Numbers 1]]
> - [[Math/Permutations and Combinations/Comparing codes with and without repetition|Comparing codes with and without repetition]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Combinatorics/Permutations with Restrictions - Practice 6 - Wildlife Tracker Codes|Permutations with Restrictions - Practice 6 - Wildlife Tracker Codes]]
> - [[Math/Combinatorics/Permutations 1|Permutations 1]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Combinatorics/Permutations with Restrictions - Practice 10 - Even Four-Digit Numbers|Permutations with Restrictions - Practice 10 - Even Four-Digit Numbers]]
> - [[Math/Combinatorics/Permutations with Restrictions - Practice 3 - Alternating Observatory Exhibits|Permutations with Restrictions - Practice 3 - Alternating Observatory Exhibits]]
