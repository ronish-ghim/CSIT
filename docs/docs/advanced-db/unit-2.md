# Unit 2: Object & Object-Relational Databases

**Course:** Advanced Database  
**Priority:** High  
**Source:** `Unit2_Object and Object Relational Databases.pptx`

---

## Overview

This unit covers Object-Oriented Databases (OODBMS), Object-Relational Databases (ORDBMS), and the ODMG standard.

---

## Object-Oriented Databases (OODBMS)

### Key Characteristics
| Feature | Description |
|---------|-------------|
| **Complex Objects** | Tuples, sets, lists, arrays, nested objects |
| **Object Identity** | OID (system-generated, immutable) |
| **Encapsulation** | Data + methods together |
| **Classes & Inheritance** | Class hierarchy, polymorphism |
| **Extensibility** | User-defined types |

### ODMG Standard (Object Database Management Group)

**Components:**
1. **Object Model** - Core semantics
2. **OQL (Object Query Language)** - SQL-like query language
3. **ODL (Object Definition Language)** - Schema definition
4. **Language Bindings** - C++, Java, Smalltalk

---

## ODL Example

```text
class Employee (extent Employees key emp_id) {
    attribute integer emp_id;
    attribute string name;
    attribute string department;
    attribute float salary;
    relationship set<Project> works_on inverse Project::team;
};

class Project (extent Projects key proj_id) {
    attribute integer proj_id;
    attribute string name;
    attribute string location;
    relationship set<Employee> team inverse Employee::works_on;
};

class Faculty : Employee {
    attribute string rank;
    attribute string research_area;
    relationship set<Course> teaches inverse Course::instructor;
};
```

---

## OQL (Object Query Language)

### Basic Query Structure
```sql
SELECT <result_expression>
FROM <class_expression> [alias]
WHERE <condition>
```

### Examples

**Simple Selection:**
```sql
SELECT e.name
FROM Employees e
WHERE e.salary > 50000
```

**Path Expressions (Navigation):**
```sql
SELECT p.name
FROM Employees e, e.works_on p
WHERE e.department = 'CS'
```

**Nested Collections:**
```sql
SELECT e.name, e.works_on.name
FROM Employees e
```

**Aggregation:**
```sql
SELECT AVG(e.salary)
FROM Employees e
WHERE e.department = 'CS'
```

**Group By:**
```sql
SELECT e.department, AVG(e.salary)
FROM Employees e
GROUP BY e.department
```

---

## Object-Relational Databases (ORDBMS)

### SQL3 / SQL:1999 Extensions

| Feature | Description |
|---------|-------------|
| **User-Defined Types (UDT)** | `CREATE TYPE address AS (street VARCHAR, city VARCHAR, zip VARCHAR)` |
| **Structured Types** | Nested attributes, methods |
| **Reference Types** | `REF(type)` for object references |
| **Collection Types** | `ARRAY`, `MULTISET` (bag), `SET` |
| **Inheritance** | `UNDER` clause for subtables |
| **Methods** | Functions attached to types |

---

## ORDBMS Examples

### User-Defined Type
```sql
CREATE TYPE address_t AS (
    street VARCHAR(100),
    city VARCHAR(50),
    zip VARCHAR(10)
);

CREATE TYPE person_t AS (
    name VARCHAR(100),
    addr address_t,
    METHOD age() RETURNS INTEGER
);

CREATE TABLE employees OF person_t (
    PRIMARY KEY (name)
);
```

### Nested Tables (Collections)
```sql
CREATE TYPE project_t AS (
    proj_id INTEGER,
    name VARCHAR(50)
);

CREATE TYPE project_list_t AS TABLE OF project_t;

CREATE TABLE department (
    dept_id INTEGER PRIMARY KEY,
    name VARCHAR(50),
    projects project_list_t
) NESTED TABLE projects STORE AS dept_projects;
```

### Inheritance (Subtables)
```sql
CREATE TABLE employees OF person_t;

CREATE TABLE faculty UNDER employees (
    rank VARCHAR(20),
    research_area VARCHAR(100)
);
```

---

## Comparison: OODBMS vs ORDBMS vs RDBMS

| Aspect | RDBMS | ORDBMS | OODBMS |
|--------|-------|--------|--------|
| **Data Model** | Relational | Extended Relational | Object-Oriented |
| **Complex Objects** | Limited | Supported | Native |
| **Inheritance** | No | Yes (subtables) | Yes (class hierarchy) |
| **Methods** | Stored Procs | Yes (UDT methods) | Yes (encapsulated) |
| **Query Language** | SQL | SQL3/OQL | OQL |
| **Impedance Mismatch** | High | Medium | Low |
| **Standards** | SQL:2016 | SQL:1999+ | ODMG 3.0 |
| **Examples** | PostgreSQL, MySQL | PostgreSQL, Oracle, DB2 | ObjectDB, db4o, Versant |

---

## PostgreSQL Implementation

```sql
-- Composite type
CREATE TYPE address AS (
    street TEXT,
    city TEXT,
    zip TEXT
);

-- Table with composite type
CREATE TABLE employees (
    emp_id SERIAL PRIMARY KEY,
    name TEXT,
    addr address,
    salary NUMERIC
);

-- Array type
CREATE TABLE projects (
    proj_id SERIAL PRIMARY KEY,
    name TEXT,
    tags TEXT[]  -- array of strings
);

-- JSON/JSONB (modern alternative)
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    data JSONB
);

-- Query JSON
SELECT data->>'name' FROM products WHERE data->>'category' = 'electronics';
```

---

## Exam Focus

| Topic | Weight | Key Points |
|-------|--------|------------|
| ODMG Architecture | High | 4 components, ODL, OQL |
| OQL Queries | Very High | Path expressions, nested collections, aggregation |
| ORDBMS Extensions | Very High | UDT, nested tables, inheritance, references |
| Type Mapping | High | ODL ↔ SQL3 mapping |
| PostgreSQL JSON/Array | Medium | Modern alternatives to nested tables |

---

## Resources

- 📄 [Unit 2 PPTX](/resources/advanced-db/Unit2_Object%20and%20Object%20Relational%20Databases.pptx)
- 🔗 [Related: EER Model](/advanced-db/unit-1)
- 🔗 [Related: Query Optimization](/advanced-db/unit-3)

---

## Practice Questions

1. Write ODL for a university system with `Student`, `Course`, `Professor`. Include relationships and constraints.

2. Write OQL to find all professors who teach courses with more than 50 students.

3. Convert the ODL schema to ORDBMS (SQL3) with structured types and nested tables.

4. Compare OODBMS vs ORDBMS for a CAD application. Which would you choose and why?