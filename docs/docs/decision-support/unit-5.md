# Unit 5: Fuzzy Expert Systems

**CSC483 · 7 hours** · [Syllabus](/decision-support/syllabus) · [Lecture slides](/resources/decision-support/Unit_5_Fuzzy_Expert_Systems.pdf)

## Why fuzzy reasoning is needed

A **fuzzy expert system** uses fuzzy sets and inference rules to reason about graded categories described in language. A precise temperature can satisfy “warm” to degree 0.6 and “hot” to degree 0.4. A conventional crisp threshold that switches from warm to hot at a single value can produce abrupt changes even when measurements differ only slightly.

Overlapping fuzzy sets and rules can express graded transitions and qualitative expert judgments explicitly.

**Vagueness** concerns a concept whose boundaries are gradual. **Randomness** concerns which event will occur. A 0.7 membership in “hot” describes how well the measured temperature fits that label. A 0.7 probability describes how likely a defined event is under a model. Measurement error, missing observations and conflicting claims require appropriate handling.

Fuzzy reasoning does not automatically recover missing values or compute probabilities. Classical Boolean logic remains useful for crisp safety or policy boundaries.

## Fuzzy sets, linguistic variables and operations

The **universe of discourse** $X$ is the domain of possible values. A fuzzy set $A$ is defined by its **membership function**:

$$
\mu_A:X\to[0,1].
$$

A crisp set has membership 0 or 1.

A **linguistic variable** is a variable described by terms such as low, medium and high, each modeled by a fuzzy set on its domain. A membership degree is relative to a declared set and context. The memberships of a reading in several sets need not sum to 1.

A **triangular** membership function increases linearly from its left endpoint a to its peak b, then decreases linearly to its right endpoint c. For $a<b<c$, membership is zero outside the interval and rises and falls linearly inside it:

$$
\mu(x)=
\begin{cases}
0 & x<a\ \text{or}\ x>c, \\
\dfrac{x-a}{b-a} & a\le x\le b, \\
\dfrac{c-x}{c-b} & b<x\le c.
\end{cases}
$$

- A **trapezoid** has a plateau of full membership.
- A **Gaussian** uses a smooth bell with center and width.
- Shoulder functions can cover extreme portions of the input domain.
- The **support** is the set of values with positive membership, the **core** is where membership is 1, and the **α-cut** for α > 0 collects values whose membership is at least α.

| Operation | Common fuzzy definition | If μA(x) = 0.7 and μB(x) = 0.4 |
|---|---|---:|
| Complement | 1 − μA(x) | 0.3 |
| Intersection | min(μA(x), μB(x)) | 0.4 |
| Union | max(μA(x), μB(x)) | 0.7 |
| Algebraic product | μA(x) × μB(x) | 0.28 |
| Algebraic sum | μA(x) + μB(x) − μA(x)μB(x) | 0.82 |

A **t-norm** extends conjunction and a **t-conorm** extends disjunction. Minimum and maximum are common choices. Product and algebraic sum are alternatives. State the operator used because it determines the rule result. For a triangular set with points (20, 25, 35), membership at 29 is

$$
\frac{35-29}{35-25}=0.6.
$$

Its 0.5-cut is [22.5,30], using the points where each slope meets membership 0.5.

## Fuzzy rules and approximate reasoning

A **fuzzy rule** has an antecedent and consequent, for example “IF temperature is warm AND humidity is high, THEN fan speed is moderate.” The antecedent evaluates membership for the observed input, and its combined degree is the rule’s **firing strength**. In an ordinary modus ponens argument, an established antecedent supports its implied conclusion.

In **generalized fuzzy modus ponens**, an observation A′ approximating a rule’s fuzzy antecedent A can produce a modified consequent B′. The specific output depends on the membership, connectives and implication rule.

For a warm degree of 0.6 and humid degree of 0.7, minimum AND gives a firing strength of 0.6. Product AND gives 0.42. An OR rule using maximum would fire to 0.7. In a Mamdani system, a common **implication** operation clips the consequent membership at the firing strength. **Aggregation** combines rule outputs, often by pointwise maximum.

When rules have intersecting output sets, combine them first before computing a centroid so that overlapping regions are not counted twice.

## Fuzzy inference systems

A **Fuzzy Inference System (FIS)** maps inputs to outputs by evaluating fuzzy rules under defined operators. In standard controller use, the **fuzzifier** maps crisp inputs to membership degrees.

- The **knowledge base** stores membership definitions and rules.
- The **inference engine** evaluates antecedents and applies consequents.

An output stage aggregates rule effects and, when needed, converts a fuzzy output set into a crisp command. A Mamdani inference engine can return an aggregated fuzzy output for interpretation. A Sugeno system computes a numeric output by combining rule functions or constants.

```mermaid
flowchart TD
    A["Measured inputs"] --> B["Fuzzification"]
    B --> C["Evaluate rules"]
    K["Rule base and membership definitions"] --> B
    K --> C
    C --> D["Combine rule effects"]
    D --> E["Crisp output when required"]
```

| System | Rule consequent | Output computation |
|---|---|---|
| Mamdani | A fuzzy set such as Moderate | Apply implication, aggregate fuzzy outputs, then defuzzify for a crisp command |
| Takagi–Sugeno or TSK | A constant or function of the inputs | Compute a firing-strength weighted average of rule outputs in the common normalized form |
| Tsukamoto, supplementary | A consequent set with a monotonic membership function | Solve a crisp consequent per rule at its firing strength, then combine by weighted average |

**Centroid** returns the center of area of the aggregated fuzzy set. For samples on a uniformly spaced grid it can be approximated by

$$
\frac{\sum_i z_i\mu(z_i)}{\sum_i\mu(z_i)}.
$$

For a continuous set it is the corresponding ratio of integrals. **Bisector** finds a point splitting the aggregate area into equal parts. **Mean of maxima** averages locations attaining the maximum membership.

These can produce different results for an asymmetric aggregate.

### Worked example: Mamdani fan controller

Use temperature 29 °C and a humidity reading whose High membership is 0.7. The temperature membership functions are triangular:

$$
\text{Warm }(20,\;25,\;35)\qquad\text{Hot }(25,\;35,\;45).
$$

At 29 °C their memberships are 0.6 and 0.4 respectively. Assume no other rule fires in this case.

| Rule | Antecedent | Firing strength with min AND | Output triangle, speed percent |
|---|---|---:|---|
| R1 | Warm AND High humidity | min(0.6,0.7) = 0.6 | Moderate (5,25,45) |
| R2 | Hot AND High humidity | min(0.4,0.7) = 0.4 | Fast (55,75,95) |

Clip Moderate at 0.6 and Fast at 0.4, then aggregate by maximum. These example output supports are disjoint, so the area of the aggregate is the sum of the two clipped areas. For a symmetric unit-height triangle with half-width 20, clipping at height h gives area $20(2h-h^2)$ by subtracting the top similar triangle.

The clipped areas are 16.8 and 12.8, and their centroids stay at 25 and 75 by symmetry. The exact aggregate centroid for this design is

$$
z^* = \frac{16.8(25)+12.8(75)}{16.8+12.8}
     = \frac{1380}{29.6} \approx 46.62\%.
$$

In an overlapping case, partition the output axis at changes in the pointwise maximum or evaluate an adequately fine discrete grid. Weighting the centers only by rule firing strengths generally does not reproduce the Mamdani centroid.

### Worked example: zero-order and first-order Sugeno

Keep the same input sets and firing strengths. Assign zero-order consequents 25 and 75. The weighted output is

$$
\frac{0.6(25)+0.4(75)}{0.6+0.4}=45\%.
$$

The zero-order consequences are constants. For a first-order system, the consequent can be a linear function such as $z_1=2T-30$ and $z_2=2T+10$, with T in degrees Celsius and speed expressed in percent.

At T = 29 the local outputs are 28 and 68, giving

$$
\frac{0.6(28)+0.4(68)}{1}=44\%.
$$

Output functions and rule coverage need validation across the full operating range.

For either method, a zero denominator means no effective output was established. Define safe fallback behavior, signal the condition, and test the covered input ranges. Clamping a command to actuator limits is a separate engineering decision. Hard safety interlocks should remain effective even when fuzzy rules give a conflicting command.

## Fuzzy logic controllers and development

A **Fuzzy Logic Controller (FLC)** uses a fuzzy inference system as part of a control loop. Sensors measure the current system state. Inputs can be readings, error from a target, and rate of change of error. The controller computes an actuator command, the process responds, and the sensors feed back new measurements.

For a fan, temperature and humidity can determine fan speed; the subsequent readings provide feedback. Common applications include appliance control, traffic timing, industrial processes and robotics.

```mermaid
flowchart TD
    A["Target and measured state"] --> B["Fuzzy controller"]
    B --> C["Actuator command"]
    C --> D["Controlled process"]
    D --> E["Sensor measurements"]
    E --> A
```

1. Specify the decision or control objective and safe operating range.
2. Select variables, units, ranges and linguistic labels.
3. Design membership functions and ensure coverage, including extrema.
4. Elicit rules, resolve contradictory advice and define priorities or aggregation.
5. Choose connectives, inference type and output conversion.
6. Validate against representative, boundary and fault cases and tune with experts.
7. Deploy with logging, limits, fallback and maintenance procedures.

Fuzzy control can encode expert heuristics without a complete analytical plant model. It can make gradual transitions transparent through rules, which helps when designing and explaining a controller. Rule bases can grow rapidly with multiple inputs, and poorly calibrated membership functions or rules can produce unreliable or unstable behavior.

Assess response time, overshoot, settling, steady-state error, disturbances and sensor faults. Interpretability does not substitute for testing control safety.

## Exam preparation

- **Short answer:** Define fuzzy set, membership function, α-cut and firing strength. Distinguish membership from probability.
- **Long answer:** Draw an FLC in a feedback loop, explain each functional block, and compare Mamdani with Sugeno.
- **Problem:** For degrees 0.2 and 0.8, calculate complement of the first, min AND, max OR and product AND. Results are 0.8, 0.2, 0.8 and 0.16.
- **Numerical:** Two Sugeno rules fire at 0.3 and 0.5 with constant outputs 20 and 60. The normalized result is 45. Explain what changes if both strengths are zero.
- **Design:** Build two input variables and at least four rules for an irrigation controller. Describe overlap, a sensor fault test, actuator limits and one hard safety constraint.

[Exam review](/decision-support/faq/exam-questions) · [Mamdani and Sugeno FIS reference](https://www.mathworks.com/help/fuzzy/types-of-fuzzy-inference-systems.html).
