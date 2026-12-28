# Unit 2: Designing, Developing and Evaluating DSS

**CSC483 · 10 hours** · [Syllabus](/decision-support/syllabus) · [Lecture slides](/resources/decision-support/Unit_2_Designing_Developing_and_Evaluating_DSS.pdf)

## Decision-oriented diagnosis

A **decision-oriented diagnosis** studies a specific decision and its current process before specifying software. The lecture's Stabell-based approach compares the **descriptive workflow**, how people currently decide, with the **normative workflow**, how the decision should be made.

1. **Gather evidence.** Observe real cases, interview decision makers and intermediaries, and sample reports, models and exceptions.
2. **Describe the current decision.** Identify what triggers it, how often it occurs, who owns and approves it, what information and alternatives are available, and what delays cost.
3. **Identify gaps.** Compare the workflows to locate missing information, late access, organizational bottlenecks or model limitations. For example, staff copying data between spreadsheets may reveal missing integration.
4. **Define requirements.** State an observable capability or constraint. For example, show current stock, demand forecasts and supplier lead time for each candidate reorder. A performance requirement could specify that representative monthly scenarios finish within five seconds.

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

### Worked feasibility calculation

Assume an upfront development cost of Rs. 300,000, annual gross benefits of Rs. 180,000 and annual operating costs of Rs. 60,000. **Payback** measures how long net benefits take to recover the initial cost.

$$
\text{Annual net benefit}=180{,}000-60{,}000=120{,}000
\qquad
\text{Simple payback}=\frac{300{,}000}{120{,}000}=2.5\ \text{years}
$$

**Simple return on investment (ROI)** divides the net gain over a stated period by the total cost over that period. Over three years, gross benefits are Rs. 540,000 and total costs are Rs. 480,000, including development and three years of operation.

$$
\text{Three-year ROI}=\frac{540{,}000-480{,}000}{480{,}000}=12.5\%
$$

These calculations assume constant annual flows and ignore the time value of money. Payback also omits benefits after the recovery point. Test how changes in adoption and labor savings affect the result, and count each benefit once.

### Compare development approaches

| Approach | Use when | Main concern |
|---|---|---|
| Traditional SDLC | Requirements are stable or procurement and approvals need formal milestones | Discovery can be slow when users learn what they need through use |
| Iterative prototyping or incremental delivery | Data, models or user interaction need experimentation | Agree whether a prototype is disposable or will evolve into production |
| End-user development | A small, low-risk decision can be supported with local tools | Spreadsheet versions, controls, and dependence on individual authors |
| Package or outsourced implementation | Capability is standard or expertise is unavailable internally | Data portability, contract obligations, integration and ownership |
| Hybrid | Common capabilities fit a package and distinctive models require customization | Interface and responsibility between internally and externally managed parts |

### Assign project responsibilities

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

Ask six planners to find the lowest-cost feasible route and identify which assumption changes the choice.

| Measure | Old interface | Prototype | Change |
|---|---:|---:|---|
| Completed unaided | 4 of 6 (66.7%) | 5 of 6 (83.3%) | One more planner |
| Median completion time | 8 minutes | 6 minutes | 25% decrease |

Planners confused daily and monthly volumes and missed stale data. Add units and freshness indicators beside the inputs, then retest. Vary which version participants use first and give them comparable tasks to limit practice effects. Use this small pilot to refine the design and collect more evidence before generalizing.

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

### Networking and capacity

Networking design considers latency, bandwidth, response time, interoperability and failures. **Vertical scaling** adds capacity to one machine. **Horizontal scaling** distributes workloads over more instances and may require coordination. For long-running simulations, submit a job, record its data snapshot and model version, and return a status link.

Caching, queues and disconnected work may help when useful, while stale inputs and duplicate jobs need handling. Aggregate sensitive records at their source when feasible rather than sending unnecessary detail over partner networks.

### Security and accountability

The lecture’s four-stage security process evaluates needs, implements remedies, monitors operation and maintains awareness. Protect confidentiality through permission boundaries, integrity through validated inputs and audited model changes, and availability through monitoring, backup and recovery. Use least privilege, secure transport, versioning and tested restore.

For example, a planner may submit scenarios, an analyst may edit assumptions in staging, and an approver may promote a tested model version. Store the identity, model version, data snapshot and reason for overrides so decisions can be reconstructed.

## Exam preparation

- **Short answer:** Define decision-oriented diagnosis, feasibility study, ROMC and vertical scaling. Use one short example for each.
- **Long answer:** Compare SDLC, prototyping and end-user development, then justify an approach for an enterprise credit or inventory DSS.
- **Design:** Draw a three-tier DSS. Explain data, models, dialogue, networking constraints, authorization, audit and fallback when a model is unavailable.
- **Problem:** A project costs Rs 240,000 upfront, saves Rs 150,000 annually and costs Rs 30,000 annually. Simple payback is 2 years. Identify a benefit or risk this calculation overlooks.
- **Applied:** Redesign a route-planning screen with ROMC and assess it using three observable measures.

[Daniel J. Power on ROMC](https://dssresources.com/faq/article.php?id=183) · [Davis on perceived usefulness and ease of use](https://doi.org/10.2307/249008) · [Unit 3](/decision-support/unit-3).

## Past-year and model-set questions

These paraphrased questions are grouped by topic. Labels identify the original question numbers. Select a question to reveal its answer.

Question sources include the [TU 2079 model paper](https://cdcsit.edu.np/wp-content/uploads/2022/07/B.Sc_.-CSIT-8th-Sem-Model-Questions.pdf#page=8) and [2080 paper transcribed by Hamro CSIT](https://hamrocsit.com/semester/eight/decision-support-system-and-expert-system/question-bank/) and the [2082 paper transcribed by CSIT Notes](https://csitnotes.com/eighth-semester/decision-support-system-and-expert-system/past-questions/2082).

### Decision-oriented diagnosis and project participants

**2079 Model Q2, Q6**

::: details How does decision-oriented diagnosis guide development, and who participates in a DSS project?

**Decision-oriented diagnosis** studies the decision and its current process before choosing technology. Establish who decides, what triggers the decision, what alternatives and constraints apply, which information is used, where decisions fail, and what outcome would count as an improvement.

1. Interview the decision owner and observe real cases.
2. Map inputs, activities and handoffs. Separate symptoms such as repeated stockouts from causes such as late stock data.
3. Collect sample cases, identify gaps and turn them into requirements and acceptance criteria.
4. Confirm the proposed scope with stakeholders and use a prototype to test whether the diagnosis was correct.

For a purchasing DSS, a store manager owns order decisions, a sponsor funds the project, buyers supply workflows and test cases, analysts translate needs into requirements, data stewards check source quality, developers implement the system, and operations staff maintain it. A pilot could compare current and proposed decision times and stockout rates under comparable demand.

:::

### DSS interface design and ROMC

**2080 Q6, Q12(a)**

::: details Which factors shape the DSS user interface? Explain the ROMC design approach.

Start with users, decision tasks and working conditions. Consider domain knowledge, accessibility, frequency of use and interruption. Choose clear labels, suitable visual encodings, consistent navigation, visible assumptions, meaningful error feedback and a way to undo or reset scenario inputs. Test representative users on realistic tasks and observe completion, mistakes and interpretation.

| ROMC element | Meaning | Inventory DSS example |
|---|---|---|
| Representations | Ways to display the decision context | Demand chart and stock table |
| Operations | Actions users apply to information and models | Compare scenarios or change lead time |
| Memory aids | Ways to retain context and previous work | Save a scenario with its assumptions |
| Control mechanisms | Ways to direct interaction | Choose a warehouse, undo changes or return to baseline |

:::

### Enterprise-wide DSS networking

**2080 Q2**

::: details Explain networking issues that arise when a DSS spans an enterprise.

Multiple sites share data and services across a network. **Bandwidth and latency** affect how quickly data and results travel. A large report can saturate a branch connection, so aggregate at the server and send the smaller result. **Capacity and availability** affect peak-time access, so plan for concurrent workloads, redundant links or failover where warranted.

**Interoperability** requires compatible interfaces and shared definitions across sites. Where local caches or replicas improve response times, define their refresh rules and show data age. **Security and administration** require authenticated access, role-based authorization, encryption in transit where appropriate, and monitoring of connections, failures and service performance. For example, a branch manager should see their authorized region and be told if its sales data is a day old.

:::

### Cost-effectiveness analysis

**2079 Model Q12(a)**

::: details Explain cost-effectiveness analysis and illustrate it with a DSS example.

**Cost-effectiveness analysis** compares alternatives using a common nonmonetary outcome. Compare costs and outcomes over the same period with the same measurement rules. Suppose a dashboard costs Rs. 40,000 per year and saves 200 analyst-hours. A scenario tool costs Rs. 60,000 and saves 350 hours.

$$
\text{Dashboard}=\frac{40{,}000}{200}=200,\qquad
\text{Scenario tool}=\frac{60{,}000}{350}\approx171.43
$$

The scenario tool has the lower average cost per hour saved. Moving from the dashboard to the scenario tool costs an additional Rs. 20,000 for 150 additional hours saved, or about Rs. 133.33 per extra hour. The choice depends on the budget and whether the added hours justify the additional cost.

:::

### DSS architecture and a usable dialog

**2082 Q2**

::: details Explain how DSS subsystems work together and give guidelines for the user dialog.

**Data management** supplies governed records and metadata. **Model management** stores and runs analytical models. **Knowledge management**, when present, supplies rules or advice. **Dialog management** handles the exchange between users and the other components. In a budgeting DSS, a user selects a period and changes a sales assumption. The system retrieves the baseline, runs a forecast and displays the financial result beside the original scenario.

Use familiar labels, indicate units and required fields, give timely feedback, and keep navigation consistent. Validate inputs before running expensive analyses, preserve previous input on errors, and explain how to correct them. Provide examples, defaults or undo where helpful. Test whether users can compare and interpret scenarios using the interface guidelines above.

:::

### Improving DSS security

**2082 Q7**

::: details Describe a process for improving a DSS's security.

Inventory sources, models, outputs, users and external connections. Assess who should see or change each asset and what would happen if it were exposed, altered or unavailable. Prioritize risks and apply controls such as role-based permissions, protected transport, approved model versions, audited changes and tested backups. Verify access with representative roles, monitor decisions and system events, and periodically review access and restore readiness.

For a branch dashboard, enforce regional restrictions at the data or service layer so exports follow the same rules as the on-screen report. Test with accounts from two regions and inspect the corresponding audit records.

:::
