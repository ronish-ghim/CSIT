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

- The **knowledge base** stores general domain concepts, facts, rules or cases.
- **Working memory** stores observed and derived facts for a particular consultation.

The **inference engine** matches conditions, selects applicable rules and derives conclusions. The **explanation facility** answers how a conclusion was derived and why an observation is requested. The **knowledge acquisition subsystem** supports collecting, encoding, reviewing and revising expert knowledge. The **user interface** mediates the consultation and can receive evidence from connected systems.

The **domain expert** supplies and validates domain knowledge. The **knowledge engineer** elicits concepts and exceptions, chooses representations and tests rule behavior. A developer integrates the system and manages the technical platform. **End users** supply case context and use the advice. Independent reviewers or test users can assess correctness and identify omissions.

Separate responsibility for the technical implementation from approval of the underlying knowledge. Users should know who to consult when a system cannot establish a conclusion.

## Knowledge representation and inference

| Representation | Mechanism | Example or trade-off |
|---|---|---|
| Production rules | IF conditions hold, THEN infer a conclusion or perform an action | Easy to trace individual rules. Interactions can become hard to manage at scale. |
| Frames | Represent concepts as records with slots, defaults and relationships | A Printer frame stores model, power state and diagnostic defaults. Defaults need override rules. |
| Semantic networks | Use nodes and labeled relationships | A device can be a type of printer and share inherited properties. |
| Cases | Store prior problems and resolutions for similarity-based reuse | Adapting the closest maintenance case requires compatible conditions. |
| Logic | Use formal facts and predicates | Offers explicit inference semantics with a suitable logic language. |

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

Forward chaining applies R1, adds blocked_queue, then applies R2 and returns recommend_resume_queue. R3 never fires because network_unreachable is absent. Backward chaining begins with recommend_resume_queue, reduces it to R2’s premises, proves connection_ok from memory and blocked_queue through R1, then establishes the original goal.

“Why ask whether the queue is paused?” R1 needs the observation to establish a premise of R2. “How was the recommendation reached?” Show the original facts and the R1–R2 chain. If connection_ok is unknown, ask the user or withhold the recommendation pending investigation.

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
