# Unit 1: Enhanced ER (EER) Model

**Course:** Advanced Database  
**Priority:** High  
**Source:** `Unit1_EER.pptx`

---

## Overview

The Enhanced Entity-Relationship (EER) Model extends the basic ER model with additional semantic concepts to model complex data relationships more accurately.

---

## Key Concepts

### 1. Specialization / Generalization

**Specialization** (Top-down): Defining sub-classes from a super-class
- **Example:** `Employee` → `Faculty`, `Staff`, `Admin`

**Generalization** (Bottom-up): Identifying common attributes to form a super-class
- **Example:** `Car`, `Truck`, `Motorcycle` → `Vehicle`

```mermaid
erDiagram
    EMPLOYEE ||--o{ FACULTY : "is a"
    EMPLOYEE ||--o{ STAFF : "is a"
    EMPLOYEE ||--o{ ADMIN : "is a"
    EMPLOYEE {
        int emp_id PK
        string name
        string department
        float salary
    }
    FACULTY {
        string rank
        string research_area
    }
    STAFF {
        string position
        string shift
    }
    ADMIN {
        string role
        string access_level
    }
```

**Constraints:**
- **Disjoint** (d): An entity belongs to at most one subclass
- **Overlapping** (o): An entity can belong to multiple subclasses
- **Total** (double line): Every superclass entity must belong to a subclass
- **Partial** (single line): Not all superclass entities belong to a subclass

### 2. Aggregation

Represents "has-a" relationship where a relationship set participates in another relationship.

```mermaid
erDiagram
    PROJECT ||--o{ WORKS_ON : "has"
    EMPLOYEE ||--o{ WORKS_ON : "works on"
    WORKS_ON }|--o{ EVALUATION : "receives"
    EVALUATION {
        date date
        rating int
    }
```

**Use case:** When a relationship itself has attributes or participates in another relationship.

### 3. Composition (Strong Aggregation)

- Part cannot exist without the whole
- Cascade delete: Deleting whole deletes parts
- **Example:** `Invoice` —< `LineItem` (LineItem cannot exist without Invoice)

---

## EER Diagram Notation

| Symbol | Meaning |
|--------|---------|
| `ISA` triangle | Specialization/Generalization |
| `d` in circle | Disjoint constraint |
| `o` in circle | Overlapping constraint |
| Double line | Total participation |
| Dashed line | Weak entity |
| Diamond with box | Aggregation |

---

## Mapping EER to Relational Schema

### Option 1: Single Table (Superclass + All Subclasses)
```sql
CREATE TABLE Employee (
    emp_id INT PRIMARY KEY,
    name VARCHAR(100),
    type VARCHAR(20), -- 'Faculty', 'Staff', 'Admin'
    department VARCHAR(50),
    salary DECIMAL(10,2),
    -- Faculty attrs
    rank VARCHAR(20),
    research_area VARCHAR(100),
    -- Staff attrs
    position VARCHAR(50),
    shift VARCHAR(20),
    -- Admin attrs
    role VARCHAR(50),
    access_level VARCHAR(20)
);
```
**Pros:** Simple queries | **Cons:** Many NULLs, wasted space

### Option 2: Separate Tables (One per Class)
```sql
CREATE TABLE Employee (
    emp_id INT PRIMARY KEY,
    name VARCHAR(100),
    department VARCHAR(50),
    salary DECIMAL(10,2)
);

CREATE TABLE Faculty (
    emp_id INT PRIMARY KEY REFERENCES Employee(emp_id),
    rank VARCHAR(20),
    research_area VARCHAR(100)
);
```
**Pros:** No NULLs, normalized | **Cons:** Joins required

### Option 3: Superclass + Subclass Tables (Recommended)
```sql
CREATE TABLE Employee (
    emp_id INT PRIMARY KEY,
    name VARCHAR(100),
    department VARCHAR(50),
    salary DECIMAL(10,2),
    emp_type VARCHAR(20) CHECK (emp_type IN ('Faculty','Staff','Admin'))
);

CREATE TABLE Faculty (
    emp_id INT PRIMARY KEY REFERENCES Employee(emp_id),
    rank VARCHAR(20),
    research_area VARCHAR(100)
);
```
**Pros:** Balance of both | **Cons:** Application logic for type

---

## UML Class Diagram Mapping

| EER Concept | UML Equivalent |
|-------------|----------------|
| Entity | Class |
| Relationship | Association |
| Specialization | Inheritance (Generalization) |
| Aggregation | Shared Aggregation (hollow diamond) |
| Composition | Composite Aggregation (filled diamond) |
| Weak Entity | Dependency + Composition |

---

## Exam Focus

| Topic | Weight | Key Points |
|-------|--------|------------|
| Specialization/Generalization | High | Constraints (d/o, total/partial), notation |
| Aggregation vs Composition | High | Differences, notation, examples |
| EER to Relational Mapping | Very High | 3 approaches, pros/cons, when to use |
| UML Class Diagram | Medium | Mapping from EER |

---

## Resources

- 📄 [Unit 1 PPTX](/resources/advanced-db/Unit1_EER.pptx)
- 🔗 [Related: Object/OR Databases](/advanced-db/unit-2)

---

## Practice Questions

1. Design an EER diagram for a hospital system with `Person` specialized into `Patient`, `Doctor`, `Nurse`. `Doctor` further specialized into `Resident`, `Consultant`. Show constraints.

2. Convert the above EER to relational schema using all three approaches. Compare.

3. When would you use aggregation vs composition? Give real-world examples.