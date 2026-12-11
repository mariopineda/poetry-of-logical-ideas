---
type: qod
publish: true
course:
- Mathematics 30-1
topic: Trigonometry
show_solution: true
qod_id: DIP-30-1-2014-MC9
diploma_eligible: true
diploma_ready: true
review_status: certified_batch04_proof_and_source_equivalence
question_format: written-response
diploma_cognitive_level: Problem Solving
diploma_performance_standard: Excellence
diploma_outcomes: TRIG 6
tags:
- qod
- diploma-preparation
- written-response
diploma_historical_percent_correct: 73.6
diploma_original_format: multiple-choice
certified_batch: 4
title: "Simplifying a trigonometric quotient"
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
source_format: "multiple-choice"
source_equivalence: null
source_percent_correct: 73.6
source_mean_score: null
assessment_metadata_origin: null
review_date: null
curriculum_review_required: null
used_in: []
prerequisites:
  - "Exclusions in a reciprocal trigonometric identity"
  - "Non-permissible values of a trigonometric identity"
related:
  - "Excluded angles in a trigonometric identity"
  - "Simplifying a double-angle quotient"
---

Simplify the following expression, preserving the exact restrictions of the original expression:

$$\frac{2\cos^2\theta-\cos(2\theta)}{1+\tan^2\theta}.$$

Use both a double-angle identity and a Pythagorean identity, and state all excluded angles.

## Solution

> [!example]- Show solution
> Use the double-angle identity $\cos2\theta=2\cos^2\theta-1$. Then the numerator simplifies to
>
> $$2\cos^2\theta-\cos2\theta=2\cos^2\theta-(2\cos^2\theta-1)=1.$$
>
> Next apply the Pythagorean identity $1+\tan^2\theta=\sec^2\theta$. On the original domain,
>
> $$\frac{2\cos^2\theta-\cos2\theta}{1+\tan^2\theta}=\frac1{\sec^2\theta}=\boxed{\cos^2\theta}.$$
>
> The original expression requires $\tan\theta$ to be defined; thus $\cos\theta\ne0$, or
>
> $$\boxed{\theta\ne\frac\pi2+n\pi,\quad n\in\mathbb Z}.$$
>
> Do not silently restore excluded inputs after simplification.

> [!abstract] Review First
> - [[Math/Trigonometry/Trigonometric Functions/Exclusions in a reciprocal trigonometric identity|Exclusions in a reciprocal trigonometric identity]]
> - [[Math/Trigonometry/Non-permissible values of a trigonometric identity|Non-permissible values of a trigonometric identity]]
> - [[Math/Trigonometry/Trigonometric Functions/Unit Circle and Trigonometric Ratios 11|Unit Circle and Trigonometric Ratios 11]]
> - [[Math/Trigonometry/Trigonometric Functions/Unit Circle and Trigonometric Ratios 5|Unit Circle and Trigonometric Ratios 5]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Trigonometry/Trigonometric Functions/Excluded angles in a trigonometric identity|Excluded angles in a trigonometric identity]]
> - [[Math/Trigonometric Functions/Simplifying a double-angle quotient|Simplifying a double-angle quotient]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._
