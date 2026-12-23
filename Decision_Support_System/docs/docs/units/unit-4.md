# Unit 4: Expert Systems

**Course:** Decision Support System  
**Priority:** High  
**Source:** `Unit_4_Expert_Systems.pdf`

---

## Overview

Expert Systems (ES) are AI systems that emulate human expert decision-making in specific domains using knowledge representation and inference.

---

## Components

### 1. Knowledge Base
- **Facts** - Domain-specific data
- **Rules** - IF-THEN production rules
- **Frames/Objects** - Structured knowledge representation
- **Cases** - Case-based reasoning

### 2. Inference Engine
- **Forward Chaining** - Data-driven (facts → conclusions)
- **Backward Chaining** - Goal-driven (goals → facts)
- **Conflict Resolution** - Strategy when multiple rules fire
  - Specificity
  - Recency
  - Priority

### 3. User Interface
- **Explanation Facility** - Why? How? traces
- **Knowledge Acquisition Interface** - For experts
- **Dialog Management** - Consultation flow

### 4. Knowledge Acquisition Subsystem
- **Expert interviews**
- **Machine learning** - Rule induction
- **Text mining** - From documents

### 5. Working Memory
- Current facts, goals, intermediate conclusions

---

## Knowledge Representation

| Method | Structure | Best For |
|--------|-----------|----------|
| **Production Rules** | IF condition THEN action | Diagnostic, classification |
| **Frames/Objects** | Slots, inheritance, methods | Complex objects, taxonomies |
| **Semantic Networks** | Nodes, labeled edges | Relationships, concepts |
| **Cases** | Problem-solution pairs | Precedent-based reasoning |
| **Ontologies** | Classes, properties, axioms | Semantic web, integration |

---

## Expert System vs Traditional Programs

| Aspect | Traditional Program | Expert System |
|--------|---------------------|---------------|
| Knowledge | Embedded in code | Separated (KB) |
| Reasoning | Algorithmic | Heuristic |
| Explanation | Difficult | Built-in |
| Modification | Recompile | Update KB |
| Uncertainty | Poor handling | Probabilistic/fuzzy |

---

## Development Process

1. **Identification** - Problem, expert, scope
2. **Conceptualization** - Knowledge structures, logic
3. **Formalization** - Rules, frames, cases
4. **Implementation** - Shell or custom
5. **Testing** - Validation, verification
6. **Deployment** - Integration, training
7. **Maintenance** - KB updates, refinement

---

## Expert System Shells
- **CLIPS** - C-based, NASA
- **Jess** - Java-based
- **Drools** - Business rules engine
- **Prolog** - Logic programming

---

## Exam Focus

| Topic | Weight | Key Points |
|-------|--------|------------|
| ES components | High | 5 components, functions |
| Inference methods | High | Forward vs backward chaining |
| Knowledge representation | High | Rules, frames, cases comparison |
| ES vs conventional | Medium | Table differences |
| Development phases | Medium | 7 phases |

---

## Resources

- 📄 [Unit 4 PDF](../resources/pdfs#unit-4)

---

## Notes for Expansion

> Add your detailed notes here as you study.