# Unit 2: Designing, Developing and Evaluating DSS

**CSC483 · 10 hours** · [Syllabus](/decision-support/syllabus) · [Lecture slides](/resources/decision-support/Unit_2_Designing_Developing_and_Evaluating_DSS.pdf)

## Decision-oriented diagnosis

A **decision-oriented diagnosis** studies a specific managerial decision and its current process before specifying software. In the lecture’s Stabell-based approach, collect evidence about the decision, describe how it is actually made, and establish a norm for how it should be made. Observe real cases, interview decision makers and intermediaries, and sample reports, models and exceptions.

Identify the trigger, frequency, owner, participants, information used, alternatives, constraints, approval authority and consequences of delay. Compare the descriptive workflow against the normative workflow. A gap can be informational, organizational, model-related or caused by the timing of access.

A **requirement** states an observable system capability or constraint. “Show stock on hand, forecast demand and supplier lead time for each candidate reorder” specifies decision data. “Produce monthly scenarios in under five seconds for representative files” sets a measurable performance goal. Avoid treating existing paperwork as the design specification.

If a manager currently copies data into a spreadsheet because no integration exists, spreadsheet copying is evidence of a problem, not necessarily a required interaction.

### Worked diagnosis

A distributor approves transfers among four warehouses. Staff spend two days combining spreadsheets, and alternatives omit demand at the receiving warehouse. Interview the planner, dispatcher, inventory owner and finance approver. Observe three transfers and identify source-data versions, manual handoffs and disagreement over unit costs.

A feasible prototype can compare two routes from a trusted inventory snapshot and flag stale data. Desired outcomes include evidence traceability, faster comparison, and a named manager who approves the transfer. Performance should be measured over both ordinary and exception cases.

## Feasibility, sourcing and development approach

A **feasibility study** compares plausible ways to meet the decision need and documents whether the solution is worth building. Include an executive summary, problem and scope, baseline, alternatives including retaining the current process where relevant, technical feasibility, expected benefits and costs, schedule, risks, implementation approach and recommendation.

| Dimension | Question | Evidence |
|---|---|---|
| Technical and data | Can the model, data, integrations and infrastructure support the decision? | Proof of concept, source coverage and data-quality checks |
| Economic | Are lifecycle costs and expected benefits acceptable? | Development, licenses, support, labor, training and financial assumptions |
| Operational | Will the workflow, training and responsibilities fit practice? | User walkthroughs, acceptance tests, support ownership |
| Schedule and organizational | Can the team deliver within constraints and obtain cooperation? | Dependencies, resourcing, rollout windows, sponsorship |
| Governance | Are access, privacy, audit, retention and accountability addressed? | Data ownership, permission checks and review records |

If development costs Rs 300,000 and the system produces Rs 180,000 annual gross benefit with Rs 60,000 annual operating cost, simple annual net benefit is Rs 120,000. Undiscounted payback is 2.5 years under constant cash flows. A projected three-year simple ROI is

$$
\frac{540{,}000-480{,}000}{480{,}000}=12.5\%.
$$

If labor benefits are only estimates, vary adoption and savings in sensitivity analysis. Payback omits the time value of money and post-payback value. Keep benefits from being counted twice.

| Approach | Use when | Main concern |
|---|---|---|
| Traditional SDLC | Requirements are stable or procurement and approvals need formal milestones | Discovery can be slow when users learn what they need through use |
| Iterative prototyping or incremental delivery | Data, models or user interaction need experimentation | Agree whether a prototype is disposable or will evolve into production |
| End-user development | A small, low-risk decision can be supported with local tools | Spreadsheet versions, controls, and dependence on individual authors |
| Package or outsourced implementation | Capability is standard or expertise is unavailable internally | Data portability, contract obligations, integration and ownership |
| Hybrid | Common capabilities fit a package and distinctive models require customization | Interface and responsibility between internally and externally managed parts |

- **Sponsor and decision owners.** A project sponsor provides authority and resources. Decision owners define objectives and acceptance criteria.
- **Users and analyst.** Users validate workflows. The analyst translates the decision problem into requirements.
- **Data and model specialists.** Data stewards check definitions and quality. Model specialists verify assumptions and results.
- **Development and operations.** Developers build the interface and integrations. Operations and security staff ensure support, access and recovery.

A project manager coordinates schedule, scope, risks and communication. Record milestones, change requests and ownership. Roll out to representative users and define how feedback is prioritized. Outsourcing delivery does not transfer accountability for the decision or its data.

## User interface design and evaluation

- A **user interface** is the set of mechanisms through which users enter information, inspect representations, execute operations and manage a session.
- A **dialogue** is the sequence of exchanges between user and system.

Command-line interfaces suit repeatable expert operations. Menus make available operations discoverable. Graphical interfaces expose comparisons and direct manipulation. Question-and-answer interfaces guide users through exception cases or structured choices. One system can combine them.

Sprague and Carlson’s **ROMC** approach analyzes user-facing capabilities independently of the technology used to implement them.

| ROMC element | Purpose | Transfer-planning example |
|---|---|---|
| Representations | Show data, alternatives and consequences | Table of orders and chart of expected cost by route |
| Operations | Let users act on the representations | Filter by region, change lead time and rerun the scenario |
| Memory aids | Preserve relevant context across steps or sessions | Save named scenarios, display units and record run history |
| Control aids | Help users direct or recover from interaction | Undo, reset, step controls, help and cancel pending runs |

Build the interface around the decision. Group information by task, use stable labels and consistent units, make selections and state visible, and give informative feedback. Use color sparingly with a secondary cue such as text or an icon. Avoid misleading chart scales. Let users inspect provenance, assumptions and uncertainty alongside recommendations.

Prevent invalid actions with constraints and provide clear, reversible recovery where possible. Shneiderman’s dialogue guidelines emphasize consistency, useful feedback, closure, error handling, reversal, user control, accessibility for different users and reduced memory load.

### Worked usability evaluation

Ask six planners to find the lowest-cost feasible route and identify the assumption that changes the choice. With the old interface, four finish unaided and median time is eight minutes. With the prototype, five finish and median time is six minutes. Completion rises from 66.7% to 83.3%, and median time falls 25%.

Observed failures include confusing monthly volume with daily volume and overlooking stale data. Add explicit units and freshness beside the inputs, then retest. Counterbalance test order and use comparable tasks to limit practice effects. A small pilot supports refinement and needs additional evidence for a general conclusion.

Measure task success, error recovery, time, accessibility, user satisfaction and clarity of recommendations. Evaluate **verification** (the interface and model implement the specification), **validation** (the system is appropriate for the actual decision), and **impact** (whether outcomes improve). A supplementary Technology Acceptance Model lens examines perceived usefulness and ease of use.

The DeLone–McLean framework distinguishes system, information and service quality, use or intention to use, satisfaction, and net benefits. Frequent use can coexist with poor outcomes, for example when policy mandates usage.

## Architecture, networking and security

**Architecture** describes major components and their relationships. **IT infrastructure** supplies the runtime, databases, hardware, networks and availability services. A DSS architecture can be expressed from an application perspective (interface, data, models, knowledge) or a deployment perspective (clients, services, storage, networks and tools). A two-tier client/server setup may have an application client that connects to a database server.

A three-tier web design separates presentation, decision logic and persistence, allowing access control and model validation to be centralized.

```mermaid
flowchart TD
    A["Browser or client"] --> B["Application tier and authorization"]
    B --> C["Model execution service"]
    B --> D["Decision data service"]
    C --> E["Versioned model repository"]
    D --> F["Operational and historical sources"]
```

Networking design considers latency, bandwidth, response time, interoperability and failures. **Vertical scaling** adds capacity to one machine. **Horizontal scaling** distributes workloads over more instances and may require coordination. For long-running simulations, submit a job, record its data snapshot and model version, and return a status link.

Caching, queues and disconnected work may help when useful, while stale inputs and duplicate jobs need handling. Aggregate sensitive records at their source when feasible rather than sending unnecessary detail over partner networks.

The lecture’s four-stage security process evaluates needs, implements remedies, monitors operation and maintains awareness. Protect confidentiality through permission boundaries, integrity through validated inputs and audited model changes, and availability through monitoring, backup and recovery. Use least privilege, secure transport, versioning and tested restore.

For example, a planner may submit scenarios, an analyst may edit assumptions in staging, and an approver may promote a tested model version. Store the identity, model version, data snapshot and reason for overrides so decisions can be reconstructed.

## Exam preparation

- **Short answer:** Define decision-oriented diagnosis, feasibility study, ROMC and vertical scaling. Use one short example for each.
- **Long answer:** Compare SDLC, prototyping and end-user development, then justify an approach for an enterprise credit or inventory DSS.
- **Design:** Draw a three-tier DSS. Explain data, models, dialogue, networking constraints, authorization, audit and fallback when a model is unavailable.
- **Problem:** A project costs Rs 240,000 upfront, saves Rs 150,000 annually and costs Rs 30,000 annually. Simple payback is 2 years. Identify a benefit or risk this calculation overlooks.
- **Applied:** Redesign a route-planning screen with ROMC and assess it using three observable measures.

[Daniel J. Power on ROMC](https://dssresources.com/faq/article.php?id=183) · [Davis on perceived usefulness and ease of use](https://doi.org/10.2307/249008) · [Unit 3](/decision-support/unit-3).
