# Unit 1: Business Decision Making

**CSC483 · 10 hours** · [Syllabus](/decision-support/syllabus) · [Lecture slides](/resources/decision-support/Unit_1_Business_Decision_Making.pdf)

## Supporting business decisions

- A **decision** is a commitment to a course of action among alternatives.
- **Decision making** includes identifying a problem or opportunity, establishing objectives, designing alternatives, judging consequences, selecting a course, and monitoring results.
- A **Decision Support System (DSS)** is an interactive computer-based system that helps people formulate problems, analyze evidence, compare alternatives or apply expert knowledge.

Managers set objectives, judge assumptions and are accountable for actions. Particular routine actions may be automated within rules set by the organization.

A **model** is a purposeful representation of a decision situation. A budget worksheet can show how earnings respond to cost changes by representing revenue as:

$$
\text{price}\times\text{demand}
$$

- A **scenario** is a coherent set of assumptions, for example lower demand and longer supplier lead time.
- **What-if analysis** evaluates a specified change.

**Sensitivity analysis** varies inputs across a range to see which assumptions drive results. **Goal seeking** works backward from a required result to an input value. Decision support can improve visibility and calculation while still reflecting biased data, omitted alternatives or incorrect assumptions.

### Historical development

Early model-based DSS in the late 1960s and 1970s emphasized interactive analysis for managerial problems. Spreadsheets and financial planning tools made models accessible to managers in the 1980s. Group systems added electronic meeting support. Later executive information systems, data warehouses and business intelligence supported broader use of organizational data. Web delivery enabled wider access and interorganizational decision support.

Knowledge-based, spatial and analytics systems developed alongside these approaches. The stages overlap and a current system may combine several generations of ideas.

### Transaction processing and decision support

| System | Primary purpose | Example |
|---|---|---|
| **TPS** | Record operational transactions with consistency and reliability | Record an individual sale, payment or shipment |
| **MIS** | Produce regular management information and exception reports | Weekly sales and inventory report |
| **EIS/ESS** | Present executive-level indicators, trends and drill-downs | Regional performance briefing |
| **DSS** | Support interactive analysis, group deliberation or recommendations for a particular decision | Compare inventory plans under alternative forecasts |
| **ERP** | Integrate data and processes such as finance, inventory and purchasing | Post a goods receipt and update accounts and stock |

A TPS answers what happened and maintains operational state. A DSS can combine that state with history, external observations, models and judgment to answer what might happen or what to do. ERP platforms commonly contain transactional modules and can also include embedded analytics and planning. The function of a component determines how to classify it.

### Categories of applications and products

| Dominant capability | Typical application or product | Example decision |
|---|---|---|
| Data-driven | Warehouse, OLAP, executive dashboard or spatial analysis | Which stores face a high stockout rate? |
| Model-driven | Spreadsheet model, optimization solver or simulation tool | Which distribution plan satisfies capacity at lowest cost? |
| Communication-driven | Groupware, electronic meeting and voting system | How should a geographically dispersed committee rank proposals? |
| Document-driven | Search, indexing and retrieval over a document collection | Which purchasing policies apply to a proposed contract? |
| Knowledge-driven | Advisory engine with expert rules or cases | Which maintenance procedure applies to these observations? |

**Web-based** describes a delivery mode that can support any of the five dominant capabilities. A spreadsheet DSS may serve an individual. A custom application may support a department or company.

A general DSS generator such as a spreadsheet package or groupware toolkit supplies components for building applications; a **specific DSS** is the completed interactive application for a defined decision or set of decisions.

### DSS framework and building process

**Data management** acquires, validates, stores and retrieves decision data. **Model management** stores models, assumptions, versions and execution services. **Knowledge management** can add rules, cases, heuristics or guidance.

**Dialogue management** provides the interaction between users and those facilities. Multiple functions can live in one tool or be separate services. Infrastructure supplies computing, networks, storage, integration and security. Sponsor support, perceived usefulness, work fit, user experience and training shape use.

Use changes the decision process, which may improve or worsen outcomes depending on how the system is designed and applied.

```mermaid
flowchart TD
    A["Decision maker"] <--> B["Dialogue and interaction"]
    B <--> C["Data and metadata"]
    B <--> D["Models and assumptions"]
    B <--> E["Domain rules and guidance"]
    B --> F["Decision and feedback"]
```

To build a DSS, identify the decision owner and the recurring question. Determine essential inputs, constraints and alternatives. Design comparative or advisory output, select a prototype platform, test it on historical or representative cases, and revise with users. Choose between custom delivery, configuring a package, or blending both by comparing decision fit, interoperability, skills, time and lifecycle cost.

A DSS may rely on human inputs such as risk tolerance and context unavailable in transaction data.

## Gaining competitive advantage

A **strategic information system** affects business strategy, capabilities or relationships. DSS may reduce cost by improving inventory allocation, differentiate service through earlier problem resolution, focus resources on a chosen segment, or integrate suppliers and customers into planning.

The lecture’s heuristic asks whether a DSS is used, contributes a distinctive organizational capability and can sustain the advantage over meaningful time. Its references to proprietary resources and a multi-year horizon are criteria for discussion. Competitors can copy software while still finding process knowledge, trustworthy proprietary data, supplier relationships or continual improvement hard to reproduce.

The **Strategic Impact Grid** compares the operational impact of existing systems with the strategic impact expected from new systems.

| Dependence on existing systems | Low future impact | High future impact |
|---|---|---|
| High | **Factory:** keep essential operations reliable, such as a legacy settlement platform | **Strategic:** reliability and ongoing innovation both matter, such as an online marketplace investing in personalized offers |
| Low | **Support:** use IT for routine assistance with limited strategic dependence | **Turnaround:** invest in IT to change capabilities, such as a local wholesaler building digital ordering |

Technology trends include network access, web services, mobile data capture, low-cost storage, visualization, simulation and parallel analytics. Translate each trend into an opportunity and a risk. Faster supplier data can improve replenishment, but stale feeds can create mistaken confidence.

Lecture examples include Frito-Lay’s field data collection, L.L.Bean’s telemarketing allocation, Lockheed-Georgia’s executive reporting, and Walmart’s supplier access to sales data through Retail Link. In an exam, explain the mechanism of advantage as well as naming a case.

**Information systems planning** connects an opportunity to business objectives, capabilities and governance. Establish a baseline, identify stakeholders, prioritize projects by likely impact and feasibility, and design a pilot before broad rollout. Track benefits such as shorter decision time, fewer stockouts, or better allocation.

Assess risks from inaccurate inputs, security, overreliance, shifting incentives, privacy and the cost of sustaining the system. Resistance may reflect insufficient training, fear of status loss, lack of fit, or legitimate doubt about data or model quality. Provide explanations, support overrides, involve decision makers, and measure use and outcomes.

## Business decision process

Managerial decisions range from **strategic planning** and capital allocation, through **management control** of resources, to **operational control** and daily performance. A **structured decision** follows a defined procedure. A **semi-structured decision** has computable parts and judgment-dependent parts. An **unstructured decision** has no complete predefined procedure. Level and structure are independent. An operational decision can become unstructured during a disruption.

Users may interact directly, request analysis from a specialist, or consume reports. Design access around their tasks.

| Phase | Activity | DSS contribution |
|---|---|---|
| **Intelligence** | Identify and diagnose a decision situation | Surface exceptions and gather evidence |
| **Design** | Construct feasible alternatives and a model | Run scenarios, estimate outcomes, check constraints |
| **Choice** | Compare alternatives and commit to an action | Rank options, explain trade-offs and sensitivity |
| **Implementation and review** | Execute, monitor and revise | Track actions and compare outcomes with objectives |

Simon’s framework is commonly taught through intelligence, design and choice, with implementation and monitoring included in applied treatments. Phases can recur. New information during choice can send the analyst back to redesign.

- **Bounded rationality** describes decision making under constraints on information, attention and time.
- **Satisficing** means selecting an alternative that meets an agreed threshold when exhaustive optimization is impractical.

Under **certainty** each alternative has known outcomes, under **risk** meaningful probabilities are available, and under **uncertainty** probabilities are unavailable or unreliable. Organizational goals, incentives and resources form the internal context. Suppliers, policy, competitors and demand form the external context.

### Worked example: a retailer redesigns replenishment

Two investments have the following monthly net payoffs in thousands of rupees. A small buffer stock yields 60 in normal demand and 45 in a surge. An expanded stock position yields 35 in normal demand and 120 in a surge. Estimate the surge probability at 0.30.

| Plan | Calculation | Expected payoff |
|---|---|---:|
| Small buffer | 0.70 × 60 + 0.30 × 45 | 55.5 |
| Expanded stock | 0.70 × 35 + 0.30 × 120 | 60.5 |

Let $p$ be the surge probability. The expected payoffs are:

$$
\begin{aligned}
\text{Small buffer} &= 60-15p \\
\text{Expanded stock} &= 35+85p
\end{aligned}
$$

The alternatives tie at $p=0.25$. Above that value the expanded plan has the greater expected payoff. A risk-averse manager can still prefer a smaller maximum downside. An operational stock ceiling can exclude one plan regardless of expected value.

The DSS should surface the threshold and constraints rather than just return a rank.

- - **Intelligence.** Confirm that repeated shortages are real and relevant.
- **Design.** Combine sales, lead time and inventory records and generate feasible options.
- **Choice.** Review expected payoffs and sensitivity with the manager.
- **Implementation.** Pilot the policy, review weekly exceptions, and compare service rate and holding cost with the baseline.

A good decision uses a sound process with evidence available at the time. A favorable outcome can occur by chance and a sound choice can have an unfavorable outcome.

**Decision-process redesign** changes how information, authority and review flow. The lecture’s IBM Credit example illustrates examining handoffs before automating them. A DSS for low-risk cases can replace repeated manual transfers with a shared case record and a single accountable owner, while routing exceptions to specialists. Compare elapsed time, rework and error rates before and after the change.

## Exam preparation

- **Short answer:** Define DSS, TPS, what-if analysis, goal seeking and bounded rationality. Give an example of each.
- **Long answer:** Draw a DSS framework, compare five categories, and explain how a web interface can deliver several of them.
- **Applied:** Classify a firm with critical current systems and low expected strategic impact from planned projects. Explain the Factory classification and one investment priority.
- **Problem:** Recalculate the stock decision at p = 0.20. The small buffer yields 57 and expanded stock 52. State why the answer changes.
- **Design:** Apply Simon’s phases to deciding whether to add a delivery zone. Identify constraints, feedback indicators, and possible resistance.

[Unit 2](/decision-support/unit-2) · [Exam review](/decision-support/faq/exam-questions).

## Past-year and model-set questions

These paraphrased questions are grouped by topic. Labels identify the original question numbers.

Sources: [TU 2079 model paper](https://cdcsit.edu.np/wp-content/uploads/2022/07/B.Sc_.-CSIT-8th-Sem-Model-Questions.pdf#page=8) and [2080 paper transcribed by Hamro CSIT](https://hamrocsit.com/semester/eight/decision-support-system-and-expert-system/question-bank/) and [2082 paper transcribed by CSIT Notes](https://csitnotes.com/eighth-semester/decision-support-system-and-expert-system/past-questions/2082).

### DSS framework, purpose and decision structure

**2079 Model Q1 · 2080 Q4–Q5**

**Question.** Explain the DSS framework, its main characteristics and how it supports decisions of varying structure.

A **decision support system (DSS)** is an interactive information system that helps a person or group make a decision using relevant data, models, documents, knowledge or collaboration tools. A DSS is particularly useful when some steps can be analyzed systematically but the decision also requires judgment.

| Decision structure | Meaning | Example |
|---|---|---|
| Structured | A known procedure specifies how to decide. | Reorder stock when the inventory position falls below a defined threshold. |
| Semistructured | Some steps are rule-based and others require judgment. | Use a demand forecast to estimate reorder size, then adjust for a local event. |
| Unstructured | There is no established procedure for making the whole decision. | Decide whether to enter a new market. |

In the **Gorry–Scott Morton framework**, decision structure is one dimension and management activity is the other. Operational control deals with day-to-day execution, management control with monitoring and resource use, and strategic planning with long-term direction. Each level can involve decisions of varying structure. For example, scheduling extra shifts during an event can be a semistructured operational decision.

A DSS typically combines a **data subsystem**, a **model subsystem**, a **user interface** and, where applicable, a **knowledge subsystem**. The interface gives users access to evidence and assumptions, lets them run what-if analyses and supports comparison of alternatives. For a staffing decision, a manager spots a shortage during **intelligence**, builds schedules during **design**, selects an alternative during **choice** and monitors waiting times after **implementation**.

### DSS versus transaction processing

**2079 Model Q4 · 2082 Q6**

**Question.** Distinguish a DSS from a transaction processing system (TPS).

| Dimension | TPS | DSS |
|---|---|---|
| Purpose | Record and process routine transactions reliably | Analyze alternatives and support judgment |
| Workload | Frequent inserts and updates with standardized operations | Queries, aggregations and scenario runs |
| Data | Detailed, current records such as individual sales | Historical, integrated or summarized data plus external inputs where useful |
| Example | Record a sale and decrement stock | Use sales history to compare order quantities under different demand assumptions |

A TPS can supply the source data for a DSS. A manager can use those records to test an ordering policy, then use the TPS to record approved purchases.

### Strategic impact grid and executive DSS

**2079 Model Q5, Q12(b)**

**Question.** Explain the strategic impact grid and describe executive DSS.

The **strategic impact grid** classifies information systems by how strongly the organization depends on them today and how much it expects them to contribute in the future.

| Mode | Present impact | Future impact | Example |
|---|---|---|---|
| Support | Low | Low | An optional internal meeting-room report |
| Factory | High | Low | Established order processing that must stay available |
| Turnaround | Low | High | An early planning system expected to enable a new distribution model |
| Strategic | High | High | A retail platform central to current orders and future growth |

An **executive DSS** gives senior managers quick access to indicators, trends, exceptions and external information to support strategic decisions. For example, an executive sees that delivery performance fell from 95% to 88%, drills down by region and uses the results to decide where to investigate.

### Good decisions and the decision-making process

**2082 Q1**

**Question.** What makes a decision good, and how do the decision-making stages help produce one?

A good decision has a clear objective, considers feasible alternatives, draws on relevant evidence and makes uncertainty and trade-offs explicit. It is timely, implementable and reviewable. Decision quality depends on the evidence and reasoning available at the time. Outcomes also depend on events the decision maker cannot control.

For example, a store manager aims to cut stockouts without exceeding shelf capacity.

1. **Intelligence.** Check sales and replenishment records to locate stockouts and identify demand peaks.
2. **Design.** Compare larger orders with more frequent deliveries. Estimate shortage risk, space use and cost.
3. **Choice.** Select the feasible option that best meets the objective and record the assumptions behind it.
4. **Implementation and review.** Pilot the policy, monitor fill rate and storage usage, and revisit it if conditions change.
