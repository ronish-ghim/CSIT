# Unit 2: Designing & Evaluating DSS

**Course:** Decision Support System  
**Priority:** High  
**Source:** `Unit_2_Designing_Developing_and_Evaluating_DSS.pdf`

---

## Overview

This unit covers how DSS are designed, developed, and evaluated: development approaches, decision-oriented diagnosis, user interface design, DSS architecture/networking, and security.

---

## 2.1 Designing and Evaluating DSS Systems

### The Central Question
How does one plan, design, build, and evaluate a DSS — and who should build it? No single methodology is universally best; understanding the options lets managers and MIS professionals make informed choices. Failed DSS are usually designed from the **programmer's perspective rather than the manager/user perspective**.

### Three Development Approaches

| Approach | Proponents | Description |
|----------|-----------|-------------|
| **Traditional SDLC** | Thierauff (1982) | Systems analysis and design in the traditional IS development tradition |
| **Iterative / Prototyping ("quick-hit")** | Sprague & Carlson (1982) | Iterative, prototyping-based development |
| **End-user development** | — | Managers develop their own personal DSS |

### Decision-Oriented Diagnosis (Stabell, 1983)

Pre-design diagnosis of decision making is the key to a decision-oriented DSS. Three interdependent activities:

1. **Collect data** on current decision making — interviews, observation, questionnaires, historical records
2. **Establish a coherent description** of the current decision process
3. **Specify a norm** for how decisions *should* be made

These feed each other; a full-scale diagnosis is often infeasible (cost, limited access), so analysts must produce a useful diagnosis from **limited analysis**.

### Feasibility Study
Diagnosis should be followed by a **feasibility study** of the technical and economic prospects — *before* committing resources. It typically covers:

- Technical feasibility (hardware, software, network)
- Economic feasibility (cost-benefit, ROI, payback)
- Operational feasibility (fit with processes, users)
- Alternatives analysis (build vs buy vs outsource)

### Choosing a Development Approach
The process: decision-oriented diagnosis → feasibility analysis → in-house or outsourced development using one of the three approaches above.

### DSS Project Management
- Move from informal exploration to a **formal project**: diagnosis, feasibility study, definition of objectives and scope
- Executive sponsor decides to continue or postpone
- **Outsourcing**: contract consultants/software houses/service bureaus; evaluate the outsourcer as a long-term asset; a customer-side project manager must manage the relationship
- **Project participants**: Project Manager · Executive Sponsor / Project Champion · Potential DSS Users · DSS Analyst · Technical Support Staff · DSS Toolsmith

---

## 2.2 Designing and Evaluating DSS User Interfaces

The user interface (a.k.a. **dialogue component**) is the most critical component for manager-facing DSS. Bennett (1986): for non-technical users, the UI design is the **most important determinant of DSS implementation success**. General goal (Galitz, 1985): intuitive, easy-to-use, visually attractive screens.

### User Interface Styles

| Style | Description |
|-------|-------------|
| **Command-line** | Oldest form; commands per line; dominates MS-DOS, UNIX, Linux |
| **Menu** | User selects from an ordered list of functions/tasks |
| **Graphical (GUI)** | Direct manipulation of visible objects; point-and-click (Windows, Macintosh) |
| **Question-and-Answer** | Computer asks questions; user answers in words; dialogue adapts to prior responses |

Most DSS users are not technical — they won't learn SQL; GUIs and menus dominate.

### ROMC Approach (Sprague & Carlson, 1982)

Four user-oriented entities for DSS/UI design:

| Element | Meaning |
|---------|---------|
| **R**epresentations | How information is conveyed to the user (charts, tables, screens) |
| **O**perations | Actions for manipulating data shown as representations |
| **M**emory aids | Aids for the user's memory (saved states, history, defaults) |
| **C**ontrol aids | Aids for controlling the DSS (navigation, undo, exit) |

Every DSS has a specific set of R/O/M/C elements; generality depends on designer skill. Create screen **prototypes early** and elicit user feedback.

### Building the UI — Key Guidelines

**Keen & Gambino (1983)** — rapid prototyping and adaptive design; "natural sequence":
1. Design the user interface and dialog
2. Design commands/operations in terms of users' processes and concepts
3. Define what the user does and sees when a command is invoked
4. Work *backward* to create program logic and data management

Also: get started, respond quickly, pay attention to user interfaces and outputs.

**Mark Silver (1991)** — 12 steps: identify user → what user does → sequence of steps → diagram steps + decision tree (review with user) → which steps need interaction → information/decision requirements per interaction → choose dialog categories (menus, prompts, forms) → diagram dialog flow (review) → design screens → try/analyze/simplify/change → update decision diagrams → "bulletproof" the dialogue (what if the user does something unexpected?).

**Color guidelines:** never use color as the *only* information channel (supplement with values, cross-hatching, contrast); allow user customization; use light pastel colors (fewer reflections).

**Shneiderman's 8 golden rules** (1992): consistency · shortcuts for frequent users · informative feedback · closure of dialogs · simple error handling · easy reversal of actions · internal locus of control · reduce information load.

**Larson's 11 UI success factors** (1982): uniformity of commands · adaptability · execution time · versatility · quality of help · learning time · ease of recall · errors · concentration required · fatigue · fun.

### Evaluating a User Interface
- User interface style — appropriate for the task/users?
- Screen design and layout — understandable, symmetric, balanced?
- Use of color, lines, graphics — appropriate or distracting?
- Information density — controllable by the user?
- Icons and symbols — understandable?
- Input/output devices — fit the task?
- Human-software interaction sequence — logical, predictable?

---

## 2.3 DSS Architecture, Networking, and Security

### DSS Architecture — Two Views

**Traditional view (4 components):** user interface · database · models & analytical tools · DSS architecture/network.

**Mallach (1994) — a DSS architecture must specify:**
1. Databases (internal/external, or created for the DSS)
2. Models — data sources, processing, owning organizational unit, access limits
3. Software tools for users (access to DB/models) and administrators (manage DB/models)
4. Hardware and OS platforms hosting the databases, models, programs, and access points
5. Networking/communication capabilities — servers, workgroups, enterprise links (usually the corporate network)

**Lambert** adds: major system components and their interfaces/connections, and anticipated enhancements/migration paths.

**Scalability** — ability to scale hardware/software for larger/smaller data volumes and user counts; horizontal (add/remove clients) vs vertical (bigger/faster server) scaling.

### Client/Server Architecture (Kalakota, in Taylor 1998)
- **Client** = front-end providing the interface; **server** = back-end engine managing shared resources (databases, analytical processors, printers)
- Different resource requirements for client vs server (processor, memory, disk, I/O)
- **Horizontal scaling** — add/remove workstations with little performance impact; **vertical scaling** — migrate to a larger server or multiple servers
- Key issue: thin-client intranet vs Internet-wide access — decided by needs analysis and feasibility study

### Networking Issues
- Enterprise-wide DSS interconnect servers, databases, workstations — often rides on the existing corporate network; verify it meets current/future DSS traffic
- **Web-based DSS**: client → Web server over TCP/IP (public network)
- **Challenges:** security over the Internet, host–client communication difficulty, immature technology, fiber-optic issues, protocol issues
- **LAN components:** interconnection medium & hubs (copper, fiber, infrared, radio) · Network Interface Cards · shared resources (e.g., database server) with their own NICs · client-side software presenting resources as local · server-side coordination software

### Security for DSS (Jones, 1997) — Four Stages

| Stage | What it involves |
|-------|------------------|
| **1. Evaluation** | Weigh importance of system/data, effort to secure it, impact of security measures on users |
| **2. Implementation** | Improve password security · user education · file permissions · firewalls · secure servers |
| **3. Feedback** | Observe system use; ongoing monitoring and maintenance; patch OS "security holes" promptly |
| **4. Stay informed (research)** | Track security issues/threats via the Web (e.g., CERIAS at Purdue, CERT Coordination Center) |

Costs vs benefits must be weighed: system importance, effort to secure, and effect on users.

---

## Exam Focus

| Topic | Weight | Key Points |
|-------|--------|------------|
| Three DSS development approaches | High | SDLC vs prototyping vs end-user development |
| Decision-oriented diagnosis (Stabell) | High | 3 activities: collect → describe → specify norm |
| ROMC framework | High | Representations, Operations, Memory aids, Control aids |
| UI styles + evaluation criteria | Medium | 4 styles; Shneiderman's 8 rules |
| DSS architecture (Mallach's 5 components) | High | DB, models, tools, hardware, network |
| Client/server & scalability | Medium | Horizontal vs vertical scaling |
| Security stages (Jones) | Medium | Evaluate → Implement → Monitor → Stay informed |

---

## Resources

- 📄 [Unit 2 PDF](/decision-support/resources/pdfs#unit-2)
- 🔗 [Related: Exam FAQ](/decision-support/faq/exam-questions)
- 🔗 [Unit 1: Business Decision Making](/decision-support/unit-1) · [Unit 3: Building DSS](/decision-support/unit-3)

---

## Practice Questions

1. Compare the three DSS development approaches (SDLC, prototyping, end-user development). When would you choose each?
2. Explain Stabell's decision-oriented diagnosis. What are the three activities and why is a full-scale diagnosis often infeasible?
3. Describe the ROMC approach to DSS user interface design with an example.
4. List and explain Shneiderman's eight golden rules of interface design.
5. Explain Mallach's five components of a DSS architecture.
6. Distinguish horizontal and vertical scalability in client/server DSS.
7. Describe the four stages of implementing DSS security.
