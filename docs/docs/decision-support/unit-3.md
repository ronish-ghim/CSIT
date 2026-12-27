# Unit 3: Building DSS

**Course:** Decision Support System  
**Priority:** High  
**Source:** `Unit_3_Building_DSS.pdf`

---

## Overview

This unit covers how DSS are actually built: communications-driven (group) DSS, data- and document-driven DSS, knowledge-driven DSS, model-driven DSS, web-based DSS, and how DSS projects are evaluated.

---

## 3.1 Building DSS Systems

### Communications-Driven / Group Decision Support Systems (GDSS)

Globalization has dispersed teams geographically; collaborative decision-making is now routine. A **communications-driven GDSS** is a hybrid computer-based interactive DSS that uses communication and network technologies to enable communication, resource/information sharing, face-to-face meetings and collaboration among decision makers separated by distance.

**Group support tools:**

| Tool | Description |
|------|-------------|
| **Groupware** | Software enhancing collaboration among participants to complete group tasks |
| **Multimedia Decision Support** | Integration of computer, video and decision-support technologies for information sharing and group decisions |
| **Electronic Meeting System (EMS)** | Software facilitating creative problem solving via electronic technologies |
| **Collaborative Workgroup Software** | Web-based team collaboration and project management for group tasks and live discussions |

**Four group decision situations (time/place matrix):**

| | Same place | Different place |
|---|-----------|-----------------|
| **Same time** | Face-to-face meetings with support | Synchronous distributed (video conferencing) |
| **Different time** | Asynchronous same-place (shift work) | Asynchronous distributed (email, bulletin boards) |

**Virtual organizations** — physically/professionally detached individuals working toward a shared mission; GDSS makes them:
- Look real, work in real time
- Establish innovative relationships and professional alliances
- Rely on: PCs, intranet/extranet, wireless, collaborative technologies, web conferencing, groupware, WWW

**Benefits of communications-driven GDSS:** contributions regardless of location/time zone · greater participation · faster, more secure document sharing · more focused decision making · saves travel time/cost · faster task completion · bulletin boards/whiteboards reduce forgetfulness · encourages input through simplicity · faster knowledge capture · results immediately available · graphics improve understanding · more structure to virtual operations.

---

### Data-Driven & Document-Driven DSS

| | Data-driven DSS | Document-driven DSS |
|--|-----------------|---------------------|
| **Handles** | Large structured datasets (numeric, short character strings) | Textual documents (logical units of text) |
| **Analysis tools** | Quantitative/statistical tools on subject-oriented **data warehouses** (ordering, summarizing, evaluating) | Natural language + statistical tools for extracting, categorizing, indexing, summarizing **document warehouses** |
| **Examples** | Data warehouses, OLAP, EIS, spatial DSS | Document retrieval and analysis systems |

**Data-driven DSS subcategories:**
1. Data Warehouses
2. On-Line Analytical Processing (OLAP)
3. Executive Information Systems (EIS)
4. Geographic Information Systems (GIS) and Spatial DSS

Both categories are expensive to build and implement, but many companies adopt them. Document-driven integrates "a variety of storage and processing technologies to provide complete document retrieval and analysis."

---

### Knowledge-Driven DSS

A **knowledge-driven DSS** is a computer-based reasoning system that provides information, comprehension and suggestions to support decisions — an integration of business intelligence tools customized to organizational needs.

**Key focus areas:** identify knowledge-sharing needs · set objectives · select tools/technologies · understand the work and decision making of users · select data mining techniques.

**Key terms:** expertise · expert system · knowledge discovery & data mining · development environment · domain expert · knowledge engineer · knowledge acquisition · knowledge base · inference engine · heuristic.

**Characteristics (different from conventional systems — emulates human reasoning):**
- Aid managers in solving complex problems
- Allow interaction during decision making
- Recommendations based on human knowledge
- Knowledge base engineered for the problem domain
- Aid in performing **limited** tasks
- Use **heuristic** problem-solving techniques

**Development stages:** Identification → Conceptualization → Formalization → Implementation → Testing

**Examples:**
- **TAXADVISOR** — advised attorneys on tax/estate planning for large estates (insurance, retirement, gifts/wills)
- **XCON** — configured VAX 11/780 systems from customer orders; built with Carnegie-Mellon + DEC; implemented in OPS5; the largest, most mature rule-based expert system in operation for years

---

### Model-Driven DSS (MDSS)

A model-driven DSS uses a **model** — statistical, financial, mathematical, analytical, simulation or optimization — to solve problems; one model or a combination.

**Model selection is the most crucial step.** Modeling proceeds: problem identification → model selection → **validation** (compare model output vs actual behavior).

**Assumptions & forecasts:** every model carries assumptions about time and risk; tested via sensitivity / **what-if analysis**. Models are analyzed statically (no long-term response) or dynamically (real-time testing). The situation determines whether to assume **certainty, uncertainty or risk**.

**Model categories:**

| Category | Examples / Notes |
|----------|------------------|
| **Explanatory / descriptive** | Describe and explain why something is the way it is and how it works |
| **Contemplative** | Forecast outcomes for a given set of parameters |
| **Algebraic** | High-level system solving complex simultaneous equations; optimizes a variable |
| **Accounting & financial** | Break-even analysis (fixed/variable costs, zero-profit point), budget financial models (enterprise-wide planning), ratio analysis |
| **Decision analysis** | AHP (multi-criteria, hierarchy: objective → criteria → alternatives), decision trees (nodes/branches for consequences, costs, utilities), Multi-Attribute Utility Analysis (attribute weights → utility of alternatives), influence diagrams (geometric shapes for decision situation variables) |
| **Forecasting** | Short-run (deterministic, near-term) and long-run (investment/planning) |
| **Network & optimization** | Resource allocation, project control, location, scheduling, transportation, distribution, cash-flow management |
| **Simulation** | Experiments approximating real conditions: manpower planning, inventory control, reliability/replacement, sequencing/scheduling, queuing/congestion |

**Where MDSS help:** credit/lending decisions, demand forecasting, budgeting, marketing, production forecasting, resource allocation, project planning, investment decisions.

---

### Web-Based & Inter-Organizational DSS

Web technologies can be combined with any DSS type (data-, model-, knowledge-, document-, communication-driven or hybrid).

**Design steps (standard process; steps may be adapted):**

1. Problem identification
2. Conceptualization
3. Feasibility analysis
4. System development
5. UI development
6. DSS architecture
7. Tool selection
8. System implementation

**Potential problems & fixes:**

| Problem | Solution |
|---------|----------|
| Peak load when many managers use it simultaneously | High-performance hardware |
| Web is stateless; users don't want to re-login each time | Handle auth/session with developers/providers |
| Rapidly advancing web tech requires retraining | Regular user training |

**Inter-organizational issues to resolve:** who uses the system (managers, suppliers, customers, all?) · process redesign needs · training · success likelihood · availability of in-house technical talent vs technology partners · legal/privacy/copyright issues of information shared externally.

**Examples:** Microsoft CarPoint (data + model-driven car comparison) · TCB Works (communication-driven, structured/multi-criteria decisions) · Fidelity Retirement Planning Calculator (model-driven) · Netscape Decision Guides (model + knowledge-driven, 25 guides) · Stockfinder (data-driven stock screening).

---

### Evaluating DSS Projects

Most DSS project failures are avoidable with proper evaluation. Common evaluation questions:

- What is the **ROI**? **Payback period**?
- What is the **opportunity cost**? Anticipated benefits? What can the new system do that current systems cannot?
- Do competitors have a data warehouse / OLAP / EIS?

**Ethics & privacy issues** (easy to overlook, cause failures):
- Model/knowledge-driven DSS embed assumptions (criteria, weights) that may unfairly exclude alternatives
- Privacy: personal/behavioral data (e.g., religious donations, hospital records) belongs to the individual — not to companies, the public, or government

---

## Exam Focus

| Topic | Weight | Key Points |
|-------|--------|------------|
| GDSS: definition, tools, 4 time/place situations | High | Groupware, EMS, collaborative software |
| Data-driven vs document-driven DSS | High | OLAP, DW, EIS, GIS; warehouse vs document analysis |
| Knowledge-driven DSS | High | Characteristics, development stages (ICE-FT), XCON/TAXADVISOR |
| Model-driven DSS & model types | High | Break-even, AHP, decision trees, forecasting, simulation |
| Web-based DSS design steps | Medium | 8 steps; peak load, statelessness, training |
| DSS evaluation & ethics/privacy | Medium | ROI, payback, opportunity cost |

---

## Resources

- 📄 [Unit 3 PDF](/decision-support/resources/pdfs#unit-3)
- 🔗 [Related: Exam FAQ](/decision-support/faq/exam-questions)
- 🔗 [Unit 2: DSS Design & Evaluation](/decision-support/unit-2) · [Unit 4: Expert Systems](/decision-support/unit-4)

---

## Practice Questions

1. What is a GDSS? List the four group decision support situations and give a tool example for each.
2. Compare data-driven and document-driven DSS. List the subcategories of data-driven DSS.
3. Explain the characteristics of knowledge-driven DSS and its five development stages.
4. Describe the model types used in model-driven DSS with examples (break-even, AHP, decision trees).
5. What are the steps in designing a web-based DSS? What problems can arise?
6. Why do DSS projects fail, and how do evaluation questions and ethics/privacy analysis reduce failure?
