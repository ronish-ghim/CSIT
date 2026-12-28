# Unit 3: Building DSS Systems

**CSC483 · 10 hours** · [Syllabus](/decision-support/syllabus) · [Lecture slides](/resources/decision-support/Unit_3_Building_DSS.pdf)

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

A **communications-driven DSS** uses collaborative and networking technologies to help participants exchange evidence and coordinate action. A **Group Decision Support System (GDSS)** structures a collective decision using activities such as agenda setting, parallel idea generation, ranking, voting and recording. **Groupware** supports collaborative work more generally, while an **electronic meeting system** specifically supports activities within a structured meeting.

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

A **data-driven DSS** emphasizes access to structured information and exploratory analysis. Operational databases hold current transactions and support frequent writes. A **data warehouse** consolidates historical data for analysis across sources. Common characteristics are subject orientation, integration, time variance and relatively stable analytical storage. **ETL** extracts, transforms and loads data. ELT loads first and transforms within the destination.

Both require data-quality checks, source reconciliation, lineage and refresh schedules. A **data mart** narrows the warehouse to a domain such as sales.

- A **fact table** records measurements at a declared grain, the meaning of one row.
- **Dimension tables** describe axes such as time, store and product.

### Explore warehouse data with OLAP

**OLAP** supports multidimensional analysis. Slice selects one dimension value, dice selects a subset across dimensions, roll-up aggregates to a higher level, drill-down exposes finer detail, and pivot changes presentation orientation. Executive information systems summarize key indicators. A geographic information system adds spatial layers and operations, for example matching service demand to delivery zones.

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

A **static model** describes a state or period without tracking its evolution. A **dynamic model** tracks changing state over time. A **deterministic model** has no modeled random variation. A **stochastic model** accounts for random variation. Select inputs and methods according to whether outcomes are known, have meaningful probabilities or are uncertain.

| Model family | Purpose and example |
|---|---|
| Descriptive and explanatory | Represent current behavior, such as the relationship between staffing and queues |
| Forecasting or contemplative | Estimate possible future demand given trends and assumptions |
| Accounting and financial | Compute cash flow, ratios, budgets or break-even |
| Algebraic and optimization | Solve equations or find feasible, objective-maximizing allocations |
| Network | Model links and flows in transport, routing or project dependencies |
| Decision analysis | Compare alternatives using decision trees, influence diagrams, AHP or utility models |
| Simulation | Experiment with behavior over time, such as congestion or inventory shortages |

**AHP** decomposes a decision into a goal, criteria and alternatives, and uses pairwise comparisons to derive priorities and check consistency. A simple weighted scoring model such as the GDSS example is related to multi-criteria analysis, but it does not perform AHP’s pairwise comparison steps. A **decision tree** lays out decisions, chance events and consequences.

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

A model base stores versions and metadata, while its management system controls discovery, execution, updates and permissions.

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

| DSS type | Main resource | Example |
|---|---|---|
| Data-driven | Integrated data, querying and summaries | Compare monthly regional sales using a warehouse and drill-down. |
| Model-driven | Mathematical or analytical models | Simulate demand or choose staffing subject to a labor budget. |
| Knowledge-driven | Rules, cases or other domain knowledge | Recommend likely causes of a machine fault. |
| Document-driven | Searchable documents and their metadata | Retrieve applicable supplier contracts and policy clauses. |

A supply planner can look up historical demand in a data-driven tool and vary lead time in a model-driven tool. The first retrieves and summarizes evidence. The second computes outcomes under chosen assumptions. One DSS can combine both capabilities.

**Operating data** supports daily transactions and changes frequently at a detailed level. **DSS data** often integrates several sources, retains history and includes summaries suited to analysis. An individual sales receipt is operating data. Monthly revenue by product and region, assembled from receipts, is DSS data.

:::

### GDSS and group decision situations

**2079 Model Q3 · 2080 Q12(b)**

::: details Why is a group decision support system useful, and how does it support teams in different time and place arrangements?

A **GDSS** combines collaboration tools with a structured group decision process. Parallel idea entry generates alternatives, facilitated discussion clarifies them, and ranking or voting makes preferences visible. Where suitable, anonymous input can reduce status pressure. The system also records decisions and unresolved disagreements.

| Situation | Example support |
|---|---|
| Same time, same place | Meeting-room brainstorming and live voting |
| Same time, different places | Video meeting with a shared decision board |
| Different times, same place | Staff on different shifts add evidence to a shared workstation or workspace |
| Different times, different places | Distributed reviewers post comments and rank proposals before a deadline |

For supplier selection, team members submit candidates, agree on criteria, score each bid independently and discuss large score differences before voting. A facilitator should state the voting rule and document minority concerns.

:::

### Web-based DSS architecture

**2080 Q3 · 2082 Q8**

::: details Explain the components and request flow of a web-based DSS.

A **web-based DSS** delivers analysis through a browser. A typical architecture divides presentation, decision logic and data management into tiers.

```mermaid
flowchart TD
    U["Browser interface"] -->|scenario request| A["Application service"]
    A --> M["Model or rule engine"]
    A --> D["Analytical data store"]
```

The browser captures inputs and displays outputs. The application service authenticates the user, validates the request, retrieves authorized data and invokes a model or rule engine. The data tier supplies integrated data, and the service returns the result with its assumptions. For example, a planner enters peak demand and a staffing budget, then compares the coverage and cost of feasible schedules. Access controls matter when the DSS serves multiple branches or partner organizations.

To build the system, identify the decision and its users, specify input sources and model assumptions, then prototype the browser workflow. Implement the application service, connect the model and data tiers, and test correct results, authorized access and response times before piloting.

:::

### Data mining tools and case-based reasoning

**2080 Q7**

::: details Give examples of data mining tools and techniques, and explain case-based reasoning.

Tools include **Weka**, **Orange** and Python libraries such as **scikit-learn**. Classification predicts categories, regression estimates numeric outcomes, clustering groups similar records, association mining finds co-occurrences and anomaly detection flags unusual patterns.

**Case-based reasoning (CBR)** solves a new problem using similar past cases. **Retrieve** the closest cases using relevant features, **reuse** a prior solution with suitable adaptation, **revise** it after testing, and **retain** the validated outcome for later use. For example, a support system retrieves a prior ticket with the same printer symptoms. The technician adapts the documented fix to the current model, verifies a test print and stores the confirmed resolution. A close match is a starting point, so the result still needs validation.

:::

### Evaluating a DSS project

**2082 Q3 (evaluation part)**

::: details How can you evaluate whether a DSS project succeeded?

Define outcome measures before deployment, record a baseline and compare it with a representative pilot. Check technical correctness, response time, usability, adoption, operating cost and decision outcomes. Use representative historical cases to check model accuracy, observe users completing real tasks, and review actual outcomes against comparable conditions.

**Worked pilot result.** Median planning time falls from 30 to 18 minutes.

$$
\text{Time reduction}=\frac{30-18}{30}\times100\%=40\%
$$

**Interpret the result.** Also check service levels and planning errors so faster work does not conceal worse decisions. Record training and maintenance costs and decide whether to revise, expand or stop the system.

:::
