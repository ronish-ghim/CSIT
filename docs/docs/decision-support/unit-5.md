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

### Membership function shapes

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

### Operations on fuzzy sets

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

A **fuzzy rule** has an **antecedent**, the IF condition, and a **consequent**, the THEN conclusion, for example “IF temperature is warm AND humidity is high, THEN fan speed is moderate.” The antecedent evaluates membership for the observed input, and its combined degree is the rule’s **firing strength**. In an ordinary modus ponens argument, an established antecedent supports its implied conclusion.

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

### Converting fuzzy outputs to numbers

**Defuzzification** converts an aggregated fuzzy output set into a crisp number. The **centroid** method returns its center of area. For samples on a uniformly spaced grid it can be approximated by

$$
\frac{\sum_i z_i\mu(z_i)}{\sum_i\mu(z_i)}.
$$

For a continuous aggregate with membership function $\mu_{\mathrm{agg}}$, integrate over the output domain.

$$
z^*=\frac{\int z\,\mu_{\mathrm{agg}}(z)\,dz}
          {\int \mu_{\mathrm{agg}}(z)\,dz}
$$

**Bisector** finds a point splitting the aggregate area into equal parts. **Mean of maxima** averages locations attaining the maximum membership.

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

**1. Clip and combine the rule outputs.** Clip Moderate at 0.6 and Fast at 0.4, then take the pointwise maximum. Their supports are disjoint, so their areas can be added.

**2. Find each clipped area.** Each original triangle has height 1 and half-width 20, so its area is 20. Clipping it at height $h$ removes a similar triangle whose width and height are each scaled by $1-h$.

$$
A(h)=20-20(1-h)^2=20(2h-h^2)
$$

**3. Compute the combined centroid.** Substitute $h=0.6$ and $h=0.4$ to obtain areas 16.8 and 12.8. The shapes remain symmetric about 25 and 75, respectively. Weight each center by its clipped area.

$$
z^* = \frac{16.8(25)+12.8(75)}{16.8+12.8}
     = \frac{1380}{29.6} \approx 46.62\%.
$$

In an overlapping case, partition the output axis at changes in the pointwise maximum or evaluate an adequately fine discrete grid. Weighting the centers only by rule firing strengths generally does not reproduce the Mamdani centroid.

### Worked example: zero-order and first-order Sugeno

**Zero-order Sugeno.** Keep the same firing strengths, 0.6 and 0.4, and use constant outputs of 25% and 75%. Multiply each output by its firing strength and divide by the sum of the strengths.

$$
\frac{0.6(25)+0.4(75)}{0.6+0.4}=45\%.
$$

**First-order Sugeno.** Evaluate each consequent function at the crisp input before taking the weighted average. Use $z_1=2T-30$ and $z_2=2T+10$, with T in degrees Celsius and speed expressed in percent.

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

## Past-year and model-set questions

These paraphrased questions are grouped by topic. Labels identify the original question numbers. Select a question to reveal its answer.

Question sources include the [TU 2079 model paper](https://cdcsit.edu.np/wp-content/uploads/2022/07/B.Sc_.-CSIT-8th-Sem-Model-Questions.pdf#page=8) and [2080 paper transcribed by Hamro CSIT](https://hamrocsit.com/semester/eight/decision-support-system-and-expert-system/question-bank/) and the [2082 paper transcribed by CSIT Notes](https://csitnotes.com/eighth-semester/decision-support-system-and-expert-system/past-questions/2082).

### Fuzzy rules and approximate reasoning

**2079 Model Q9 · 2080 Q9**

::: details Define a fuzzy rule and show how a fuzzy expert system reasons with it.

A **fuzzy rule** links linguistic conditions to a conclusion, for example, “IF temperature is Hot AND occupancy is High, THEN fan speed is Fast.” A membership function maps a crisp input to a degree between 0 and 1. The degree measures how well the input fits a linguistic term.

1. **Fuzzify.** Suppose the current temperature has membership 0.7 in Hot and current occupancy has membership 0.4 in High.
2. **Evaluate the antecedent.** Use minimum for AND to compute the firing strength.

   $$
   w=\min(0.7,0.4)=0.4
   $$
3. **Apply and aggregate.** In a Mamdani system using minimum implication, clip Fast at 0.4. Combine the output from all active rules pointwise, commonly using maximum.
4. **Produce the output.** A controller can use the centroid of the aggregate to obtain a crisp fan setting.

:::

### Mamdani and Takagi–Sugeno fuzzy inference

**2079 Model Q10 · 2080 Q10**

::: details Explain the main types of fuzzy inference systems and compare their outputs.

| Feature | Mamdani | Takagi–Sugeno |
|---|---|---|
| Rule consequent | A fuzzy set such as Fast | A constant or a function of the crisp inputs |
| Combining rules | Aggregate the activated output sets | Weight each consequent by its rule's firing strength |
| Crisp output | Often centroid defuzzification | Normalized weighted average when total weight is positive |
| Typical use | Interpretable linguistic control rules | Efficient numerical control, approximation and tuning |

**Worked example.** Suppose two rules fire at 0.4 and 0.6. Their zero-order Sugeno outputs are 40% and 80% fan speed.

$$
z=\frac{0.4(40)+0.6(80)}{0.4+0.6}=64\%
$$

In Mamdani inference, the consequents could instead be Moderate and Fast, each with a defined membership curve. Clip those curves at their rule strengths, combine them and calculate the centroid of the combined shape. The firing strengths alone are insufficient to calculate that centroid. In a **first-order Sugeno** system, each consequent is a linear function of the crisp inputs plus a constant, so evaluate the function before taking the weighted average.

:::

### Why use fuzzy expert systems and how inference handles graded inputs

**2082 Q5, Q10**

::: details Why use a fuzzy expert system? Explain its inference characteristics, fuzzification and defuzzification.

A fuzzy expert system represents gradual concepts such as Warm or Hot. This is useful when expert knowledge is expressed in language or abrupt thresholds produce undesirable jumps. At 28°C, a room can partially belong to both sets, so both corresponding rules can contribute to the result. Membership expresses degree of fit to a concept.

**Fuzzification** evaluates membership functions on crisp inputs. The inference system supports overlapping categories, computes rule strengths and combines rule outputs. **Defuzzification** converts a combined fuzzy output into a crisp number, for example by calculating its centroid. Sugeno inference instead combines numerical consequents by weighted averaging. Both can supply a usable actuator setting.

:::

### Generating and validating a fuzzy rule base

**2082 Q12**

::: details Describe the process of generating fuzzy rules.

Choose the decision objective, input and output variables, and their meaningful ranges. Define linguistic terms with overlapping membership functions. Elicit rules from experts or derive candidate rules from labeled examples, then confirm the conditions and consequences against domain knowledge.

For a fan controller, a rule table may use temperature and occupancy as inputs. A warm crowded room can map to Fast, while a warm lightly occupied room maps to Moderate. Check that the rules cover plausible combinations, including boundaries. Review conflicting consequents, test transitions and out-of-range inputs, and tune rules or membership functions using cases held apart from those used to design them.

:::
