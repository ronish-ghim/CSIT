# Unit 3: Building DSS Systems

**CSC483 · 10 hours** · [Syllabus](/decision-support/syllabus) · [Lecture slides](/resources/decision-support/Unit_3_Building_DSS.pdf)

## Quick revision

- Choose a DSS type by asking what the user mainly needs. **Data** shows patterns, **documents** provide written evidence, **models** test options, **knowledge** gives advice, and **communication** helps a group decide.
- **OLAP** lets you look at the same data from different angles and levels of detail.
- **Break-even** is where total revenue equals total cost.

## Choose an architecture for the decision

Choose the main capability by identifying what users need to decide. A team ranking suppliers needs shared scoring, while a planner testing next month's staffing needs an analytical model.

| Subsystem | Role |
|---|---|
| **Data management** | Connect sources, maintain decision data and metadata, and support queries. |
| **Model management** | Store and version models, validate inputs, execute runs and record results. |
| **Knowledge management** | Maintain rules, cases and explanations for specialized guidance. |
| **Dialogue** | Collect inputs and present comparisons, reports and recommendations. |
| **Group collaboration**, where needed | Provide shared workspaces, meeting controls and group decision records. |

These functions can share one deployment. The primary capability guides design, while other components support it.

## Communication-driven and group DSS

A **communications-driven DSS** helps people share information and work toward a decision. A **Group Decision Support System (GDSS)** guides the group through steps such as suggesting ideas, ranking options, voting and recording the result. For example, a supplier committee can score vendors individually and then discuss the combined scores. **Groupware** supports collaboration in general. An **electronic meeting system** supports tasks in a structured meeting.

Web workspaces, shared documents, conferencing, multimedia support and voting tools can be combined. A virtual organization can use these tools to coordinate participants across locations and institutional boundaries.

| Situation | Example tool and use |
|---|---|
| Same time, same place | Meeting-room display with individual scoring terminals |
| Same time, different place | Video meeting with live polling and a shared decision board |
| Different time, same place | Shared workspace or shift log updated by crews using the same facility |
| Different time, different place | Asynchronous forum with versioned evidence and a deadline for votes |

To implement a GDSS, identify the decision owner, facilitator, participants and voting rights. Decide which inputs should be anonymous and how the group will handle ties, quorum and missing votes. Provide a shared alternative list, allow parallel contribution where useful, and preserve the score rationale and decision record. This can increase participation and reduce coordination effort.

Risks include groupthink, dominant participants, unequal network access, low participation, leakage of confidential submissions, and misleading aggregation of preferences.

### Worked example: rank suppliers

The procurement committee scores quality, cost and delivery from 0 to 10. All scores are higher-is-better, so a higher cost score means a more favorable cost. The weights sum to 1.

| Criterion | Initial weight | Revised weight | Vendor A | Vendor B |
|---|---:|---:|---:|---:|
| Quality | 0.50 | 0.40 | 8 | 7 |
| Cost | 0.30 | 0.40 | 6 | 9 |
| Delivery | 0.20 | 0.20 | 9 | 7 |

Multiply each score by its criterion weight and sum. Initially both vendors score 7.6.

$$
S_A=0.50(8)+0.30(6)+0.20(9)=7.6
\qquad
S_B=0.50(7)+0.30(9)+0.20(7)=7.6
$$

When cost and quality both receive weight 0.40, A scores 7.4 and B scores 7.8. The tie can prompt discussion, more evidence or a pre-agreed tie-break. Show how the ranking depends on the weights and record any change in the decision history.

## Data-driven and document-driven DSS

### From transactions to analytical data

A **data-driven DSS** helps people explore structured data. A shop's operational database records sales as they happen. A **data warehouse** brings together historical data from several sources so people can compare sales over time. It groups data by subject, combines sources, keeps history and changes mainly through planned loads. **ETL** means extract, transform and load. **ELT** loads the data before transforming it.

Both processes need checks that the loaded figures match their sources and a schedule for refreshing them. **Lineage** records where each figure came from. A **data mart** focuses on one area, such as sales.

- A **fact table** records measurements at a declared grain, the meaning of one row.
- **Dimension tables** describe axes such as time, store and product.

### Explore warehouse data with OLAP

**Online Analytical Processing (OLAP)** lets users explore data by dimensions such as product, location and time. Think of a sales report with these three ways to group the figures.

| Operation | Easy example |
|---|---|
| Slice | Show sales for Kathmandu only. |
| Dice | Show laptop and phone sales in two cities during the first quarter. |
| Roll-up | Add store sales together to get a city total. |
| Drill-down | Open a city total to see individual stores. |
| Pivot | Swap products and cities between rows and columns. |

An **executive information system** summarizes key measures. A **geographic information system** can display them on a map, such as demand by delivery zone.

```sql
-- sales_fact has one row per posted sales line.
-- store_dim identifies stores and their regions.
SELECT d.region, SUM(f.revenue) AS total_revenue
FROM sales_fact f
JOIN store_dim d ON f.store_id = d.store_id
WHERE f.sale_date >= '2026-01-01' AND f.sale_date < '2027-01-01'
GROUP BY d.region;
```

If two stores in one region report Rs 90,000 and Rs 60,000, regional revenue is Rs 150,000. Ensure orders, returns and currencies use one documented definition. A drill-down should reconcile to the aggregate. Ratios such as profit margin should usually be recomputed from totals, because averaging percentages may misrepresent differently sized groups.

### Find decision evidence in documents

A **document-driven DSS** emphasizes finding and inspecting unstructured or semi-structured evidence such as policies, meeting minutes, manuals, catalogs or multimedia records. Collect and classify documents, normalize metadata, index searchable text, apply source access controls, and return relevant results with document dates and authoritative versions. Search, filtering, summarization and comparison can help.

A **document repository** manages stored content and versions. A retrieval index maps search terms to content so users can find relevant passages. For procurement, filter to approved current policies, retrieve the page governing purchasing thresholds, and show both the applicable clause and its effective date. This differs from calculating totals across rows in a data warehouse.

A hybrid DSS can do both.

## Knowledge-driven DSS

- A **knowledge-driven DSS** offers guidance or recommendations using represented expertise.
- The **knowledge base** contains domain facts, rules, cases or concepts.
- A **heuristic** is a practical rule that often works under stated conditions without guaranteeing optimal results.

An **inference engine** draws conclusions, and an explanation facility can show the evidence and reasoning. **Knowledge acquisition** captures facts and judgment from experts, historical cases and documented guidance.

**Knowledge discovery** uses analytical methods to find patterns in data; discovered patterns still require validation before becoming decision rules.

Begin with a narrow task, identify authoritative sources and exceptions, elicit terminology and rules, select a representation, implement a prototype, and test ordinary, edge and conflicting cases. Maintain rules with owners, dates and review procedures.

For example, an academic timetable advisor can recommend reserving a larger room when enrollment exceeds capacity, except when a verified remote option changes expected attendance. Record the inputs and exception explicitly and escalate unknown cases. Lecture examples include TAXADVISOR for estate planning and XCON for computer configuration. See [Unit 4](/decision-support/unit-4) for inference and the development life cycle.

## Model-driven DSS

A **model-driven DSS** uses a mathematical, financial, statistical, simulation or decision-analysis model as its primary support.

| Building block | Meaning | Staffing example |
|---|---|---|
| **Decision variable** | A choice the decision maker controls | Number of staff assigned to each shift |
| **Parameter** | An observed or assumed input | Expected demand per shift |
| **Constraint** | A limit feasible choices must satisfy | Total labor budget |
| **Objective** | The outcome to optimize | Minimize unserved demand |

**Static** looks at one point or period, such as this month's total staffing cost. **Dynamic** follows changes over time, such as a queue growing and shrinking during the day. **Deterministic** uses fixed inputs for a run. **Stochastic** includes random inputs, such as uncertain customer arrivals.

| Model family | Purpose and example |
|---|---|
| Descriptive and explanatory | Represent current behavior, such as the relationship between staffing and queues |
| Forecasting or contemplative | Estimate possible future demand given trends and assumptions |
| Accounting and financial | Compute cash flow, ratios, budgets or break-even |
| Algebraic and optimization | Solve equations or find feasible, objective-maximizing allocations |
| Network | Model links and flows in transport, routing or project dependencies |
| Decision analysis | Compare alternatives using decision trees, influence diagrams, AHP or utility models |
| Simulation | Experiment with behavior over time, such as congestion or inventory shortages |

**Analytic Hierarchy Process (AHP)** breaks a decision into a goal, criteria and options. It builds priorities by comparing two items at a time and checks whether the comparisons are consistent. The supplier example above starts with weights already given. A **decision tree** shows choices, possible events and their outcomes as branches.

An **influence diagram** depicts relationships among decisions, uncertain variables and objectives. **Multi-attribute utility** combines preferences over multiple attributes using a stated utility model and appropriate assumptions. **Simulation** estimates outcomes under supplied policies and does not itself prove that a policy is optimal.

### Worked example: break-even and sensitivity

A store considers a new service with monthly fixed cost Rs 120,000, a price of Rs 1,000 per job and variable cost of Rs 600 per job. The net contribution of a job toward fixed cost is Rs 400. Break-even volume equals fixed cost divided by unit contribution:

$$
\text{Break-even volume}=\frac{120{,}000}{400}=300\ \text{jobs}.
$$

At 350 jobs, **operating profit** equals job volume times the contribution per job, minus fixed costs. Compare the baseline with a higher variable cost.

| Scenario | Unit contribution | Break-even volume | Profit at 350 jobs |
|---|---:|---:|---:|
| Variable cost Rs. 600 | Rs. 400 | 300 | $350(400)-120{,}000=20{,}000$ |
| Variable cost Rs. 700 | Rs. 300 | 400 | $350(300)-120{,}000=-15{,}000$ |

This sensitivity check shows how the higher cost changes the same volume from a profit to a loss. Given a target profit and expected demand, goal seeking can solve for the required price.

With unit contribution zero or negative and positive fixed cost, there is no finite positive break-even volume under this model.

### Verify and maintain the model

Build the model by defining scope and variables, selecting a suitable representation, implementing and verifying calculations, comparing outputs with known cases, testing sensitivity, and publishing a named version. Validate assumptions about linear pricing, capacity and demand. Log inputs and expose infeasible or uncertain plans.

A **model base** is the collection of saved models and their versions. A **model management system** helps users find and run those models, and controls who can update them.

## Web-based and interorganizational DSS

A **web-based DSS** delivers interactive decision capabilities through a browser or web API. An **interorganizational DSS** shares decision capabilities across independent organizations. Define the decision, intended users, feasibility, data ownership, interaction and deployment architecture before selecting tools. Prototype, validate and deploy with training and support.

Plan for response times, session handling, peak concurrency, versioned interfaces, partner governance and outage recovery. Browser delivery can support either individual managers or groups.

A supplier-portal DSS can show item-level demand and inventory exceptions, let suppliers propose delivery changes, and retain the retailer’s final approval. Exchange agreed fields under a versioned interface. Store partner and item access entitlements, records of consent or sharing agreements where applicable, revocation paths and an audit trail.

Use a shared definition for units and timestamps, and keep unrelated supplier data separate. Peak batches may require queues and asynchronous results. Historical examples in the slides include CarPoint, TCB Works, Fidelity’s retirement calculator, Netscape’s decision guides and Stockfinder.

## Evaluating a DSS project

Plan evaluation before rollout. Define who evaluates, what baseline and comparison will be used, which users and decision cases are sampled, and when results will be reviewed. Test technical correctness, usability, fit with the business process, outcomes, costs, and unintended effects. Combine representative task tests, pilots, interviews, audit reviews and quantitative comparisons.

An independent evaluator can challenge assumptions and counter sponsor bias.

**ROI** compares net benefits to cost over a stated period. **Payback** estimates time to recover an investment.

**Opportunity cost** is the benefit forgone from the best excluded alternative. Include maintenance and data stewardship. In a supplier DSS pilot, observe baseline and post-pilot stockouts, lead time, approval delays, forecast errors, overrides and data-quality incidents. Use a comparison group or account for seasonality where possible.

Protect privacy by collecting only relevant data, limiting access and retention, and documenting the purpose. Review criteria for unjustified disadvantages, and provide a way to contest or correct outcomes.

## Exam preparation

- **Short answer:** Define GDSS, OLAP, grain, model base and document-driven DSS. Give one example of each.
- **Long answer:** Compare methods to build a GDSS, a model-driven DSS and an interorganizational web DSS. Include interface, data, governance and evaluation.
- **Problem:** At Rs 100,000 fixed cost and Rs 250 contribution per unit, break-even is 400 units. At 500 units, profit is Rs 25,000. Explain one assumption that could overturn the result.
- **Design:** Build a model-and-data hybrid for a hospital’s nonclinical staffing schedule. Identify facts, dimensions, constraints and evaluation measures.
- **Applied:** Explain how a document repository and a sales warehouse can cooperate in a purchasing DSS while preserving document authority and common data definitions.

[Unit 2](/decision-support/unit-2) · [Unit 4](/decision-support/unit-4).

## Past-year and model-set questions

These paraphrased questions are grouped by topic. Labels identify the original question numbers. Select a question to reveal its answer.

Question sources include the [TU 2079 model paper](https://cdcsit.edu.np/wp-content/uploads/2022/07/B.Sc_.-CSIT-8th-Sem-Model-Questions.pdf#page=8) and [2080 paper transcribed by Hamro CSIT](https://hamrocsit.com/semester/eight/decision-support-system-and-expert-system/question-bank/) and the [2082 paper transcribed by CSIT Notes](https://csitnotes.com/eighth-semester/decision-support-system-and-expert-system/past-questions/2082).

### Data-, model-, knowledge- and document-driven DSS

**2080 Q1 · 2079 Model Q7 · 2082 Q3 (DSS types part)**

::: details Compare the four DSS types, and distinguish decision-support data from operating data.

A DSS can be classified by the resource that provides its main decision support. Several types may be combined in one application.

| Type | Primary resource and operation | Example |
|---|---|---|
| **Data-driven** | Uses structured data, ad hoc queries and multidimensional analysis to compare facts and reveal patterns. | Drill down from regional sales to stores with frequent stockouts. |
| **Model-driven** | Uses a quantitative model to calculate, simulate or optimize outcomes under specified assumptions. | Calculate the lowest-cost staffing schedule subject to a service target. |
| **Knowledge-driven** | Applies rules, cases or domain expertise to recommend an action or explain a conclusion. | Recommend a maintenance check from observed machine symptoms. |
| **Document-driven** | Uses indexes and metadata to retrieve relevant material from documents and other records. | Find the approved purchasing policy and its effective date. |

A **model-driven** system computes the consequences of candidate values or policies. A **knowledge-driven** system applies expertise to the facts of a case. In maintenance planning, an optimization model schedules technicians within labor limits, while a knowledge-based advisor uses machine symptoms to choose which inspection to recommend.

**DSS data versus operating data.** Operating data records current business activity in detail and changes with daily transactions. DSS data is organized for analysis and frequently includes historical snapshots, integrated sources and summaries. An individual sales receipt is operating data. Monthly sales by region and product, built from validated receipts across stores, is DSS data. A DSS may still use detailed current data when a decision needs it.

:::

### GDSS and group decision situations

**2079 Model Q3 · 2080 Q12(b)**

::: details Why is a group decision support system useful, and how does it support teams in different time and place arrangements?

A **group decision support system (GDSS)** is an interactive system that combines communication tools with procedures for a group to develop, evaluate and select alternatives. It supports brainstorming, discussion, ranking, voting and documentation.

**Importance.** Parallel input allows members to contribute simultaneously. Anonymous input can reduce status pressure where appropriate. Shared criteria make disagreements visible and a decision record preserves the alternatives, votes and rationale. A facilitator sets the agenda and ensures that voting rules, quorum and tie handling are clear.

| Time and place | Support situation | Example |
|---|---|---|
| Same time, same place | Synchronous, colocated | A meeting room with shared displays and individual voting devices |
| Same time, different places | Synchronous, distributed | Live video meeting with a shared scoring board |
| Different times, same place | Asynchronous, colocated | Successive shifts add evidence to a shared workstation |
| Different times, different places | Asynchronous, distributed | Remote reviewers add comments and rank proposals before a deadline |

**Example.** A procurement team first agrees on cost, quality and delivery criteria. Members submit and score bids independently. The system displays scores and differences, the facilitator leads discussion of disputed scores, and the group votes under the agreed rule. The record documents the result and its rationale. Measures such as independent scoring and a clear voting rule help manage dominant voices and misleading aggregation.

:::

### Web-based DSS architecture

**2080 Q3 · 2082 Q8**

::: details Explain the components and request flow of a web-based DSS.

A **web-based DSS** delivers interactive decision support through a web browser or web interface. A common deployment has separate presentation, application and data tiers.

```mermaid
flowchart TD
    U["Browser interface"] --> A["Application service"]
    A --> M["Model or rule engine"]
    A --> D["Analytical data store"]
```

- **Presentation tier.** Captures scenario inputs and displays results, alternatives and explanations.
- **Application tier.** Authenticates users, validates inputs, enforces decision rules and calls analytical models or a rule engine.
- **Data tier.** Supplies authorized current and historical data and can retain scenarios, results and audit records.

**Request flow.** A planner enters expected demand and a staffing budget. The application validates the inputs, retrieves authorized staffing data, and invokes a scheduling model. It returns feasible schedules with coverage, cost and assumptions. For a long run, it can return a status reference while processing continues.

**Development steps.** Identify decision owners, objectives and constraints. Specify data sources, model capabilities and access roles. Prototype the browser workflow, then connect the application, model and data tiers. Verify model outputs and permissions, evaluate usability and response time, and pilot the system before broader rollout.

:::

### Data mining tools and case-based reasoning

**2080 Q7**

::: details Give examples of data mining tools and techniques, and explain case-based reasoning.

**Data mining** uses computational methods to discover useful patterns or build predictive models from data. Tools include Weka, Orange and Python libraries such as scikit-learn.

| Technique | Purpose | Example |
|---|---|---|
| Classification | Predict a category | Classify a support ticket by fault type. |
| Regression | Estimate a numeric value | Predict repair time. |
| Clustering | Group similar observations | Identify recurring patterns of equipment failures. |
| Association mining | Discover items or events that often occur together | Find products frequently purchased together. |
| Anomaly detection | Identify unusual records | Flag unexpected sensor readings for review. |

**Case-based reasoning (CBR)** uses previously solved cases to guide a new decision. A case typically stores the problem description, solution and known outcome.

1. **Retrieve** a similar past case using relevant features, such as device type and symptoms.
2. **Reuse** the earlier solution, adapting it to the current device.
3. **Revise** the solution after checking whether it works. In a printer case, run a test print after applying the fix.
4. **Retain** the verified new case for future retrieval.

The usefulness of CBR depends on the quality of the case library and the similarity criteria. Similar symptoms can have different causes, so the proposed solution must be verified.

:::

### Evaluating a DSS project

**2082 Q3 (evaluation part)**

::: details How can you evaluate whether a DSS project succeeded?

A **DSS project evaluation** determines whether the delivered system performs correctly, fits users' work and improves the decisions it was designed to support. Define the evaluation criteria and collect a baseline before rollout.

| Dimension | Evidence |
|---|---|
| Technical performance | Verify calculations against known cases, data freshness and response times. |
| Usability and adoption | Observe task completion, errors and regular use by intended users. |
| Decision quality | Compare service levels, forecast errors, infeasible choices or overrides with the baseline. |
| Costs and benefits | Include development, training and maintenance costs. Compare them with measured benefits over the same period. |
| Unintended effects | Review security, privacy, biased outcomes and process bottlenecks. |

Pilot the DSS with representative users and cases. Where possible, compare with another group or account for differences such as seasonality.

**Example.** Median planning time falls from 30 to 18 minutes.

$$
\text{Time reduction}=\frac{30-18}{30}\times100\%=40\%
$$

The system saves time. Check service levels and error rates to determine whether it also maintains or improves decision quality. Report assumptions and operating costs when recommending revision, expansion or discontinuation.

:::
