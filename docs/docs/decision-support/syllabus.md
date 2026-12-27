# Decision Support System - Syllabus

**Course:** CSC-411  
**Semester:** 8th Semester  
**Credits:** 3 Theory + 1 Practical

---

## Detailed Syllabus

### Unit 1: Business Decision Making (6 hours)
- **Decision Making Concepts** - Types of decisions (structured, semi-structured, unstructured)
- **Simon's Decision Making Model** - Intelligence, Design, Choice, Implementation phases
- **Decision Support Systems (DSS)** - Definition, characteristics, objectives
- **DSS vs MIS vs EIS** - Comparison, roles, users
- **DSS Components** - Data, Model, Knowledge, User Interface subsystems
- **DSS Classification** - Model-driven, Data-driven, Knowledge-driven, Document-driven, Communication-driven

### Unit 2: Designing, Developing & Evaluating DSS (8 hours)
- **DSS Development Life Cycle** - Phases, differences from traditional SDLC
- **Prototyping** - Evolutionary vs Throwaway, advantages for DSS
- **Agile for DSS** - Sprint-based model development, continuous user involvement
- **End-User Development** - Spreadsheet DSS, low-code platforms
- **Evaluation Frameworks** - DeLone & McLean IS Success Model, Technology Acceptance Model (TAM)
- **Evaluation Dimensions** - Technical (accuracy, performance), User (usability, satisfaction), Organizational (ROI, strategic alignment)

### Unit 3: Building DSS (10 hours)
- **DSS Architecture** - 4-layer architecture (Data, Model, Knowledge, User Interface)
- **Data Management Subsystem** - Database, Data Warehouse, Data Marts, ETL, OLAP
- **Model Management Subsystem (MBMS)** - Model base, solvers, model integration
- **Knowledge Management Subsystem** - Knowledge base, inference engine, acquisition tools
- **User Interface Subsystem** - Dialog management, presentation (charts, dashboards), interaction (what-if, goal seek)
- **Development Tools** - Python/R/SQL, frameworks (Django, Streamlit), databases, visualization (D3, Plotly, Tableau)

### Unit 4: Expert Systems (8 hours)
- **Expert System Components** - Knowledge Base, Inference Engine, User Interface, Knowledge Acquisition, Working Memory
- **Knowledge Representation** - Production Rules, Frames/Objects, Semantic Networks, Cases, Ontologies
- **Inference Engine** - Forward Chaining (data-driven), Backward Chaining (goal-driven), Conflict Resolution Strategies
- **Expert System Shells** - CLIPS, Jess, Drools, Prolog
- **ES Development Process** - Identification, Conceptualization, Formalization, Implementation, Testing, Deployment, Maintenance
- **ES vs Conventional Programs** - Knowledge separation, heuristic reasoning, explanation facility

### Unit 5: Fuzzy Expert Systems (8 hours)
- **Fuzzy Sets & Logic** - Membership functions (Triangular, Trapezoidal, Gaussian), Linguistic variables
- **Fuzzy Logic Controller (FLC)** - Architecture (Fuzzification, Knowledge Base, Inference Engine, Defuzzification), 7 Design Steps
- **Fuzzy Inference Systems** - Mamdani FIS (fuzzy output + defuzzification), Takagi-Sugeno FIS (functional output + weighted average)
- **Mamdani FIS** - Process: Fuzzification → Rule Evaluation → Implication → Aggregation → Defuzzification
- **Takagi-Sugeno FIS** - Process: Fuzzification → Rule Evaluation → Rule Output → Weighted Average
- **Comparison** - Mamdani vs Sugeno: Consequent, Output, Defuzzification, Computation, Interpretability, Applications
- **Defuzzification Methods** - Centroid (COG), Bisector, Mean of Maximum (MOM)
- **Applications** - Process control, automotive, consumer electronics, medical, financial

---

## Practical Syllabus

| Lab | Topic | Hours |
|-----|-------|-------|
| 1 | DSS Concepts & Case Studies | 2 |
| 2 | Decision Matrix & Payoff Tables | 2 |
| 3 | Expert System Shell (CLIPS/Jess) - Rule Based | 4 |
| 4 | Fuzzy Logic Controller Design (MATLAB/Python) | 4 |
| 5 | Mamdani FIS Implementation | 2 |
| 6 | Takagi-Sugeno FIS Implementation | 2 |
| 7 | DSS Prototype Development (Streamlit/Python) | 4 |
| 8 | Strategic Impact Grid Analysis | 2 |
| **Total** | | **22 hours** |

---

## Textbooks & References

### Primary Textbooks
1. **Decision Support Systems** - Efraim Turban, Jay E. Aronson, Ting-Peng Liang (Pearson)
2. **Fuzzy Logic with Engineering Applications** - Timothy J. Ross (Wiley)
3. **Expert Systems: Principles and Programming** - Joseph C. Giarratano, Gary D. Riley (Course Technology)

### Reference Books
1. **Building Decision Support Systems** - Ronald G. Askin, Charles R. Standridge
2. **Fuzzy Sets and Fuzzy Logic: Theory and Applications** - George J. Klir, Bo Yuan
3. **Knowledge-Based Systems** - Rajendra Akerkar, Priti Sajja

---

## Assessment Scheme

| Component | Weight | Details |
|-----------|--------|---------|
| **Mid-term Exam** | 20% | Theory (Units 1-3) |
| **Final Exam** | 40% | Theory (All units, Unit 5 high weight) |
| **Practical Exam** | 20% | FIS implementation, DSS prototype |
| **Assignments/Quizzes** | 10% | Regular |
| **Project** | 10% | DSS prototype or Expert System |

---

## Exam Pattern (Theory)

| Section | Questions | Marks Each | Total |
|---------|-----------|------------|-------|
| **Section A** | 10 (Short) | 2 | 20 |
| **Section B** | 5 (Medium) | 6 | 30 |
| **Section C** | 3 (Long) | 10 | 30 |
| **Total** | | | **80** |

**Pass Marks:** 32/80 (40%)

---

## Important Topics for Exam (Priority)

### Very High Priority (Almost certain 10-mark questions)
1. **FLC Architecture** - Diagram + 4 components + 7 design steps
2. **Mamdani FIS** - Architecture + working mechanism + example
3. **Takagi-Sugeno FIS** - Architecture + working mechanism + weighted average calculation
4. **Mamdani vs Sugeno Comparison** - Detailed table with 7+ criteria
5. **Strategic Impact Grid** - 4 quadrants + examples + importance

### High Priority (6-10 marks)
1. **DSS Components** - 4 subsystems, functions, diagram
2. **Expert System Components** - 5 components, inference methods
3. **Knowledge Representation** - Rules vs Frames vs Cases vs Ontologies
4. **DSS Development Life Cycle** - Phases, prototyping
5. **Defuzzification Methods** - Centroid, Bisector, MOM with formulas

### Medium Priority (2-6 marks)
1. **Decision Types** - Structured/Semi-structured/Unstructured examples
3. **Simon's Model** - 4 phases with examples
4. **DSS vs MIS vs EIS** - Comparison table
5. **Forward vs Backward Chaining** - Process, use cases
6. **Fuzzy Membership Functions** - Triangular, Trapezoidal, Gaussian

---

## Practical Exam Pattern

| Task | Example | Marks |
|------|---------|-------|
| **FIS Implementation** | Mamdani or Sugeno FIS for given problem (Python/MATLAB) | 40% |
| **DSS Prototype** | Simple DSS with what-if analysis (Streamlit/Excel) | 30% |
| **Expert System** | CLIPS/Jess rule base for domain problem | 20% |
| **Viva/Documentation** | Explanation, design choices | 10% |

**Time:** 3 hours

---

## Project Ideas

1. **Fuzzy Tip Calculator** - Service + Food quality → Tip percentage (Mamdani & Sugeno)
2. **AC Temperature Controller** - Room temp + Humidity → Fan/Compressor speed
3. **Stock Investment Advisor** - Risk + Return + Market trend → Recommendation
4. **Medical Diagnosis ES** - Symptoms → Possible diseases (CLIPS)
5. **Academic Performance DSS** - Attendance + Assignments + Midterm → Final grade prediction
6. **Traffic Signal FLC** - Vehicle density + Queue length → Green light duration

---

## Download Resources

| Document | Link |
|----------|------|
| Unit 1 PDF | [Unit_1_Business_Decision_Making.pdf](/resources/decision-support/Unit_1_Business_Decision_Making.pdf) |
| Unit 2 PDF | [Unit_2_Designing_Developing_and_Evaluating_DSS.pdf](/resources/decision-support/Unit_2_Designing_Developing_and_Evaluating_DSS.pdf) |
| Unit 3 PDF | [Unit_3_Building_DSS.pdf](/resources/decision-support/Unit_3_Building_DSS.pdf) |
| Unit 4 PDF | [Unit_4_Expert_Systems.pdf](/resources/decision-support/Unit_4_Expert_Systems.pdf) |
| Unit 5 PDF | [Unit_5_Fuzzy_Expert_Systems.pdf](/resources/decision-support/Unit_5_Fuzzy_Expert_Systems.pdf) |
| Exam FAQ | [FAQ Page](/decision-support/faq/exam-questions) |

---

## Related Pages

- [Unit 1: Business Decision Making](/decision-support/unit-1)
- [Unit 2: DSS Development & Evaluation](/decision-support/unit-2)
- [Unit 3: Building DSS](/decision-support/unit-3)
- [Unit 4: Expert Systems](/decision-support/unit-4)
- [Unit 5: Fuzzy Expert Systems](/decision-support/unit-5)
- [Exam FAQ](/decision-support/faq/exam-questions)
- [PDF Resources](/decision-support/resources/pdfs)