# Unit 4: Expert Systems

**Course:** Decision Support System  
**Priority:** High  
**Source:** `Unit_4_Expert_Systems.pdf`

---

## Overview

Expert systems (ES) are the knowledge-driven branch of AI applied to decision support: programs that solve problems in a narrow domain at the level of a human expert.

---

## What is an Expert System?

An **expert system** is a computer system whose performance is guided by specific, expert knowledge in solving problems. It simulates the decision-making process of a human expert in a specific domain — an "intelligent" program that solves problems in a narrow problem area using **high-quality knowledge rather than an algorithm**.

- One of the early (large-scale) successes of AI
- Used by most large and medium organizations to improve productivity and quality
- Knowledge is obtained from expert sources and coded in a form the system can use
- Examples: diagnosing illness, financial forecasts, vehicle routing
- A branch of AI designed to work within a **particular domain**

### Classic Expert Systems

| System | Domain | Notes |
|--------|--------|-------|
| **MYCIN** | Medical diagnosis | Diagnosed patients from symptoms/lab results; suggested tests and treatment; could explain its reasoning |
| **DENDRAL** | Chemistry | Identified unknown organic molecules from mass spectra using chemistry knowledge |
| **CALEX** | Agriculture | Blackboard-based system (Univ. of California) combining DBMS, regression, simulation models and rule bases ("advisor") for pest control/crop management |
| **EMYCIN** | Framework | "Empty MYCIN" — shell for building ES; backward-chaining, uncertainty handling, explanation facility |
| **XCON** | Computer configuration | Configured VAX 11/780 systems (see Unit 3) |

---

## The Three C's of Expert Systems

### 1. Characteristics
- High performance levels
- Easy to understand
- Completely reliable
- Highly responsive

### 2. Capabilities
- Advising
- Assistance in human decision making
- Demonstrations and instructions
- Deriving solutions
- Diagnosis
- Interpreting inputs and providing relevant outputs
- Predicting results
- Justification of conclusions
- Suggesting alternative solutions to a problem

### 3. Components (Architecture)

```mermaid
graph LR
    A[User Interface] --> B[Inference Engine]
    B --> C[Knowledge Base]
    D[Knowledge Acquisition & Learning Module] --> C
    B --> E[Explanation Module]
    E --> A
```

| Component | Role |
|-----------|------|
| **Knowledge Base** | Domain facts, rules (IF-THEN), heuristics — the expert's knowledge, formally represented |
| **Inference Engine** | Applies the rules to the facts (forward/backward chaining); the "reasoning" part |
| **Knowledge Acquisition & Learning Module** | Helps capture, validate and add knowledge from experts |
| **User Interface** | Dialogue with the end user (consult, answer questions) |
| **Explanation Module** | Explains *why* a conclusion was reached and *how* — builds trust and aids debugging |

---

## People Involved

| Role | Description |
|------|-------------|
| **Domain expert** | Has the skill/knowledge to solve the problem better than others |
| **Knowledge engineer** | Designs, builds and tests the expert system (elicits and encodes expert knowledge) |
| **End-user** | Individual or group who uses the finished system |

---

## Expert System vs Conventional Program

| Aspect | Expert System | Conventional Program |
|--------|---------------|----------------------|
| Problem type | III-structured, domain-specific, heuristic | Well-structured, algorithmic |
| Knowledge | Separated from processing (knowledge base vs inference engine) | Embedded in code/logic |
| Reasoning | Heuristic, symbolic | Algorithmic, numeric |
| Explanation | Can explain *why/how* | Cannot explain beyond code trace |
| Maintenance | Update knowledge base independently | Change program logic directly |
| Errors | Degrades gracefully; can say "don't know" | Fails or gives wrong precise answer |

---

## Expert System Development Life Cycle

| Phase | Activities |
|-------|-----------|
| **1. Identification** | Is the problem suitable for an ES? Find domain experts; establish cost-effectiveness |
| **2. Conceptualization** | Identify the ES technology; establish degree of integration with other systems/databases; decide how concepts best represent domain knowledge |
| **3. Formalization** | Choose knowledge-representation techniques and heuristic search methods; select ES tools/shells; check existing similar systems |
| **4. Implementation** | Program the formalized concepts using chosen techniques/tools on the target computer → first-pass prototype |
| **5. Testing** | Identify weaknesses in structure and implementation; make corrections; may reveal earlier phases were wrong |
| (Maintenance) | Ongoing refinement as knowledge evolves |

### Errors in Development Stages
- Expert's knowledge may be **erroneous**, propagating errors throughout — mitigate with formal expert certification, panel scrutiny, focus groups
- Knowledge may be **miscommunicated or misinterpreted** by the knowledge engineer
- Knowledge base may be **corrupted** by incorrect rules/facts

---

## Benefits of Expert Systems

- **Availability** — easily available (mass-produced software)
- **Speed** — much faster than manual expert consultation
- **Less error** — lower error rate than humans
- **Risk reduction** — can work in environments dangerous to humans
- **Steady response** — no fatigue, emotion, or tension; consistent 24/7

## Limitations of Expert Systems

- Limitations of the underlying technology
- Difficult knowledge acquisition (experts are scarce, busy, and can't always articulate tacit knowledge)
- Difficult to maintain (knowledge bases grow and drift)
- High development costs

## Human Expert vs Expert System

| Human Expert | Expert System |
|--------------|---------------|
| Creative, adaptive, uses common sense | Cannot go beyond its knowledge base |
| Learns from experience naturally | Learning must be engineered |
| Broad background knowledge | Narrow, deep domain only |
| Expensive, scarce, inconsistent | Cheap to copy, consistent, always available |

---

## Typical Applications

- **Medical diagnosis** (MYCIN and descendants)
- **Financial** — loan approval, investment advising, fraud detection
- **Agriculture** — crop/pest management (CALEX)
- **Chemistry** — molecular structure identification (DENDRAL)
- **Computer configuration** — XCON
- **Process control, scheduling, fault diagnosis** in industry

---

## Exam Focus

| Topic | Weight | Key Points |
|-------|--------|------------|
| ES definition & architecture | High | 5 components — KB, inference engine, acquisition, UI, explanation |
| ES vs conventional programs | High | Knowledge/inference separation, explanation facility |
| ES development life cycle | High | Identification → Conceptualization → Formalization → Implementation → Testing |
| MYCIN / XCON / DENDRAL examples | Medium | One line each: domain + contribution |
| Benefits & limitations | Medium | Availability/speed/consistency vs acquisition cost & narrowness |
| People involved | Low | Domain expert, knowledge engineer, end-user |

---

## Resources

- 📄 [Unit 4 PDF](/decision-support/resources/pdfs#unit-4)
- 🔗 [Related: Exam FAQ](/decision-support/faq/exam-questions)
- 🔗 [Unit 3: Building DSS](/decision-support/unit-3) · [Unit 5: Fuzzy Expert Systems](/decision-support/unit-5)

---

## Practice Questions

1. Define an expert system. How does it differ from a conventional program?
2. Explain the five components of an expert system architecture.
3. Describe the expert system development life cycle.
4. Compare MYCIN, DENDRAL, CALEX and XCON (domain and contribution).
5. What are the benefits and limitations of expert systems?
6. Who are the three types of people involved in ES development and use?
