# Unit 5: Fuzzy Expert Systems

**CSC483 · 7 hours** · [Syllabus](/decision-support/syllabus) · [Lecture slides](/resources/decision-support/Unit_5_Fuzzy_Expert_Systems.pdf)

## Quick revision

- **Fuzzy membership** measures how well a value fits a label. For example, 29°C can be warm to degree 0.6 and hot to degree 0.4.
- **Fuzzify → Apply rules → Combine outputs → Get a number** is the usual controller flow.
- **Mamdani** rules produce fuzzy sets. **Sugeno** rules produce numbers that are combined using a weighted average.

## Why fuzzy reasoning is needed

A **fuzzy expert system** works with labels that have gradual boundaries, such as warm and hot. With a crisp cutoff at 30°C, a fan might jump from slow to fast when the temperature moves from 29.9°C to 30°C. Fuzzy rules can let both labels apply to some degree and adjust the speed gradually.

Overlapping fuzzy sets and rules can express graded transitions and qualitative expert judgments explicitly.

**Vagueness** is about where a label's boundary lies. A membership of 0.7 in “hot” says how well a measured temperature fits that label. **Randomness** is about which event will happen. A probability of 0.7 that tomorrow will reach 30°C is a prediction about a future event.

Fuzzy reasoning does not automatically recover missing values or compute probabilities. Classical Boolean logic remains useful for crisp safety or policy boundaries.

## Fuzzy sets, linguistic variables and operations

The **universe of discourse** $X$ is the domain of possible values. A fuzzy set $A$ is defined by its **membership function**:

$$
\mu_A:X\to[0,1].
$$

A crisp set has membership 0 or 1.

A **linguistic variable** has labels such as low, medium and high. For temperature, each label has its own membership function. One reading can belong to several labels at once, and the degrees can add up to more or less than 1.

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

A **fuzzy rule** uses **IF** and **THEN**. In “IF temperature is warm AND humidity is high, THEN fan speed is moderate,” the IF part is the **antecedent** and the THEN part is the **consequent**. The **firing strength** tells you how strongly the IF part matches the readings.

Ordinary **modus ponens** uses a true condition to draw its conclusion. **Generalized fuzzy modus ponens** lets a partly matching condition contribute to a fuzzy conclusion. For example, a reading that partly fits “warm” can partly activate the “moderate speed” output.

For a warm degree of 0.6 and humid degree of 0.7, minimum AND gives a firing strength of 0.6. Product AND gives 0.42. An OR rule using maximum would fire to 0.7. In a Mamdani system, a common **implication** operation clips the consequent membership at the firing strength. **Aggregation** combines rule outputs, often by pointwise maximum.

When rules have intersecting output sets, combine them first before computing a centroid so that overlapping regions are not counted twice.

## Fuzzy inference systems

A **Fuzzy Inference System (FIS)** uses fuzzy rules to turn inputs into an output. For a fan, the **fuzzifier** starts with a number such as 29°C and finds how much it belongs to “warm” and “hot.” The rule engine uses those degrees to decide how much each rule contributes.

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

In Mamdani inference, the combined output is a shape spread across possible speeds. **Defuzzification** picks one number the fan can use. The **centroid** is the balance point of that shape. On an evenly spaced grid, multiply each speed by its membership, add the products, then divide by the sum of the memberships.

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

**2. Find each clipped area.** Each full triangle has base 40 and height 1, so its area is 20. Clipping at height $h$ cuts off a smaller triangle at the top. Its base and height are both scaled by $1-h$, so its area is $20(1-h)^2$. Subtract this from 20 to get the area that remains.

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

A **Fuzzy Logic Controller (FLC)** uses fuzzy rules in a feedback loop. A sensor reads the temperature, the controller chooses a fan speed, and the sensor measures the temperature again. Inputs can also include the difference from a target and how quickly that difference is changing.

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

A **fuzzy rule** is an IF–THEN statement whose condition and, in a Mamdani system, output can be expressed as fuzzy sets. The **antecedent** is the IF part and the **consequent** is the THEN part.

> IF temperature is Hot AND occupancy is High, THEN fan speed is Fast.

1. **Fuzzify the inputs.** Suppose the observed temperature belongs to Hot with degree 0.7, and occupancy belongs to High with degree 0.4.
2. **Evaluate the condition.** Using minimum for AND, the firing strength is

   $$
   w=\min(0.7,0.4)=0.4.
   $$

3. **Apply the consequent.** With Mamdani minimum implication, cap the membership of Fast at 0.4 throughout the output range.
4. **Aggregate.** For multiple active rules, combine the resulting sets, commonly using pointwise maximum.
5. **Defuzzify if a crisp action is required.** The centroid of the combined set gives a numerical fan speed.

The firing strength expresses the degree to which the rule applies. It gives the height of the clipped set under minimum implication. The numerical fan speed also depends on the output membership shapes and the other active rules.

:::

### Mamdani and Takagi–Sugeno fuzzy inference

**2079 Model Q10 · 2080 Q10**

::: details Explain the main types of fuzzy inference systems and compare their outputs.

A **fuzzy inference system (FIS)** maps inputs to outputs through fuzzy rules. Mamdani and Takagi–Sugeno systems differ principally in how their consequents are represented and combined.

| Basis | Mamdani | Takagi–Sugeno |
|---|---|---|
| Consequent | A fuzzy set, such as Moderate | A constant (zero order) or a function of crisp inputs (first order when affine) |
| Rule effect | Clip or scale the consequent using the firing strength | Evaluate each rule's numerical output and weight it by the firing strength |
| Final output | Aggregate fuzzy sets and defuzzify to obtain a crisp value when needed | Compute a normalized weighted average when the sum of weights is positive |
| Application | Linguistic rules that operators can interpret | Efficient computation, numerical modeling and controller tuning |

**Worked Sugeno example.** Two rules fire at 0.4 and 0.6, with constant fan outputs of 40% and 80%.

$$
z=\frac{0.4(40)+0.6(80)}{0.4+0.6}=64\%.
$$

In a first-order Sugeno system, evaluate each affine output function at the actual inputs before taking the weighted average. With Mamdani, supply output membership curves, apply implication to each curve and combine them. Compute the centroid from that combined shape. Firing strengths alone do not determine the Mamdani centroid.

A **Tsukamoto** system is another variant. Its consequent membership function is monotonic, allowing each rule's firing strength to determine a crisp consequent. The final output is a weighted average of those crisp values.

:::

### Why use fuzzy expert systems and how inference handles graded inputs

**2082 Q5, Q10**

::: details Why use a fuzzy expert system? Explain its inference characteristics, fuzzification and defuzzification.

A **fuzzy expert system** uses approximate reasoning when concepts such as Warm, Hot or High Load have gradual boundaries. It captures expertise expressed as linguistic rules and can produce gradual changes in output around conventional thresholds. At 28°C, both Warm and Hot rules may influence the fan speed.

**FIS characteristics.** Membership functions can overlap. More than one rule may fire for the same inputs. The choice of operators determines rule strengths and how outputs combine. The resulting recommendation can often be traced through the applicable rules.

- **Fuzzification** evaluates membership functions for measured inputs. For example, a temperature may have membership 0.6 in Warm and 0.4 in Hot. These degrees describe fit to a term.
- **Inference and aggregation** evaluate active rules and combine their effects. For example, one rule can support Moderate speed while another supports Fast.
- **Defuzzification** converts a fuzzy output set into a crisp value, such as an exact fan-speed percentage. The Mamdani centroid computes the center of area of the aggregate. Sugeno directly combines numerical rule outputs to produce a crisp value.

A useful system needs well-chosen membership functions and coverage of realistic cases. Missing or conflicting evidence requires appropriate handling, such as requesting another reading or using a defined fallback.

:::

### Generating and validating a fuzzy rule base

**2082 Q12**

::: details Describe the process of generating fuzzy rules.

A **fuzzy rule base** is the collection of IF–THEN rules that describes how linguistic conditions influence an output. Build it systematically so rules can be traced and tested.

1. **Specify the objective and variables.** For fan control, choose temperature and occupancy as inputs and fan speed as output. Define units and operating ranges.
2. **Define linguistic terms and membership functions.** Use terms such as Warm and Hot for temperature, Low and High for occupancy, and Moderate and Fast for speed. Choose overlap based on domain knowledge or examples.
3. **Elicit or derive candidate rules.** Interview experts, consult operating guidance or examine labeled cases. Record rules in a table so coverage and conflicts are visible.
4. **Check rule coverage and consistency.** Review realistic combinations and transitions. Investigate contradictory consequents for the same condition and define how concurrent outputs combine.
5. **Validate and tune.** Test ordinary cases, boundary readings, out-of-range inputs and cases where no rule fires. Use separate cases to check whether revisions generalize.

| Temperature | Occupancy | Example consequent |
|---|---|---|
| Warm | Low | Moderate |
| Warm | High | Fast |
| Hot | Low | Fast |
| Hot | High | Fast |

These rules illustrate the Warm and Hot part of the design. If the physical input range includes cooler conditions, add and test rules covering those conditions as well.

:::
