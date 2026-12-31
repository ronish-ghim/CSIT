# Unit 1: Business Decision Making

**CSC483 · 10 hours** · [Syllabus](/decision-support/syllabus) · [Lecture slides](/resources/decision-support/Unit_1_Business_Decision_Making.pdf)

## Quick revision

- **DSS** helps a person compare options and choose an action.
- **Simon's phases** are intelligence, design, choice, and then implementation and review. Think **Find → Plan → Choose → Check**.
- **What-if** changes an input once. **Sensitivity analysis** varies it across a range. **Goal seeking** starts with a target and finds the input needed.

## Supporting business decisions

### Decisions, decision making and decision support

A **decision** is a choice between alternatives. **Decision making** is the process of finding the problem, setting a goal, comparing options, choosing one and checking the result.

A **decision support system (DSS)** is an interactive computer system that helps people make decisions. It can show evidence, compare options or give advice. For example, a shop manager can compare how much it would cost to order 50 or 100 items before placing the order. The manager sets the goal and makes the final choice. The organization can also automate routine actions under approved rules.

### Working with models and scenarios

A **model** is a simplified representation of a decision situation. For example, a budget model estimates revenue from the selling price per unit and the number of units expected to sell.

$$
\text{Revenue}=\text{Price per unit}\times\text{Expected units sold}
$$

A **scenario** is a set of assumptions used together. For example, a shop might plan for lower demand and slower deliveries at the same time. Start with a **baseline** (the usual conditions) so you can compare it with each scenario.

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

A TPS records a sale. An MIS reports weekly sales. An EIS/ESS gives executives a quick view of performance. A DSS uses sales data to compare choices, such as how much to reorder. An ERP connects processes such as sales, stock and accounting and may include several of these tools.

### Categories of applications and products

| Dominant capability | Typical application or product | Example decision |
|---|---|---|
| Data-driven | Warehouse, OLAP, executive dashboard or spatial analysis | Which stores face a high stockout rate? |
| Model-driven | Spreadsheet model, optimization solver or simulation tool | Which distribution plan satisfies capacity at lowest cost? |
| Communication-driven | Groupware, electronic meeting and voting system | How should a geographically dispersed committee rank proposals? |
| Document-driven | Search, indexing and retrieval over a document collection | Which purchasing policies apply to a proposed contract? |
| Knowledge-driven | Advisory engine with expert rules or cases | Which maintenance procedure applies to these observations? |

**Web-based** describes a delivery mode that can support any of the five dominant capabilities. A spreadsheet DSS may serve an individual. A custom application may support a department or company.

A **DSS generator** is a tool used to build decision applications, such as a spreadsheet package. A **specific DSS** is the application you build for a particular decision, such as a spreadsheet that recommends reorder quantities.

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

Ask three questions. Do people use the DSS? Does it give the business a capability competitors lack? Can the advantage last? For example, competitors may buy the same software, but it can take years to build comparable sales records and supplier relationships.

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

Managers decide at three levels. **Strategic planning** sets long-term direction. **Management control** tracks performance and allocates resources. **Operational control** handles daily work. The **Gorry–Scott Morton framework** pairs each level with a decision structure, shown below. A routine stock order can be structured, and a sudden shortage can make a daily decision unstructured.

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

Simon's original phases are **intelligence, design and choice**. In practice, teams also carry out the choice and review it. You can return to an earlier phase. If a supplier changes its price while you are choosing, you may need to compare your options again.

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

Judge a decision by how it was made using what was known at the time. A shop may order extra stock after checking a strong demand forecast and still lose money if a surprise road closure cuts sales. The outcome helps the shop learn for the next decision.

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

A **decision support system (DSS)** is an interactive computer-based system that helps individuals or groups analyze a decision problem and compare courses of action. It combines relevant information with analytical models, knowledge or collaboration tools. The decision maker interprets the results and remains responsible for the action.

**Decision framework.** Gorry and Scott Morton classify managerial decisions along two independent dimensions. The first is how completely the decision can be specified as a procedure. The second is the level of management activity.

| Decision structure | Basis of choice | Example |
|---|---|---|
| Structured | An established procedure specifies the action. | Reorder when the inventory position reaches an approved threshold. |
| Semi-structured | A procedure solves part of the problem. The remaining part requires judgment. | Calculate a reorder quantity from a forecast, then adjust for a local festival. |
| Unstructured | The problem and its evaluation cannot be fully specified in advance. | Decide whether to enter a new market. |

**Operational control** concerns daily activities, **management control** concerns performance and resource allocation, and **strategic planning** concerns long-term direction. For example, daily stock ordering can be structured, whereas responding to an unfamiliar supplier disruption may be an unstructured operational decision.

**System components.**

| Subsystem | Function |
|---|---|
| Data management | Retrieves, integrates and validates operational, historical and external data. |
| Model management | Stores and runs models such as forecasts, simulations and optimization models. |
| Knowledge management, where applicable | Applies rules or cases to provide domain-specific guidance. |
| Dialogue management | Collects inputs and shows assumptions, alternatives, results and explanations. |

**How it supports a decision.** In staffing, the DSS identifies a service shortfall during **intelligence**, generates schedules during **design**, compares their cost and coverage during **choice**, and tracks waiting times during **implementation and review**. Its main characteristics are interactive use, flexible analysis, support for judgment, and the ability to combine data and models. These features improve the speed and consistency of analysis while allowing managers to question assumptions and consider exceptions.

:::

### DSS versus transaction processing

**2079 Model Q4 · 2082 Q6**

::: details Distinguish a DSS from a transaction processing system (TPS).

A **transaction processing system (TPS)** records and processes routine business transactions. A **decision support system (DSS)** uses data and analytical capabilities to help users evaluate a decision.

| Basis | TPS | DSS |
|---|---|---|
| Purpose | Carry out and record a business operation | Analyze a problem and compare possible actions |
| Typical work | Validate, insert or update transaction records | Query, summarize, forecast or run scenarios |
| Data | Current, detailed operational records | Historical, integrated or summarized data, sometimes combined with external sources |
| Typical output | Receipt, updated inventory balance or payment confirmation | Forecast, comparison of alternatives or recommendation |
| Example | Record a sale and reduce stock by one unit | Compare reorder policies under different demand assumptions |

Sales captured by a retailer's TPS can feed its DSS. The planner uses sales history and lead-time assumptions to select an order quantity. The approved purchase is then recorded as a new transaction.

:::

### Strategic impact grid and executive DSS

**2079 Model Q5, Q12(b)**

::: details Explain the strategic impact grid and describe executive DSS.

**(a) Strategic Impact Grid.** The grid classifies an organization by its present operational dependence on information systems and by the strategic impact expected from future systems. The two dimensions guide investment and management priorities.

| Mode | Present dependence | Future impact | Example and priority |
|---|---|---|---|
| Support | Low | Low | An optional reporting tool. Maintain basic service at reasonable cost. |
| Factory | High | Low | A mature order-processing system. Prioritize continuity and recovery. |
| Turnaround | Low | High | A proposed digital distribution platform. Develop the new capability and assess its benefits. |
| Strategic | High | High | An online retailer depends on its platform today and on new capabilities for growth. Invest in reliability and innovation. |

**(b) Executive DSS.** An executive DSS supports senior managers with key performance indicators, exception alerts, trends, external information and drill-down. For example, a delivery dashboard shows that on-time performance fell from 95% to 88%. The executive drills down by region, checks causes and decides where to investigate. The dashboard helps identify priorities and gives management evidence for follow-up.

:::

### Good decisions and the decision-making process

**2082 Q1**

::: details What makes a decision good, and how do the decision-making stages help produce one?

A **good decision** selects a feasible action using clear objectives, reliable evidence and explicit criteria. It is timely, accounts for risk and constraints, and gives the organization a way to evaluate the result. Evaluate the decision using the information available when it was made. An unexpected event can still change the outcome.

Consider a retailer deciding how to reduce stockouts without exceeding shelf capacity.

| Phase | What the decision maker does | Example |
|---|---|---|
| **Intelligence** | Identify and diagnose the problem. State the objective and gather evidence. | Verify stockout patterns using sales, inventory and delivery records. |
| **Design** | Develop feasible alternatives and estimate their consequences. | Compare larger orders with more frequent delivery. Estimate service level, cost and shelf-space use. |
| **Choice** | Compare alternatives against objectives, test important assumptions and select an action. | Choose more frequent delivery if it meets the service target within the space and cost limits. |
| **Implementation and review** | Assign responsibility, execute the choice and measure results. | Pilot the policy and monitor fill rate, cost and shelf usage against the baseline. |

These phases can recur. If the supplier cannot deliver at the proposed frequency, return to design and revise the options. The decision record should state the selected action, the assumptions behind it and the measures used for review.

:::
