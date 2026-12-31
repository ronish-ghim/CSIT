# Unit 2: Designing, Developing and Evaluating DSS

**CSC483 · 10 hours** · [Syllabus](/decision-support/syllabus) · [Lecture slides](/resources/decision-support/Unit_2_Designing_Developing_and_Evaluating_DSS.pdf)

## Quick revision

- **Diagnosis** asks how people decide now and where they get stuck.
- **Feasibility** asks whether the solution can work and is worth building.
- **ROMC** means **Representations, Operations, Memory aids, Control aids**. Think **see it, change it, save it, control it**.
- **Evaluation** asks whether the system works, fits the task, and improves results.

## Decision-oriented diagnosis

A **decision-oriented diagnosis** starts by studying the decision people need to make. In Stabell's approach, compare the **descriptive workflow** (how people decide today) with the **normative workflow** (how they should decide). The gap tells you what the DSS should help with.

1. **Gather evidence.** Observe real cases, interview decision makers and intermediaries, and sample reports, models and exceptions.
2. **Describe the current decision.** Identify what triggers it, how often it occurs, who owns and approves it, what information and alternatives are available, and what delays cost.
3. **Identify gaps.** Compare the workflows to locate missing information, late access, organizational bottlenecks or model limitations. For example, staff copying data between spreadsheets may reveal missing integration.
4. **Define requirements.** State an observable capability or constraint. For example, show current stock, demand forecasts and supplier lead time for each candidate reorder. A performance requirement could specify that representative monthly scenarios finish within five seconds.

### Worked diagnosis

A distributor moves stock between four warehouses. Staff take two days to combine spreadsheets, and their comparisons leave out demand at the receiving warehouse. Watch a few transfers and ask the planner, dispatcher, inventory owner and finance approver where the delays and disagreements start.

Build a small prototype that compares two routes using the same stock figures and warns when those figures are out of date. Check whether planners can compare routes faster and see where the figures came from. A named manager still approves each transfer. Test both routine transfers and exceptions.

## Feasibility, sourcing and development approach

A **feasibility study** asks whether a DSS can be built and is worth the cost. Compare options such as keeping the current process, building a tool or buying one. A report summarizes the problem, current performance, options, costs, benefits, risks, schedule and recommended choice.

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

Read the two results separately. **2.5 years** tells you when the investment pays for itself. **12.5%** tells you how much the project earns above its total cost over three years. This example assumes the same net benefit each year and treats future rupees as having the same value as today's rupees.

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

Sprague and Carlson's **ROMC** helps you plan what a user needs to see and do. Imagine a planner comparing two delivery routes. The planner needs a way to see the routes, change inputs, save a comparison and undo a mistake.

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

Check whether users finish the task, how long they take, how they recover from errors, and whether they understand the result. **Verification** asks whether it works as specified. **Validation** asks whether it fits the real decision. **Impact** asks whether results improve. The **Technology Acceptance Model** highlights two reasons people adopt a tool: they find it useful and easy to use.

The DeLone–McLean framework distinguishes system, information and service quality, use or intention to use, satisfaction, and net benefits. Frequent use can coexist with poor outcomes, for example when policy mandates usage.

## Architecture, networking and security

**Architecture** shows how the parts fit together. **Infrastructure** is what those parts run on, such as servers, databases and networks. A two-tier design might connect a desktop application straight to a database. A three-tier design gives the screen, decision logic and data storage their own layers.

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

**Decision-oriented diagnosis** is the study of a specific managerial decision as a basis for DSS development. It compares the **descriptive workflow**, how the decision is currently made, with the **normative workflow**, how it should be made to meet the organization's objectives.

1. **Define the decision.** Identify its owner, trigger, frequency, objectives, authority, constraints and alternatives.
2. **Observe the current workflow.** Interview participants, follow real cases and examine the data, reports, models, exceptions and handoffs they use.
3. **Specify the desired workflow and find gaps.** Determine which data and checks should be available at each stage. Locate missing evidence, delayed approvals or weak models.
4. **Turn gaps into requirements.** If warehouse transfers take two days because inventory snapshots are combined manually, require the DSS to retrieve timestamped data, flag stale balances and compare feasible routes.
5. **Validate the diagnosis.** Test a prototype on ordinary and exceptional cases. Measure comparison time, traceability of evidence and whether decisions satisfy the receiving warehouse's needs.

**Project participants.** The sponsor provides resources and resolves organizational obstacles. The decision owner sets objectives and accepts the result. Users describe the workflow and test representative cases. The analyst converts decision needs into requirements. Data stewards and model specialists validate inputs and methods. Developers implement the system, operations staff maintain it, and the project manager coordinates scope, schedule and risks. For example, the inventory owner verifies stock definitions while the warehouse planner checks whether the resulting recommendations are usable.

:::

### DSS interface design and ROMC

**2080 Q6, Q12(a)**

::: details Which factors shape the DSS user interface? Explain the ROMC design approach.

A DSS user interface should help users recognize the decision, compare options and understand the evidence behind a result. Design depends on user experience, task complexity, frequency of use, accessibility, response time and whether the work is interrupted or shared.

**Design guidelines.** Group information around the decision task. Keep labels, units and navigation consistent. Make the current scenario and its assumptions visible. Validate inputs, explain errors in terms users understand, and support undo or recovery. Use labels or symbols alongside color to communicate important states. Evaluate the interface on realistic tasks using completion rates, errors and time.

**ROMC** specifies four user-facing capabilities. In a warehouse transfer DSS, they are applied as follows.

| Element | Meaning | Example |
|---|---|---|
| **Representations** | Display the problem, alternatives and outcomes. | Show warehouse balances and a cost comparison by route. |
| **Operations** | Let users query data or manipulate models. | Change lead time and rerun the comparison. |
| **Memory aids** | Preserve assumptions and relevant work. | Save scenarios with their inputs and date. |
| **Control mechanisms** | Let users direct the dialogue and recover from errors. | Select a baseline, cancel a run or undo a change. |

A planner can view a chart, rerun a scenario, save it and return to the baseline. Each action illustrates a different ROMC element.

:::

### Enterprise-wide DSS networking

**2080 Q2**

::: details Explain networking issues that arise when a DSS spans an enterprise.

An **enterprise-wide DSS** connects users, decision services and data sources across teams and locations. Network design affects the usefulness and reliability of its results.

| Issue | Effect | Design response |
|---|---|---|
| Bandwidth and latency | Large reports consume capacity, and repeated requests slow interactive analysis. | Aggregate near the data and send compact results. |
| Peak load and scalability | Concurrent dashboards and simulations compete for resources. | Size for peak demand and queue long jobs. |
| Availability and recovery | Link or service failure can interrupt analysis or repeat a request. | Provide appropriate redundancy, recovery and job status tracking. |
| Interoperability | Sites may use different interfaces, identifiers and data formats. | Use documented interfaces and common definitions for fields and units. |
| Data freshness | Caches and replicas can serve earlier snapshots. | Set refresh policies and show data timestamps to users. |
| Security and monitoring | Wider access increases the importance of authorization and auditing. | Verify identities, enforce site or role permissions and monitor service failures. |

For example, branch managers can receive regional totals from a central analytics service. Access controls limit each manager to the authorized region, and the result shows the snapshot date so an old feed does not silently influence a current decision.

:::

### Cost-effectiveness analysis

**2079 Model Q12(a)**

::: details Explain cost-effectiveness analysis and illustrate it with a DSS example.

**Cost-effectiveness analysis** compares the cost of alternatives against a common, nonmonetary outcome. Evaluate them over the same period and use consistent measurement rules. A DSS that saves analyst time can be assessed in rupees per analyst-hour saved.

| Alternative | Annual cost | Analyst-hours saved per year |
|---|---:|---:|
| Dashboard | Rs. 40,000 | 200 |
| Scenario tool | Rs. 60,000 | 350 |

$$
\text{Dashboard}=\frac{40{,}000}{200}=200
\qquad
\text{Scenario tool}=\frac{60{,}000}{350}\approx171.43
$$

The scenario tool has the lower average cost per hour saved. To choose between the alternatives, also calculate the incremental cost per additional hour.

$$
\frac{60{,}000-40{,}000}{350-200}
=\frac{20{,}000}{150}
\approx133.33\ \text{rupees per extra hour}
$$

The extra 150 hours cost Rs. 20,000. Choose the scenario tool if the budget can fund it and those additional savings justify the extra expenditure. Include relevant training and maintenance costs when making the comparison.

:::

### DSS architecture and a usable dialog

**2082 Q2**

::: details Explain how DSS subsystems work together and give guidelines for the user dialog.

A **DSS architecture** specifies how data, decision logic and user interaction are organized. In a typical web deployment, a presentation tier handles dialogue, an application tier coordinates the decision logic, and a data tier supplies persistent records.

| Subsystem | Function |
|---|---|
| Dialogue management | Receives inputs and presents results, assumptions and explanations. |
| Data management | Supplies operational, historical or external data with controlled access. |
| Model management | Stores and runs analytical models and tracks their assumptions or versions. |
| Knowledge management, where needed | Supplies rules, cases or advisory guidance. |

**Interaction example.** A budget officer selects a period and changes expected sales. The application checks the inputs and authorization, retrieves the baseline data, runs the forecast model and shows the result beside the baseline. If a policy rule applies, the system can flag its effect.

**Dialogue and UI guidelines.**

- **Consistency and recognition.** Use familiar terms, predictable navigation, visible units and clear defaults.
- **Feedback and closure.** Show whether a run is pending, complete or failed, and label the resulting scenario.
- **Error prevention and recovery.** Validate inputs early, preserve entered values, explain the correction and allow undo where possible.
- **User control and accessibility.** Let users compare or reset scenarios, reduce memory load and provide cues that do not depend on color alone.

Evaluate the design by asking intended users to complete and interpret a comparison under realistic conditions.

:::

### Improving DSS security

**2082 Q7**

::: details Describe a process for improving a DSS's security.

DSS security protects **confidentiality** of data, **integrity** of inputs and models, and **availability** of decision services. It is an ongoing process.

1. **Evaluate needs and risks.** Inventory data, models, outputs, people and external connections. Identify which assets are sensitive and who may read or change them.
2. **Implement remedies.** Apply role-based access and least privilege, protect data in transit where appropriate, validate inputs and use reviewed versions for production models. Establish backup and recovery procedures.
3. **Monitor and test.** Review access logs, model changes and service failures. Test permissions, including exports, and verify restorations.
4. **Maintain awareness.** Train users, review access when roles change and update controls when sources, models or threats change.

For a regional sales DSS, restrict each branch manager's region at the data or application layer. Test access with accounts from different regions, including downloads, and confirm that changes to permissions and models are logged.

:::
