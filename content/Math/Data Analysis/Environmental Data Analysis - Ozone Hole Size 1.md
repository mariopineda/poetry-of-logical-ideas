---
type: qod
publish: true
course:
  - "Mathematics 10C"
  - "Mathematics 30-2"
topic: "Data Analysis"
show_solution: true
qod_id: "QOD-741C085147FF037C98FEFE47"
title: "Environmental Data Analysis - Ozone Hole Size 1"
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

The ozone layer is a region of Earth's atmosphere that absorbs most of the Sun's harmful ultraviolet radiation. Certain human-made chemicals like chlorofluorocarbons (CFC) used in refrigerants and spray cans create a hole in the ozone layer over Antarctica each spring. The size of the ozone hole between the years 1979 and 2018 can be modelled by the cubic function $s(t)=at^3+bt^2+ct+d$ where $t$ is elapsed time in years since 1979, $s$ is the size of the ozone hole in millions of square kilometers and the parameters are $a=0.001787$, $b=-0.1324$, $c=3.1576$ and $d=0.1$

1. Sketch the function describing the size of the ozon hole. Label the axes appropriatelly. What are your window settings?
2. Determine the size of the ozon hole in 1979 and in 2018. How many times larger was it in 2018 compared to 1979? Round your answer to the nearest whole number.
3. What is an appropriate domain and range for this context?
4. Which year did the size of the ozon hole become larger than the land area of Canada? The total land area of Canada is 9093507 $\mbox{km}^2$.

> [!info]- Hint 1
> Convert each calendar year to elapsed years from 1979. Check both endpoints and any interior turning points before stating the range.

## Solution

> [!example]- Show solution
>
> ### A.
>
> ![ozone hole size](https://raw.githubusercontent.com/mariopineda/poetry-of-logical-ideas/v5/content/Math/Images/Legacy/ozone-hole-size.png)
> A suitable calculator window is X:$[0,39,1]$ and Y:$[0,30,5]$. The legacy graph is illustrative; use the corrected domain and axes when sketching.
>
> ### B.
>
> In 1979, $t=0$ and $s(0)=0.1$ million $\mbox{km}^2$. In 2018, $t=39$ and $s(39)=27.869053$ million $\mbox{km}^2$. The ratio is $\displaystyle\frac{27.869053}{0.1}=278.69053\approx279$. The 2018 area was about 279 times the 1979 area.
>
> ### C.
>
> Domain: $[0,39]$ years. Using the graph or calculator maximum/minimum features, the two interior turning values are approximately $24.588$ and $23.903$ million square kilometres. Compare these with the endpoint values $0.1$ and $27.869053$. The range is $[0.1,27.869053]$ million square kilometres.
>
> ### D.
>
> Graph $Y_2=9.093507$ and use the intersection feature. The threshold occurs at $t\approx3.2791$ years after 1979. The model exceeds the threshold just after this point, during 1982. If only integer-year observations are compared, the first is $t=4$, or 1983.
>
> > [!info]- Source
> > [NASA Ozone Watch (2019)](https://ozonewatch.gsfc.nasa.gov/)
>

> [!abstract] Review First
> - [[Math/Relations and Functions/Properties of Functions 1|Properties of Functions 1]]
> - [[Math/Exponential Functions/Exponential Regression - Substance Decay 1|Exponential Regression - Substance Decay 1]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Data Analysis/Environmental Data Analysis - Glaciers Lost 1|Environmental Data Analysis - Glaciers Lost 1]]
> - [[Math/Data Analysis/Environmental Data Analysis - Sea Level Trend 1|Environmental Data Analysis - Sea Level Trend 1]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._
