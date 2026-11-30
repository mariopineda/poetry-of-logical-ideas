---
type: qod
publish: true
course:
  - "Mathematics 30-1"
  - "Mathematics 30-2"
topic: "Fundamental Counting Principle"
show_solution: true
qod_id: "QOD-62AB452A99DC103366897278"
title: "Fundamental Counting Principle 3"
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

A public health agency is coordinating the distribution of vaccines to remote clinics. They need to plan routes for delivery trucks. There are 4 main distribution hubs.

- There are 5 possible routes from the central warehouse to Distribution Hub A.    
- There are 3 possible routes from Distribution Hub A to Distribution Hub B.
- There are 2 possible routes from Distribution Hub B to Distribution Hub C.
- There are 4 possible routes from the central warehouse directly to Distribution Hub C.

Assume a delivery truck can only take one route between any two locations.

a) How many different routes can a delivery truck take to deliver vaccines from the central warehouse to Distribution Hub C, passing through both Hub A and Hub B?

b) How many different routes can a delivery truck take to deliver vaccines from the central warehouse to Distribution Hub C using any combination of routes?

_Hint: Draw a schematic of the hubs and their connecting routes_

## Solution

> [!example]- Show solution
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}
> % Define nodes
>  \node (warehouse) at (0,0) {Central Warehouse};
>  \node (hubA) at (3,0) {Hub A};
>  \node (hubB) at (6,0) {Hub B};
>  \node (hubC) at (9,0) {Hub C};
>
>  % Draw routes
>  \draw[->] (warehouse) to [bend left=20] node[above] {5 routes} (hubA);
>  \draw[->] (hubA) to [bend left=20] node[above] {3 routes} (hubB);
>  \draw[->] (hubB) to [bend left=20] node[above] {2 routes} (hubC);
>  \draw[->] (warehouse) to [bend right=20] node[below] {4 routes} (hubC);
>
> \end{tikzpicture}
> \end{document}
> ```
> a) To find the number of routes from the central warehouse to Distribution Hub C, passing through both Hub A and B, we use the fundamental counting principle.
> FCP: $5 \times 3 \times 2=30$
> There are 30 different routes for a delivery truck to take to deliver vaccines from the central warehouse to Distribution Hub C, passing through both Hub A and Hub B.
>
> b) To find the number of routes from the central warehouse to Distribution Hub C using any combination of routes, we need to consider the direct routes and the routes through Hub A and Hub B.
>
> We calculated the routes through A and B in part a. For the direct routes, we were given that there are 4 possible routes from the central warehouse directly to Distribution Hub C.
>
> Using the fundamental counting principle, we add the routes to get the total number of possible routes.
>
> $30 + 4 = 34$
>
> There are 34 different routes a delivery truck can take to deliver vaccines from the central warehouse to Distribution Hub C.
>
> $3 + 2 + 6 = 11$ routes
>

> [!abstract] Review First
> _No linked questions yet._

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Combinatorics/Fundamental Counting Principle 2|Fundamental Counting Principle 2]]
> - [[Math/Combinatorics/Fundamental Counting Principle 4|Fundamental Counting Principle 4]]
> - [[Math/Combinatorics/Permutation Formula - Practice 7 - Miscounted Trail Lunches|Permutation Formula - Practice 7 - Miscounted Trail Lunches]]
> - [[Math/Combinatorics/Fundamental Counting Principle 12 - Robot Delivery Routes|Fundamental Counting Principle 12 - Robot Delivery Routes]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._
