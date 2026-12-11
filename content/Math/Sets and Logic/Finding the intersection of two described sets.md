---
type: qod
publish: true
course:
- Mathematics 30-2
topic: Sets and Logic
show_solution: true
qod_id: DIP-30-2-2013-NR6
diploma_eligible: true
diploma_ready: true
review_status: certified-batch08
question_format: written-response
diploma_cognitive_level: Problem Solving
diploma_performance_standard: Excellence
diploma_outcomes: '2'
tags:
- qod
- diploma-preparation
- written-response
diploma_original_percent_correct: 95.1
diploma_original_item_format: numerical-response
diploma_original_topic: LR
certified_batch: 8
title: "Finding the intersection of two described sets"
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
source_topic: "LR"
source_format: "numerical-response"
source_equivalence: null
source_percent_correct: 95.1
source_mean_score: null
assessment_metadata_origin: null
review_date: null
curriculum_review_required: null
used_in: []
related:
  - "Set Theory 3"
prerequisites:
  - "Complement of a subset within a fixed universe"
  - "Illustrating disjoint sets with a Venn diagram"
---

Consider four sets within the positive integers from 1 through 20:

$$A=\{2,6,8,12,14,18\},$$
$$B=\{x:x\text{ is an even multiple of }3\text{ between }1\text{ and }20\},$$
$$C=\{1,2,3,6,7,12,15,18\},$$
$$D=\{x:x\text{ is odd and }1\le x\le20\}.$$

Determine **all pairs** of different sets whose intersection is precisely $\{6,12,18\}$. Show enough set comparisons to justify that no other pair qualifies.

## Solution

> [!example]- Show solution
> Expand the described sets:
>
> $$B=\{6,12,18\},\qquad D=\{1,3,5,7,9,11,13,15,17,19\}.$$
>
> Compare the six unordered pairs:
>
> $$A\cap B=\{6,12,18\},\quad A\cap C=\{2,6,12,18\},\quad A\cap D=\varnothing,$$
> $$B\cap C=\{6,12,18\},\quad B\cap D=\varnothing,\quad C\cap D=\{1,3,7,15\}.$$
>
> The **only** pairs giving the specified intersection are $\boxed{(A,B)\text{ and }(B,C)}$.

> [!abstract] Review First
> - [[Math/Sets and Logic/Complement of a subset within a fixed universe|Complement of a subset within a fixed universe]]
> - [[Math/Sets and Logic/Illustrating disjoint sets with a Venn diagram|Illustrating disjoint sets with a Venn diagram]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Set Theory/Set Theory 3|Set Theory 3]]
> - [[Math/Set Theory/Set Theory - Venn - Practice 1 - Two Clubs at an Environmental School|Set Theory - Venn - Practice 1 - Two Clubs at an Environmental School]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Set Theory/Set Theory - Subsets - Practice 5 - Known and Unknown Complements|Set Theory - Subsets - Practice 5 - Known and Unknown Complements]]
