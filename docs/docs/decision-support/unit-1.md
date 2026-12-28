# Unit 1: Business Decision Making

**CSC483 · 10 hours** · [Syllabus](/decision-support/syllabus) · [Lecture slides](/resources/decision-support/Unit_1_Business_Decision_Making.pdf)

## Supporting business decisions

### Decisions, decision making and decision support

A **decision** is a commitment to a course of action chosen from alternatives. **Decision making** involves identifying a problem or opportunity, setting objectives, developing alternatives, evaluating consequences, choosing an action and monitoring the results.

A **decision support system (DSS)** is an interactive computer-based system that helps people frame a problem, analyze evidence, compare alternatives or apply expert knowledge. Managers set objectives, judge assumptions and remain accountable for their choices. Organizations can automate routine actions under approved rules.

### Working with models and scenarios

A **model** is a simplified representation of a decision situation. For example, a budget model estimates revenue from the selling price per unit and the number of units expected to sell.

$$
\text{Revenue}=\text{Price per unit}\times\text{Expected units sold}
$$

A **scenario** is a coherent set of assumptions. A retailer might examine lower demand and longer supplier lead times together. Once a baseline is defined, the same model can answer different questions.

| Analysis | Question it answers | Worked example |
|---|---|---|
| **What-if analysis** | What result follows from a specified change? | At Rs. 500 per unit, selling 800 units produces Rs. 400,000 in revenue. |
| **Sensitivity analysis** | How does the result respond as an input varies? | At Rs. 500 per unit, demand from 800 to 1,000 units produces revenue from Rs. 400,000 to Rs. 500,000. |
| **Goal seeking** | What input is needed to reach a target? | A revenue target of Rs. 450,000 at Rs. 500 per unit requires 900 sales. |

A DSS makes assumptions and calculations easier to inspect. Biased data, missing alternatives or unrealistic assumptions can still lead to poor advice.

### Historical development

- **Late 1960s and 1970s.** Early model-based DSS gave managers interactive tools for analyzing decisions.
- **1980s.** Spreadsheets and financial planning tools made models more accessible. Group systems added electronic meeting support.
- **Later developments.** Executive information systems, data warehouses and business intelligence widened access to organizational data. Web delivery extended decision support across locations and organizations.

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

### DSS components and how they work together

| Component | Responsibility | Replenishment example |
|---|---|---|
| **Data management** | Acquire, validate, store and retrieve data and its definitions. | Retrieve sales, stock and delivery records. |
| **Model management** | Store and run models and track their versions and assumptions. | Estimate stockout risk under alternative order quantities. |
| **Knowledge management**, where needed | Supply rules, cases or guidance. | Flag an order below the supplier's minimum. |
| **Dialogue management** | Let users enter inputs and inspect assumptions and results. | Change lead time and compare the result with the baseline. |

These components can run in one application or as separate services. Infrastructure provides computing, networking, storage, integration and security. Sponsor support, training and fit with users' work affect adoption. Track the quality and outcomes of decisions to evaluate the system's effect.

```mermaid
flowchart TD
    A["Decision maker"] <--> B["Dialogue and interaction"]
    B <--> C["Data and metadata"]
    B <--> D["Models and assumptions"]
    B <--> E["Domain rules and guidance"]
    B --> F["Decision and feedback"]
```

### Building a DSS

1. **Define the decision.** Identify the owner, recurring question and objective.
2. **Specify requirements.** Document inputs, constraints and alternatives. Gather context such as the manager's tolerance for risk.
3. **Prototype the interaction.** Show how users will compare options or inspect advice. Evaluate custom development, package configuration or a combination using decision fit, interoperability, skills, time and lifecycle cost.
4. **Test and revise.** Use historical or representative cases to check calculations and how users interpret the results.

## Gaining competitive advantage

A **strategic information system** affects business strategy, capabilities or relationships. DSS may reduce cost by improving inventory allocation, differentiate service through earlier problem resolution, focus resources on a chosen segment, or integrate suppliers and customers into planning.

The lecture’s heuristic asks whether a DSS is used, contributes a distinctive organizational capability and can sustain the advantage over meaningful time. Its references to proprietary resources and a multi-year horizon are criteria for discussion. Competitors can copy software while still finding process knowledge, trustworthy proprietary data, supplier relationships or continual improvement hard to reproduce.

### Strategic Impact Grid

The **Strategic Impact Grid** compares the operational impact of existing systems with the strategic impact expected from new systems.

| Dependence on existing systems | Low future impact | High future impact |
|---|---|---|
| High | **Factory:** keep essential operations reliable, such as a legacy settlement platform | **Strategic:** reliability and ongoing innovation both matter, such as an online marketplace investing in personalized offers |
| Low | **Support:** use IT for routine assistance with limited strategic dependence | **Turnaround:** invest in IT to change capabilities, such as a local wholesaler building digital ordering |

### Technology trends and strategic examples

Network access, web services and mobile data capture can shorten the time between events and decisions. Low-cost storage supports historical comparisons. Visualization, simulation and parallel analytics help users explore data and scenarios. Faster supplier data can improve replenishment, while a stale feed can lead users to act on outdated inventory figures.

| Lecture example | Mechanism of advantage |
|---|---|
| **Frito-Lay** | Field data collection makes store-level conditions visible sooner. |
| **L.L.Bean** | Telemarketing allocation uses expected demand to match staffing to call volumes. |
| **Lockheed-Georgia** | Executive reporting brings performance information together for management review. |
| **Walmart Retail Link** | Supplier access to sales data helps coordinate replenishment. |

### Information systems planning, benefits and adoption

**Information systems planning** connects an opportunity to business objectives, capabilities and governance. Establish a baseline, identify stakeholders, prioritize projects by likely impact and feasibility, and design a pilot before broad rollout. Track benefits such as shorter decision time, fewer stockouts, or better allocation.

A useful DSS can shorten analysis, make assumptions visible and improve coordination. Its value depends on the quality of its inputs, models and use.

- **Data and model risks.** Inaccurate inputs, outdated assumptions and overreliance can undermine decisions. Show data age and assumptions, and support overrides.
- **Organizational risks.** Security, privacy, changing incentives and ongoing costs affect whether the system remains viable.
- **Resistance to use.** Users may need training, fear losing authority or have valid concerns about fit and model quality. Involve them in testing, explain results and measure both adoption and outcomes.

## Business decision process

### Managerial levels and decision structure

**Strategic planning** sets long-term direction, **management control** monitors performance and allocates resources, and **operational control** concerns daily execution. The **Gorry–Scott Morton framework** considers managerial level and decision structure as independent dimensions.

| Decision structure | Meaning | Example |
|---|---|---|
| **Structured** | A defined procedure specifies how to decide. | Reorder whenever stock drops below an approved threshold. |
| **Semi-structured** | Some steps are computable and others require judgment. | Use a forecast to calculate staffing, then adjust for an event. |
| **Unstructured** | No complete procedure determines the decision. | Decide how to respond to an unfamiliar supply disruption. |

A disruption can make an operational decision unstructured. Users can interact directly, ask an analyst to run the model or receive reports. Design access around what each user needs to do.

### Simon's decision-making phases

| Phase | Activity | DSS contribution |
|---|---|---|
| **Intelligence** | Identify and diagnose a decision situation | Surface exceptions and gather evidence |
| **Design** | Construct feasible alternatives and a model | Run scenarios, estimate outcomes, check constraints |
| **Choice** | Compare alternatives and commit to an action | Rank options, explain trade-offs and sensitivity |
| **Implementation and review** | Execute, monitor and revise | Track actions and compare outcomes with objectives |

Simon’s framework is commonly taught through intelligence, design and choice, with implementation and monitoring included in applied treatments. Phases can recur. New information during choice can send the analyst back to redesign.

### Decision context and limits on judgment

- **Bounded rationality** describes decision making under constraints on information, attention and time.
- **Satisficing** means selecting an alternative that meets an agreed threshold when exhaustive optimization is impractical.

| Decision context | What is known |
|---|---|
| **Certainty** | The outcome of each alternative is known. |
| **Risk** | Meaningful probabilities can be assigned to possible outcomes. |
| **Uncertainty** | Those probabilities are unavailable or unreliable. |

Consider internal goals, incentives and resources alongside suppliers, policy, competitors and demand.

### Worked example: a retailer redesigns replenishment

A retailer is choosing between a small inventory buffer and expanded stock. The table gives monthly net payoffs in **thousands of rupees**. If the probability of a demand surge is $0.30$, normal demand has probability $0.70$.

| Plan | Normal demand | Surge | Expected payoff at $p=0.30$ |
|---|---:|---:|---:|
| Small buffer | 60 | 45 | $0.70(60)+0.30(45)=55.5$ |
| Expanded stock | 35 | 120 | $0.70(35)+0.30(120)=60.5$ |

**1. Compare expected payoffs.** Weight each possible payoff by its probability and add the results. Expanded stock leads at the current estimate.

**2. Find the switching point.** Let $p$ be the surge probability and $1-p$ the normal-demand probability.

$$
\begin{aligned}
\text{Small buffer} &= 60(1-p)+45p = 60-15p\\
\text{Expanded stock} &= 35(1-p)+120p = 35+85p
\end{aligned}
$$

$$
60-15p = 35+85p \quad\Longrightarrow\quad p=0.25
$$

Above $0.25$, expanded stock has the higher expected payoff. Below $0.25$, the small buffer leads. At $0.25$, they tie.

**3. Check downside and feasibility.** The small buffer has the better worst-case payoff in this model, 45 compared with 35, so a risk-averse manager may prefer it. A storage limit could also rule out expanded stock. A DSS should show these trade-offs alongside the expected payoffs.

**Connect the example to Simon's phases.**

- **Intelligence.** Confirm the shortages and determine their effects.
- **Design.** Combine sales, lead-time and inventory records to develop feasible plans.
- **Choice.** Compare expected payoff, downside and sensitivity with the manager.
- **Implementation and review.** Pilot the chosen policy and track service rate and holding cost against the baseline.

### Good decisions and process redesign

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

These paraphrased questions are grouped by topic. Labels identify the original question numbers. Select a question to reveal its answer.

Question sources include the [TU 2079 model paper](https://cdcsit.edu.np/wp-content/uploads/2022/07/B.Sc_.-CSIT-8th-Sem-Model-Questions.pdf#page=8) and [2080 paper transcribed by Hamro CSIT](https://hamrocsit.com/semester/eight/decision-support-system-and-expert-system/question-bank/) and the [2082 paper transcribed by CSIT Notes](https://csitnotes.com/eighth-semester/decision-support-system-and-expert-system/past-questions/2082).

### DSS framework, purpose and decision structure

**2079 Model Q1 · 2080 Q4–Q5**

::: details Explain the DSS framework, its main characteristics and how it supports decisions of varying structure.

A **decision support system (DSS)** is an interactive information system that helps a person or group make a decision using relevant data, models, documents, knowledge or collaboration tools. A DSS is particularly useful when some steps can be analyzed systematically but the decision also requires judgment.

| Decision structure | Meaning | Example |
|---|---|---|
| Structured | A known procedure specifies how to decide. | Reorder stock when the inventory position falls below a defined threshold. |
| Semistructured | Some steps are rule-based and others require judgment. | Use a demand forecast to estimate reorder size, then adjust for a local event. |
| Unstructured | There is no established procedure for making the whole decision. | Decide whether to enter a new market. |

In the **Gorry–Scott Morton framework**, decision structure is one dimension and management activity is the other. Operational control deals with day-to-day execution, management control with monitoring and resource use, and strategic planning with long-term direction. Each level can involve decisions of varying structure. For example, scheduling extra shifts during an event can be a semistructured operational decision.

A DSS typically combines a **data subsystem**, a **model subsystem**, a **user interface** and, where applicable, a **knowledge subsystem**. The interface gives users access to evidence and assumptions, lets them run what-if analyses and supports comparison of alternatives. For a staffing decision, a manager spots a shortage during **intelligence**, builds schedules during **design**, selects an alternative during **choice** and monitors waiting times after **implementation**.

:::

### DSS versus transaction processing

**2079 Model Q4 · 2082 Q6**

::: details Distinguish a DSS from a transaction processing system (TPS).

| Dimension | TPS | DSS |
|---|---|---|
| Purpose | Record and process routine transactions reliably | Analyze alternatives and support judgment |
| Workload | Frequent inserts and updates with standardized operations | Queries, aggregations and scenario runs |
| Data | Detailed, current records such as individual sales | Historical, integrated or summarized data plus external inputs where useful |
| Example | Record a sale and decrement stock | Use sales history to compare order quantities under different demand assumptions |

A TPS can supply the source data for a DSS. A manager can use those records to test an ordering policy, then use the TPS to record approved purchases.

:::

### Strategic impact grid and executive DSS

**2079 Model Q5, Q12(b)**

::: details Explain the strategic impact grid and describe executive DSS.

The **strategic impact grid** classifies information systems by how strongly the organization depends on them today and how much it expects them to contribute in the future.

| Mode | Present impact | Future impact | Example |
|---|---|---|---|
| Support | Low | Low | An optional internal meeting-room report |
| Factory | High | Low | Established order processing that must stay available |
| Turnaround | Low | High | An early planning system expected to enable a new distribution model |
| Strategic | High | High | A retail platform central to current orders and future growth |

An **executive DSS** gives senior managers quick access to indicators, trends, exceptions and external information to support strategic decisions. For example, an executive sees that delivery performance fell from 95% to 88%, drills down by region and uses the results to decide where to investigate.

:::

### Good decisions and the decision-making process

**2082 Q1**

::: details What makes a decision good, and how do the decision-making stages help produce one?

A good decision has a clear objective, considers feasible alternatives, draws on relevant evidence and makes uncertainty and trade-offs explicit. It is timely, implementable and reviewable. Decision quality depends on the evidence and reasoning available at the time. Outcomes also depend on events the decision maker cannot control.

For example, a store manager aims to cut stockouts without exceeding shelf capacity.

1. **Intelligence.** Check sales and replenishment records to locate stockouts and identify demand peaks.
2. **Design.** Compare larger orders with more frequent deliveries. Estimate shortage risk, space use and cost.
3. **Choice.** Select the feasible option that best meets the objective and record the assumptions behind it.
4. **Implementation and review.** Pilot the policy, monitor fill rate and storage usage, and revisit it if conditions change.

:::
