# Unit 4: Expert Systems

**CSC483 · 8 hours** · [Syllabus](/decision-support/syllabus) · [Lecture slides](/resources/decision-support/Unit_4_Expert_Systems.pdf)

## Quick revision

- An **expert system** gives specialist advice for a narrow problem.
- The **knowledge base** stores the rules. **Working memory** holds the facts for this case. The **inference engine** applies the rules.
- **Forward chaining** asks “What follows from these facts?” **Backward chaining** asks “What facts would prove this goal?”

## Definition, features and applications

An **expert system** is a computer program that uses specialist knowledge to solve problems in a specific area. A printer expert system, for example, can ask about a paused queue and recommend what to check next. Expert systems can diagnose faults, suggest plans, classify cases or configure products.

Remember the **three Cs**.

| C | Question | Printer example |
|---|---|---|
| Characteristics | What qualities should it have? | Give dependable, timely advice and explain it clearly. |
| Capabilities | What can it do? | Diagnose the fault, recommend an action and suggest alternatives. |
| Components | What parts make it work? | A knowledge base, an inference engine and the other parts shown below. |

| Historical system | Domain and contribution |
|---|---|
| MYCIN | Research system that recommended treatments for certain infections using production rules and certainty factors, and supported explanation |
| DENDRAL | Used chemical knowledge and mass spectra to help infer molecular structures |
| CALEX | Combined domain rules, simulation, regression and data management in agricultural advisory work |
| EMYCIN | Reusable framework derived from MYCIN that separated much of the reasoning machinery from medical content |
| XCON | Used production rules to configure DEC computer systems from customer orders |

An expert system keeps its subject knowledge in a **knowledge base** so specialists can inspect and update it. A reusable **inference engine** applies that knowledge. This can preserve a specialist's experience, give consistent advice, and help train new staff.

Building an expert system takes time because experts may find it hard to explain how they recognize exceptions. Rules also need updates when the domain changes. If a printer fault falls outside its rules, the system can ask for more facts or send the case to a technician.

## Architecture and people

```mermaid
flowchart TD
    U["User and consultation interface"] <--> I["Inference engine"]
    I <--> K["Domain knowledge base"]
    I <--> W["Working memory for this case"]
    I --> E["Explanation facility"]
    E --> U
    A["Knowledge acquisition and review"] --> K
```

| Component | Role during a consultation |
|---|---|
| **Knowledge base** | Stores reusable domain concepts, facts, rules or cases. |
| **Working memory** | Holds observed and derived facts for the current case. |
| **Inference engine** | Matches evidence to rules, selects eligible rules and derives conclusions. |
| **Explanation facility** | Shows how a conclusion was reached or why the system asks for an observation. |
| **Knowledge acquisition subsystem** | Supports collection, encoding, review and revision of expert knowledge. |
| **User interface** | Collects user input and presents advice. It can also accept evidence from connected systems. |

### Who does what?

- **Domain expert and knowledge engineer.** The expert supplies and validates domain knowledge. The knowledge engineer elicits concepts and exceptions, chooses representations and tests rule behavior.
- **Developer and end users.** The developer integrates and maintains the system. End users supply case context and interpret the advice.
- **Independent reviewers.** Reviewers or test users assess correctness and identify omissions.

Separate responsibility for the technical implementation from approval of the underlying knowledge. Users should know who to consult when a system cannot establish a conclusion.

## Knowledge representation and inference

| Representation | Mechanism | Example or trade-off |
|---|---|---|
| Production rules | IF conditions hold, THEN infer a conclusion or perform an action | Easy to trace individual rules. Interactions can become hard to manage at scale. |
| Frames | Represent concepts as records with slots, defaults and relationships | A Printer frame stores model, power state and diagnostic defaults. Defaults need override rules. |
| Semantic networks | Use nodes and labeled relationships | A device can be a type of printer and share inherited properties. |
| Cases | Store prior problems and resolutions for similarity-based reuse | Adapting the closest maintenance case requires compatible conditions. |
| Logic | Use formal facts and predicates | Offers explicit inference semantics with a suitable logic language. |

### Reason from facts or from a goal

**Forward chaining** starts with facts and works toward a conclusion. For example, the printer has power and its queue is paused. A rule uses those two facts to infer that the queue is blocked. The new fact can then trigger another rule.

The **agenda** lists the rules ready to run. When several match, the engine uses a **conflict-resolution policy** to pick one, for example by giving urgent rules higher priority. The engine repeats the match-and-run process until it reaches a stopping condition or runs out of rules to apply.

**Backward chaining** starts with a possible conclusion and works back to the facts needed to prove it. For example, to decide whether to resume a printer queue, first ask which rule recommends that action. Then check whether each of its conditions is true. A missing fact leaves the conclusion unproven.

### Worked inference: classroom printing service

Initial facts are device_powered, queue_paused and connection_ok. The policy has three rules.

| Rule | IF | THEN |
|---|---|---|
| R1 | device_powered AND queue_paused | blocked_queue |
| R2 | blocked_queue AND connection_ok | recommend_resume_queue |
| R3 | device_powered AND network_unreachable | recommend_check_network |

**Forward chaining starts with the facts.**

1. R1 matches because the device has power and the queue is paused. Add the blocked-queue fact to working memory.
2. R2 now matches the blocked queue and the working connection. Recommend resuming the queue.
3. R3 stays inactive because no fact establishes that the network is unreachable.

**Backward chaining starts with a goal.** To prove the resume recommendation, select R2. Its connection premise is already in working memory. To establish the blocked-queue premise, use R1 and check for power and a paused queue. Once both premises of R2 are established, the goal follows.

**What the explanation facility shows.** If the system asks whether the queue is paused, that observation supports R1, which supplies a premise for R2. To explain a completed recommendation, show the original facts and the R1–R2 chain. If the connection is unknown, request that evidence or withhold the recommendation pending investigation.

The following small CLIPS example represents the same forward-chaining trace. Load it in CLIPS, run reset and run, and inspect the asserted facts.

```text
(deffacts opening-case
    (device-powered)
    (queue-paused)
    (connection-ok))

(defrule identify-blocked-queue
    (device-powered)
    (queue-paused)
    =>
    (assert (blocked-queue)))

(defrule recommend-resume-queue
    (blocked-queue)
    (connection-ok)
    =>
    (assert (recommendation resume-queue)))

(defrule recommend-network-check
    (device-powered)
    (network-unreachable)
    =>
    (assert (recommendation check-network)))
```

An **expert system shell** provides facilities such as rule execution and working memory without a completed domain knowledge base. EMYCIN is a historical example. CLIPS and Jess can express production rules. A shell’s default agenda, matching and explanation capabilities affect the resulting behavior.

### Uncertainty and scope

When reliable probability estimates exist, probabilistic methods can represent evidence and uncertainty. **Certainty factors**, as used in historical systems such as MYCIN, encode rule-based degrees of support under specific combination conventions. They should not be casually interpreted as probabilities.

**Fuzzy membership** describes graded fit to a concept. For example, a reading can be partly warm even if measured precisely. [Unit 5](/decision-support/unit-5) develops this distinction. An expert system should distinguish unknown evidence from a known negative result, expose contradictory evidence, and preserve the assumptions behind advice.

## Development life cycle and error sources

| Phase | Main work | Typical error and check |
|---|---|---|
| Identification | Select a bounded problem, users and success criteria, and obtain expertise | Inappropriate scope. Review cases outside the domain and define limits. |
| Conceptualization | Elicit concepts, relationships, exceptions and decision strategies | Miscommunication or missed exceptions. Validate with multiple experts and contrasting cases. |
| Formalization | Use rules, cases, frames or logic and choose inference and conflict policies | Ambiguous symbols or wrong reasoning direction. Review a glossary and manually trace rules. |
| Implementation | Encode representative knowledge, build a prototype and integrate sources | Reversed conditions, duplicate rules or invalid facts. Use unit and integration cases. |
| Testing | Verify execution and validate recommendations and explanations with experts | Biased test data or missing exception cases. Reserve independent and out-of-scope cases. |
| Deployment and maintenance | Monitor use, retire stale rules, version knowledge and repeat tests | Drift or unauthorized updates. Require reviewed changes, audit and rollback. |

Errors can enter at any step. An expert may forget an exception, a knowledge engineer may misunderstand it, or a developer may reverse a rule's condition. Two reasonable rules can even conflict when used together. **Verification** checks that the rules and program work as specified. **Validation** checks that the advice is correct and useful for real cases.

Rule coverage, reachability, contradiction checks, benchmark cases and review of explanations all provide different evidence. A confident answer based on bad evidence is a failure even if the rule engine performed as programmed.

## Exam preparation

- **Short answer:** Define working memory, inference engine, expert system shell and heuristic. Explain why explanations make a rule base easier to debug.
- **Long answer:** Draw expert system architecture, describe all participant roles, and map errors to the stages that introduce or detect them.
- **Trace:** Remove connection_ok from the printer example. R1 still derives blocked_queue, and R2 cannot establish the recommendation. Explain the difference between unknown and false.
- **Design:** Represent three equipment-maintenance rules, including an exception. Trace forward and backward reasoning and design tests for inconsistent or missing evidence.
- **Conceptual:** Compare MYCIN, DENDRAL, CALEX and XCON by domain, sources of expertise and outputs.

[CLIPS documentation](https://www.clipsrules.net/Documentation.html) · [Unit 5](/decision-support/unit-5).

## Past-year and model-set questions

These paraphrased questions are grouped by topic. Labels identify the original question numbers. Select a question to reveal its answer.

Question sources include the [TU 2079 model paper](https://cdcsit.edu.np/wp-content/uploads/2022/07/B.Sc_.-CSIT-8th-Sem-Model-Questions.pdf#page=8) and [2080 paper transcribed by Hamro CSIT](https://hamrocsit.com/semester/eight/decision-support-system-and-expert-system/question-bank/) and the [2082 paper transcribed by CSIT Notes](https://csitnotes.com/eighth-semester/decision-support-system-and-expert-system/past-questions/2082).

### Expert system architecture and people

**2079 Model Q8 · 2080 Q11**

::: details Explain the structure of an expert system and the roles of the people who interact with it.

An **expert system** is a computer system that applies explicit domain knowledge and inference to diagnose, advise or solve problems in a restricted field.

```mermaid
flowchart TD
    U["User interface"] <--> I["Inference engine"]
    I <--> K["Knowledge base"]
    I <--> W["Working memory"]
    I --> E["Explanation facility"]
    E --> U
    A["Knowledge acquisition"] --> K
```

| Component | Function |
|---|---|
| Knowledge base | Stores reusable domain facts, rules, cases or relationships. |
| Working memory | Stores observations and conclusions about the current case. |
| Inference engine | Matches rules against evidence, selects applicable rules and derives conclusions. |
| User interface | Accepts case details and presents advice or requests for evidence. |
| Explanation facility | Shows which facts and rules support a result or why an observation was requested. |
| Knowledge acquisition | Helps collect, encode, validate and update expertise. |

**Example.** The system records that a printer has power and fails a network test. The inference engine matches a rule that checks both facts and recommends investigating connectivity. The explanation identifies the observations and rule, allowing the technician to review the basis of the advice.

**People involved.** The domain expert supplies and validates expertise. The knowledge engineer elicits exceptions, chooses representations and tests rules. Developers integrate the software and maintain the platform. End users supply case facts and act on recommendations. A project manager coordinates scope and resources, and independent reviewers can validate the system on representative cases.

:::

### Expert system development life cycle and errors

**2079 Model Q11 · 2080 Q8 · 2082 Q11**

::: details Describe the development life cycle and major sources of error.

Expert system development converts domain expertise into a maintained knowledge base and checks that its recommendations are suitable for real cases.

| Stage | Main activity | Common error and prevention |
|---|---|---|
| Identification | Define the problem, users, scope and success criteria. | An overly broad domain makes advice unreliable. Specify supported and out-of-scope cases. |
| Conceptualization | Elicit concepts, rules and exceptions. | Interviews may miss tacit knowledge. Compare multiple experts and real cases. |
| Formalization | Select a representation and inference strategy. | Ambiguous terms or conflicting rules can yield inconsistent conclusions. Define terms and trace rules manually. |
| Implementation | Encode rules and integrate inputs. | Reversed comparisons or incorrect fields can trigger the wrong rule. Test each condition and input mapping. |
| Testing | Verify operation and validate advice. | Using only familiar cases hides weaknesses. Include independent, missing-data and boundary cases. |
| Deployment and maintenance | Train users and review cases, outcomes and changes. | Rules can become stale. Assign owners, version changes and repeat regression checks. |

**Verification** asks whether the system implements its rules and specification correctly. **Validation** asks whether it solves the intended problem effectively. For example, encoding “above 80” in place of “80 or above” causes an error at exactly 80. Test 79, 80 and 81 to establish the intended boundary. Also check rule priorities and cycles, and distinguish absent evidence from a known negative finding.

:::

### Expert system features, advantages and limitations

**2082 Q4, Q9**

::: details What features characterize an expert system, and what are its benefits and limitations?

An **expert system** gives advice within a bounded domain by reasoning over explicitly represented knowledge. Its principal features are a reusable knowledge base, a separate inference mechanism, case-specific working memory and, in many systems, explanations. Some systems represent uncertain evidence using methods such as certainty factors, probabilities or fuzzy memberships when appropriate to the problem.

| Advantage | Corresponding limitation |
|---|---|
| Gives consistent advice for similar cases | Incomplete or outdated rules can produce consistently poor advice. |
| Makes scarce expertise available for routine consultations | Cases beyond the represented domain may require a human expert. |
| Preserves knowledge and can explain conclusions | Eliciting, encoding and maintaining tacit knowledge takes time. |
| Can respond quickly and support training | Advice depends on correct inputs and validated rules. |

For example, a printer support system can identify common causes and show the observations behind each recommendation. If the evidence conflicts or no validated rule applies, the system can request more facts or refer the case to a technician.

:::
