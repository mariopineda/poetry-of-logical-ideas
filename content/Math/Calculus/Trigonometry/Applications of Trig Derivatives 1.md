---
type: qod
publish: true
course:
  - "Mathematics 31"
topic: "Related Rates"
show_solution: true
qod_id: "QOD-979FA8F8F79E0C7F1EA4958F"
title: "Applications of Trig Derivatives 1"
aliases: []
domain: null
tags: []
learning_order: null
estimated_minutes: null
calculator: null
question_format: null
curriculum_alignment: []
cognitive_level: []
performance_standard: []
diploma_eligible: null
diploma_ready: null
source: null
source_kind: null
source_question: null
source_topic: null
source_format: null
source_equivalence: null
source_percent_correct: null
source_mean_score: null
assessment_metadata_origin: null
review_status: null
review_date: null
curriculum_review_required: null
used_in: []
---

A beacon at a lighthouse, located a perpendicular distance of 315 m from point R on a straight shoreline, revolves at 1 revolution / minute. How fast does the beam of light sweep along the shoreline at point S located on the shoreline 425 m from point R?

> [!info]- Hint 1
> Which trigonometric ratio relates the distance along the shoreline to the fixed perpendicular distance?

## Solution

> [!example]- Show solution
>
> Let the distance that the beam has swept from point R be $x$ m. Let the angle between the perpendicular to point R and the beam be $\theta$. The elapsed time $t$ in minutes is measured from the moment the beams hits point R where $\frac{\displaystyle d\theta}{\displaystyle dt} = 2\pi$ radians/minute and we are looking to determine $\frac{\displaystyle dx}{\displaystyle dt}$.
>
> Let $\tan \theta = \frac{\displaystyle x}{\displaystyle 315}$ and thus $x=315 \tan \theta$. Differentiating implicitly with respect to $t$,
> $$
> \frac{dx}{dt} = 315 \sec^2 \theta \frac{d\theta}{dt}
> $$
> and so
> $$
> \frac{dx}{dt} = 315 \sec^2 \theta (2\pi) = 630\pi \sec^2 \theta
> $$
> To determine $\sec^2 \theta$ we can either use the Pythagorean Theorem to determine the distance between the beacon and point S (the length of the hypotenuse) and use the identity $\sec^2 \theta = \frac{\displaystyle 1}{\displaystyle \cos^2 \theta}$ or, alternatively, we can divide the [[Pythagorean Identity]] $\sin^2 \theta + \cos^2 \theta = 1$ by $\cos^2 \theta$ as follows
> $$
> \frac{\sin^2 \theta}{\cos^2 \theta} + \frac{\cos^2 \theta}{\cos^2 \theta} = \frac{1}{\cos^2 \theta}
> $$
> $$
> \tan^2 \theta +1 = \sec^2 \theta
> $$
> This allows us to rewrite
> $$
> \frac{dx}{dt} = 630\pi \sec^2 \theta
> $$
> as
> $$
> \frac{dx}{dt} = 630\pi (\tan^2 \theta +1)
> $$
> where $\tan^2 \theta = \left(\frac{\displaystyle 425}{\displaystyle 315}\right)^2$ resulting in
> $$
> \frac{dx}{dt} = 630\pi \left[\left(\frac{\displaystyle 425}{\displaystyle 315}\right)^2 +1\right] \approx 5582 \mbox{m}/\mbox{min}
> $$
> Thus when the beam is 425 m from point R it is sweeping along the shore at approximately 5580 m/min.
>

> [!abstract] Review First
> - [[Math/Calculus/Derivatives/Implicit Differentiation 1|Implicit Differentiation 1]]
> - [[Math/Trigonometry/Approximating coordinates on the unit circle|Approximating coordinates on the unit circle]]
> - [[Math/Trigonometry/Checking a trigonometric identity at a special angle|Checking a trigonometric identity at a special angle]]
> - [[Math/Trigonometry/Locating an incomplete trigonometric solution|Locating an incomplete trigonometric solution]]
> - [[Math/Trigonometry/Non-permissible values of a trigonometric identity|Non-permissible values of a trigonometric identity]]
> - [[Math/Trigonometry/Solving a restricted cosine equation|Solving a restricted cosine equation]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Calculus/Applications of Derivatives 1 - Shadow Length of a Moving Object|Applications of Derivatives 1 - Shadow Length of a Moving Object]]
> - [[Math/Calculus/Trigonometry/Applications of Trig Derivatives 2|Applications of Trig Derivatives 2]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._
