---
type: qod
publish: true
course:
  - Mathematics 30-2
topic: Probability
show_solution: true
qod_id: DIP-30-2-2016-MC13
diploma_eligible: true
diploma_ready: true
review_status: certified-batch08
question_format: written-response
diploma_cognitive_level: Procedural
diploma_performance_standard: Excellence
diploma_outcomes: "2"
tags:
  - qod
  - diploma-preparation
  - written-response
diploma_original_percent_correct: 59.2
diploma_original_item_format: multiple-choice
diploma_original_topic: PR
certified_batch: 8
title: Finding only-one-event probability from survey totals
aliases: []
domain:
learning_order:
estimated_minutes:
calculator:
curriculum_alignment: []
cognitive_level:
  - Procedural
performance_standard:
  - Excellence
source:
source_kind:
source_question:
source_topic: PR
source_format: multiple-choice
source_equivalence:
source_percent_correct: 59.2
source_mean_score:
assessment_metadata_origin:
review_date:
curriculum_review_required:
used_in:
  - 2026-12-16|B4
related:
  - Probability of membership in exactly one club
prerequisites:
  - Using inclusion-exclusion for two overlapping attributes
  - Probability of owning at least one device
---

A student survey yields

$$P(A)=0.61,\quad P(A\cap B)=0.27,\quad P(A\cup B)=0.83.$$

Calculate the probability that a student belongs to $B$ **but not** $A$. Then find the probabilities in all four regions of a two-set Venn partition and verify that they total 1.

## Solution

> [!example]- Show solution
>
> The union consists of all of $A$ together with the part of $B$ outside $A$. Therefore,
>
> $$P(A^\prime\cap B)=P(A\cup B)-P(A)=0.83-0.61=\boxed{0.22}.$$
>
> **The four disjoint regions:**
>
> - $A$ only: $P(A\cap B^\prime)=0.61-0.27=0.34$.
> - Both: $P(A\cap B)=0.27$.
> - $B$ only: $P(A^\prime\cap B)=0.22$.
> - Neither: $P(A^\prime\cap B^\prime)=1-0.83=0.17$.
>
> ![Venn diagram showing the four probability regions](https://raw.githubusercontent.com/mariopineda/poetry-of-logical-ideas/7a0281051b06aa8a5aecbbbe0a1fd41dfb047b8f/content/Assets/QOD-DIP-30-2-2016-MC13-venn-probabilities.svg)
>
> Each student belongs to exactly one of the four regions. All four probabilities are nonnegative and their sum is
>
> $$0.34+0.27+0.22+0.17=1.00.$$
>
> The probabilities therefore form a valid partition of the sample space.

> [!abstract] Review First
> - [[Math/Combinatorics/Using inclusion-exclusion for two overlapping attributes|Using inclusion-exclusion for two overlapping attributes]]
> - [[Math/Combinatorics/Probability of owning at least one device|Probability of owning at least one device]]
> - [[Math/Set Theory/Set Theory - Venn - Practice 5 - Tea and Coffee Survey|Set Theory - Venn - Practice 5 - Tea and Coffee Survey]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Combinatorics/Probability of membership in exactly one club|Probability of membership in exactly one club]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Probability/Three activity sets at a festival|Three activity sets at a festival]]
> - [[Math/Reasoning/Three-set survey with overlapping festival activities|Three-set survey with overlapping festival activities]]
> - [[Math/Reasoning/Two overlapping gallery memberships|Two overlapping gallery memberships]]
> - [[Math/Sets and Logic/Using a Venn diagram to solve for a missing category|Using a Venn diagram to solve for a missing category]]
