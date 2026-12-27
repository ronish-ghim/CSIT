# Advanced Database - Lab Resources

**Source:** `Pratical Lab Sheet on ADBMS.pdf`

---

## Lab Sheets Overview

| Lab | Topic | File |
|-----|-------|------|
| **Lab 1** | Enhanced ER Modeling | [Lab Sheet PDF](/resources/advanced-db/Pratical%20Lab%20Sheet%20on%20ADBMS.pdf) |
| **Lab 2** | Object/OR Database (ODL, OQL) | [Lab Sheet PDF](/resources/advanced-db/Pratical%20Lab%20Sheet%20on%20ADBMS.pdf) |
| **Lab 3** | Query Optimization | [Lab Sheet PDF](/resources/advanced-db/Pratical%20Lab%20Sheet%20on%20ADBMS.pdf) |
| **Lab 4** | Distributed Database | [Lab Sheet PDF](/resources/advanced-db/Pratical%20Lab%20Sheet%20on%20ADBMS.pdf) |
| **Lab 5** | Advanced Models (Temporal/Spatial/NoSQL) | [Lab Sheet PDF](/resources/advanced-db/Pratical%20Lab%20Sheet%20on%20ADBMS.pdf) |

---

## Lab 1: EER Modeling Exercises

### Exercise 1: University System
Design EER diagram for:
- `Person` (name, dob, address)
- Specialization: `Student` (student_id, major), `Faculty` (emp_id, rank), `Staff` (emp_id, position)
- `Faculty` further specialized: `Professor`, `Lecturer`, `TA`
- Relationships: `Student` enrolls in `Course`, `Faculty` teaches `Course`

**Constraints:** Disjoint, Total for Person; Disjoint, Partial for Faculty

### Exercise 2: Hospital System
- `Employee` → `Doctor`, `Nurse`, `Admin`
- `Doctor` → `Resident`, `Consultant`, `Specialist`
- `Patient` admitted to `Ward`, treated by `Doctor`
- Aggregation: `Treatment` (Doctor, Patient, Drug) evaluated by `Review`

---

## Lab 2: ODL & OQL

### ODL Schema (University)
```text
class Student (extent Students key student_id) {
    attribute integer student_id;
    attribute string name;
    attribute string major;
    attribute float gpa;
    relationship set<Course> enrolled_in inverse Course::students;
};

class Course (extent Courses key course_id) {
    attribute string course_id;
    attribute string title;
    attribute integer credits;
    relationship Professor taught_by inverse Professor::teaches;
    relationship set<Student> students inverse Student::enrolled_in;
};

class Professor (extent Professors key emp_id) {
    attribute integer emp_id;
    attribute string name;
    attribute string department;
    relationship set<Course> teaches inverse Course::taught_by;
};
```

### OQL Queries
```sql
-- 1. Students with GPA > 3.5
SELECT s.name FROM Students s WHERE s.gpa > 3.5

-- 2. Courses taught by Prof. Smith
SELECT c.title FROM Professors p, p.teaches c WHERE p.name = 'Smith'

-- 3. Avg GPA per major
SELECT s.major, AVG(s.gpa) FROM Students s GROUP BY s.major

-- 4. Students enrolled in CS courses
SELECT s.name FROM Students s, s.enrolled_in c WHERE c.course_id LIKE 'CS%'
```

---

## Lab 3: Query Optimization

### Exercise: Heuristic Optimization
Apply optimization to:
```sql
SELECT E.name, D.dname
FROM Employee E, Department D, Project P
WHERE E.dno = D.dnumber
  AND E.ssn = P.mgr_ssn
  AND D.dname = 'Research'
  AND E.salary > 40000
```

**Steps:**
1. Decompose selections
2. Push selections to base relations
3. Push projections
4. Replace Cartesian products with joins
5. Reorder joins (smallest first)

### Exercise: Cost Estimation
Given:
- Employee: 10,000 tuples, 100 blocks, V(dno)=10, V(ssn)=10000
- Department: 100 tuples, 10 blocks
- Project: 500 tuples, 20 blocks

Estimate cost of different join orders for `Employee ⨝ Department ⨝ Project`.

---

## Lab 4: Distributed Database

### Exercise: Fragmentation
For `Employee(emp_id, name, dept, salary, location)`:
1. Design horizontal fragmentation by `location`
2. Design vertical fragmentation separating sensitive data
3. Show allocation for 3 sites

### Exercise: 2PC Simulation
Trace 2PC for distributed transaction:
```
Site 1: UPDATE Account SET balance = balance - 100 WHERE id = 1
Site 2: UPDATE Account SET balance = balance + 100 WHERE id = 2
```
Show messages if: (a) both vote commit, (b) Site 2 votes abort, (c) coordinator fails after prepare.

---

## Lab 5: Advanced Models

### Temporal Query
```sql
-- Employee salary history
CREATE TABLE Emp_Salary (
    emp_id INT,
    salary DECIMAL(10,2),
    valid_from DATE,
    valid_to DATE
);

-- Salary as of specific date
SELECT * FROM Emp_Salary 
WHERE emp_id = 101 
  AND valid_from <= '2023-06-01' 
  AND valid_to > '2023-06-01';
```

### Spatial Query (PostGIS)
```sql
-- Create spatial table
CREATE TABLE cities (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    geom GEOGRAPHY(Point)
);

-- Insert Kathmandu
INSERT INTO cities (name, geom) VALUES 
('Kathmandu', ST_MakePoint(85.3240, 27.7172)::geography);

-- Find cities within 100km
SELECT name FROM cities 
WHERE ST_DWithin(geom, ST_MakePoint(85.3240, 27.7172)::geography, 100000);
```

### MongoDB Exercise
```javascript
// 1. Insert documents
db.products.insertMany([
    {name: "Laptop", category: "Electronics", price: 80000, tags: ["gaming", "work"]},
    {name: "Phone", category: "Electronics", price: 50000, tags: ["mobile", "5g"]},
    {name: "Book", category: "Education", price: 500, tags: ["programming", "db"]}
]);

// 2. Find electronics under 60000
db.products.find({category: "Electronics", price: {$lt: 60000}});

// 3. Count by category
db.products.aggregate([
    {$group: {_id: "$category", count: {$sum: 1}, avg_price: {$avg: "$price"}}}
]);

// 4. Text search
db.products.createIndex({name: "text", tags: "text"});
db.products.find({$text: {$search: "gaming"}});
```

---

## Practical Exam Preparation

### Common Lab Exam Questions

| Type | Example | Weight |
|------|---------|--------|
| **EER Diagram** | Design for given scenario | 20% |
| **ODL/OQL** | Write schema + 3 queries | 20% |
| **Optimization** | Apply heuristic to query | 20% |
| **Fragmentation** | Horizontal/Vertical + allocation | 15% |
| **2PC/Concurrency** | Trace protocol / deadlock | 15% |
| **NoSQL** | MongoDB CRUD + aggregation | 10% |

### Tips
1. **Practice drawing EER diagrams** - Use standard notation
2. **Memorize OQL syntax** - Path expressions, grouping
3. **Know heuristic steps by heart** - 6 steps in order
4. **Understand 2PC message flow** - Draw sequence diagram
5. **MongoDB basics** - find, aggregate, index creation

---

## Download

📄 [Complete Lab Sheet PDF](/resources/advanced-db/Pratical%20Lab%20Sheet%20on%20ADBMS.pdf)

---

## Related

- [Unit 1: EER Model](/advanced-db/unit-1)
- [Unit 2: Object/OR DB](/advanced-db/unit-2)
- [Unit 3: Query Optimization](/advanced-db/unit-3)
- [Unit 4: Distributed DB](/advanced-db/unit-4)
- [Unit 5: Advanced Models](/advanced-db/unit-5)