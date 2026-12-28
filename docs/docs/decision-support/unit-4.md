# Unit 4: Expert Systems

**CSC483 · 8 hours** · [Syllabus](/decision-support/syllabus) · [Lecture slides](/resources/decision-support/Unit_4_Expert_Systems.pdf)

## Definition, features and applications

An **expert system** is a knowledge-based computer system designed to offer conclusions or advice in a bounded domain using explicitly represented domain expertise and a reasoning mechanism. It can assist with diagnosis, classification, interpretation, planning, configuration, monitoring and recommendations. The lecture frames its **three Cs** as characteristics, capabilities and components.

Desirable characteristics include dependable domain performance, understandable explanations and timely responses. Capabilities include advising, diagnosis, justification and proposing alternatives. Components provide the architecture that supports those capabilities.

| Historical system | Domain and contribution |
|---|---|
| MYCIN | Research system that recommended treatments for certain infections using production rules and certainty factors, and supported explanation |
| DENDRAL | Used chemical knowledge and mass spectra to help infer molecular structures |
| CALEX | Combined domain rules, simulation, regression and data management in agricultural advisory work |
| EMYCIN | Reusable framework derived from MYCIN that separated much of the reasoning machinery from medical content |
| XCON | Used production rules to configure DEC computer systems from customer orders |

An ordinary program can also use rules, explanations or modular data. The distinction lies in the range of tasks and the emphasis on separating auditable domain knowledge from generic inference. Expert systems can respond consistently, preserve scarce expertise, support training and scale routine consultations.

Their cost includes acquiring and validating tacit knowledge, maintaining rules, handling exceptions and updating explanations. A narrow knowledge base does not supply broad common sense. Under out-of-scope or incomplete evidence, an expert system should identify limitations or request escalation. Classical rule bases change when maintained by people unless an explicit learning mechanism is provided.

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

**Forward chaining** is data-driven. It begins with available facts, identifies matching rules, picks one, changes working memory and repeats until no rule applies or a stopping condition is reached.

The **agenda** contains eligible rule activations. A conflict-resolution policy such as priority, specificity or recency determines the next activation. Prevent needless repetitions and decide how premises that change should affect derived facts.

**Backward chaining** is goal-driven. It selects a proposed conclusion and tries to establish premises by looking for matching facts or proving subgoals. Avoid cycles and decide how unanswered questions are handled. Failure to prove a proposition from incomplete evidence does not establish its negation unless the system explicitly adopts a closed-world assumption.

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

A domain expert may supply incorrect or incomplete knowledge. A knowledge engineer can misread the explanation. A correct rule can be encoded incorrectly or connected to a wrong field. Combining individually reasonable rules may cause a conflict or cycle. **Verification** checks logical and implementation consistency, while **validation** checks how well the system performs for its real purpose.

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

An **expert system** uses explicit domain knowledge to make inferences and offer advice in a defined field. The **knowledge base** stores general rules and facts. **Working memory** holds facts about the current case. The **inference engine** matches facts to rules, selects applicable rules and derives conclusions. The **user interface** collects inputs and presents advice. An **explanation facility** shows which evidence and rules support the conclusion, and knowledge acquisition tools help maintain rules.

A **domain expert** supplies and validates expertise. A **knowledge engineer** elicits and encodes it. Developers integrate and maintain the software, and **end users** enter case evidence and interpret recommendations. A project sponsor or manager defines scope and resources where the project requires one.

For printer diagnosis, working memory records that the printer has power and the network test fails. A rule infers a connectivity problem if those facts hold. The explanation identifies both observations so a technician can verify the advice.

:::

### Expert system development life cycle and errors

**2079 Model Q11 · 2080 Q8 · 2082 Q11**

::: details Describe the development life cycle and major sources of error.

1. **Scope and feasibility.** Define the domain, expert availability, case types and criteria for success.
2. **Knowledge acquisition.** Gather rules, exceptions and representative cases through interviews, records and observation.
3. **Representation and prototyping.** Encode rules or another suitable representation and run a small set of cases through it.
4. **Verification and validation.** Verify that the implementation follows the specification and validate recommendations against held-out cases or expert judgments.
5. **Deployment and maintenance.** Train users, log outcomes and review rules when equipment or policy changes.

**Where errors arise.** Acquisition can miss exceptions or capture conflicting knowledge. Implementation can use inaccurate inputs, mistranslate thresholds or introduce rule cycles and priority conflicts. Testing can overlook important cases, and deployed knowledge may become outdated. For example, encoding a service rule as “temperature above 80” when it should be “80 or above” misses an exact boundary case. Tests at 79, 80 and 81 expose the distinction.

:::

### Expert system features, advantages and limitations

**2082 Q4, Q9**

::: details What features characterize an expert system, and what are its benefits and limitations?

Expert systems use knowledge from a defined domain, reason from facts about a case and commonly explain their conclusions. Some model uncertainty through certainty factors, probabilities or fuzzy logic. An explicit knowledge base can be inspected and updated independently of much of the inference machinery.

| Benefit | Limitation |
|---|---|
| Consistent application of encoded expertise | Incomplete or obsolete rules produce consistently weak advice. |
| Availability for routine cases | Unfamiliar cases can fall outside its competence. |
| Explanations can support training and review | Acquiring and maintaining reliable knowledge costs time. |

For example, a maintenance system can identify common fault patterns consistently. When conflicting sensor readings match no validated case, returning uncertainty and referring the case to a technician is preferable to forcing a diagnosis.

:::
