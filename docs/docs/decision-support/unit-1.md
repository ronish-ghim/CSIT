# Unit 1: Business Decision Making

**Course:** Decision Support System  
**Priority:** High  
**Source:** `Unit_1_Business_Decision_Making.pdf`

---

## Overview

This unit covers how businesses make decisions, why decision support systems (DSS) exist, and how DSS create competitive advantage. A DSS is **not** a decision maker — it aids decision makers by offering insights and exact calculations; the ultimate decision is always human.

---

## What is a DSS?

A **Decision Support System** is a computer-based application that compiles, combines and analyzes raw data, documents, fundamentals of social science, applied science, mathematics and managerial science, and personal knowledge of decision makers to identify problems and determine solutions in order to facilitate optimal decision making.

A DSS helps overcome barriers to good decision making:

- Lack of experience
- Biasness
- Shortage of time
- Wrong calculations
- Not considering alternatives

### Brief History of DSS

| Era | Milestone |
|-----|-----------|
| Late 1960s | Model-driven DSS begins |
| 1970s | Theory development |
| Mid 1980s | Spreadsheet-based DSS, financial planning systems, Group DSS |
| Late 1980s – early 1990s | Business intelligence, data warehouses, ODSS, EIS |
| Mid 1990s | Knowledge-based and web-based DSS |

---

## Categories of DSS

| Type | Description |
|------|-------------|
| **Model-driven** | Simple quantitative models, limited data, manipulation of financial models; used in production planning, scheduling, management |
| **Data-driven** | Access and manipulation of large datasets (time-series) tailored to specific tasks |
| **Communication-driven** | Uses communication/network tech (bulletin boards, audio/video conferencing) to support collaboration |
| **Document-driven** | Large document databases (documents, images, sound, video, hypertext) with a search engine; stores facts, minutes, catalogs, specs |
| **Knowledge-driven** | Human-computer systems with problem-solving expertise in a specific domain; combines AI with human cognitive capacity |
| **Web-based** | Extends all of the above over the World Wide Web; the most sophisticated and modern category |

---

## DSS vs Transaction Processing System (TPS)

| Aspect | TPS | DSS |
|--------|-----|-----|
| **Purpose** | Automates transaction processing, record keeping, routine reporting | Assists in decision making and implementation |
| **Usage** | Operational, periodic standard reports | On-demand, manager-initiated |
| **Users** | Employees, some managers | Line managers and support staff |
| **Data** | Current, records of transactions; data integrity and consistency | Historical internal + external data; quantitative modeling |
| **ERP note** | ERP is an integrated TPS, *not* a DSS — though DSS can now analyze ERP data | |

ERP (Enterprise Resource Planning) is **not** a DSS even though the name implies planning — it is an integrated TPS that facilitates information flow between functional areas. Modern DSS often sit on top of ERP data.

---

## DSS Components & Framework

Three main components of a DSS framework:

1. **Model Management System** – stores models used in decision making (financial health, demand forecasting)
2. **User Interface** – tools that help the end-user navigate the system
3. **Knowledge Base** – internal sources (transaction data) and external sources (newspapers, online databases)

```mermaid
graph LR
    A[User] --> B[User Interface]
    B --> C[Model Management System]
    B --> D[Knowledge Base]
    C --> E[Decision]
    D --> E
```

### Designing a DSS — What to Plan For
- **Input** – rule, problem, spreadsheet, text or database oriented
- **User knowledge/expertise** – does input need manual analysis?
- **Output** – comparative or generic outcomes?
- **Decisions** – suggestion-support vs. pure analysis of alternatives

Important factors when developing a custom DSS: data management functions, available hardware platforms, user interface, compatibility with other applications, and cost.

---

## The Decision Making Process (Simon)

Simon (1965) identifies a sequential decision process — later extended to four phases:

| Phase | Activity |
|-------|----------|
| **1. Intelligence** | Search for problems/situations/conditions that call for a decision |
| **2. Design** | Find, invent, develop and analyze alternative courses of action |
| **3. Choice** | Select the best course of action from the shortlisted alternatives |
| **4. Implementation** | Testing, evaluation, adjustments and deployment (tweakable) |

```mermaid
flowchart LR
    A[Intelligence<br/>Find problem] --> B[Design<br/>Develop alternatives]
    B --> C[Choice<br/>Select best alternative]
    C --> D[Implementation<br/>Deploy & evaluate]
    D -.->|feedback| A
```

---

## Categories of Decisions

| Type | Characteristics | Examples |
|------|-----------------|----------|
| **Structured** | Routine, repetitive, defined procedure; numerical objectives; optimal solution computable | Inventory reorder, payroll, routing packages |
| **Semi-structured** | Some structure, judgment needed | Budget allocation, hiring |
| **Unstructured** | No clear procedure; creative, subjective judgment required | Strategic planning, crisis management |

By managerial level:

- **Strategic Planning** – resource allocation, capital budgeting
- **Management Control** – acquisition and use of resources by operating units
- **Operational Control** – effectiveness of organizational actions
- **Operational Performance** – day-to-day functional decisions

Decision-maker roles: hands-off (reads reports), requester (uses an intermediary), hands-on (direct online access).

---

## Gaining Competitive Advantage with DSS

A DSS creates sustainable competitive advantage only if **all three** criteria hold:

1. It is **implemented and used**, becoming a major/significant strength of the organization
2. It is **unique and proprietary** to the organization
3. The advantage is **sustainable for at least 3 years**

These systems are also called **Strategic Information Systems (SIS)** — designed to change goals, products, services or environmental relationships of organizations.

### Strategic Impact Grid (McFarlan, McKenney & Pyburn, 1983)

| Quadrant | Meaning | Example |
|----------|---------|---------|
| **Strategic** | IS/IT essential for current strategy and operations | Amazon, Ameritrade — e-business dependent on IT |
| **Turnaround** | Low current impact, high future potential | Firms investing in IT to improve competitive position |
| **Factory** | High current dependence, low future strategic impact | Mainframe legacy banks, direct-mail companies |
| **Support** | Low importance; accounting/payroll apps only | Firms not dependent on technology |

### Technology Trends Driving DSS
- Network technologies (7×24 availability)
- Open source software (e.g., Linux for web servers)
- Visualization technologies (simulation, "try before you buy")
- World Wide Web (e-business, global collaboration)
- Handheld/wireless computing (distributed data collection)
- Large data storage & multiprocessing (store everything forever)

### Strategic DSS Examples
- **Frito-Lay** – notebook PCs feed data into a data-driven DSS
- **L.L. Bean** – DSS for telemarketing resource allocation
- **Lockheed-Georgia** – online reporting for top executives
- **Wal-Mart** – Retail Link + sales data warehouse shared with suppliers

---

## DSS Benefits, Limitations & Risks

**Benefits:** improved individual productivity; better decision quality and faster problem solving; improved interpersonal communication; improved decision-making skills (learning by using); increased organizational control.

**Limitations:** structured for a specific purpose; have a "domain" of use; must integrate into decision processes; useless unless the decision maker chooses to use them; technology limitations; perceived as behavioral engineering → manager resistance.

**Resistance reasons:** insufficient computer training; fear of status loss; poor fit with work habits; poor design; cost/time concerns; information overload.

**Decision success** = objectives sought when making the decision are partially or completely attained. **Impediments:** tradition & status, lack of knowledge, improper use of decision aids.

**Business Process Reengineering (Hammer & Champy, 1993)** — fundamental rethinking and redesign of business processes for dramatic improvements in cost, quality, service, speed. DSS often redesign *decision* processes rather than whole corporations.

---

## Decision Making Context

**Internal factors:** people (goals, experience, commitment), functional units (technological characteristics, independence/conflict), organization (goals, processes, product nature).

**External factors:** customers, suppliers, competitors, socio-political issues, technological issues.

Good decisions resolve the identified problem — but no manager always decides right; unforeseeable factors guarantee some wrong decisions.

---

## Exam Focus

| Topic | Weight | Key Points |
|-------|--------|------------|
| DSS definition & barriers overcome | High | Definition, TPS vs DSS table |
| Categories of DSS | High | 6 types with examples |
| Simon's decision process | High | Intelligence → Design → Choice → Implementation |
| Strategic Impact Grid | High | 4 quadrants + examples (Amazon = Strategic, banks = Factory) |
| Competitive advantage criteria | Medium | Used + unique/proprietary + ≥3 years sustainable |
| DSS components & framework | Medium | Model mgmt, UI, knowledge base |

---

## Resources

- 📄 [Unit 1 PDF](/decision-support/resources/pdfs#unit-1)
- 🔗 [Related: Exam FAQ](/decision-support/faq/exam-questions)
- 🔗 [Unit 2: DSS Design & Evaluation](/decision-support/unit-2)

---

## Practice Questions

1. Define DSS. How does it differ from a TPS? Give an example of each.
2. Explain the six categories of DSS with examples.
3. Describe Simon's phases of decision making with an example.
4. Explain the Strategic Impact Grid. Give an example of a company in each quadrant.
5. What three criteria must hold for a DSS to create competitive advantage?
6. List the benefits and limitations of DSS. Why do managers resist using them?
