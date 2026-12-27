# Advanced Database - Lab Resources

The practical handout and unit exercises support the lab component and the syllabus mini project.

---

[Official syllabus coverage](/syllabus#csc475-advanced-database) · [Practical handout walkthrough](#practical-handout-walkthrough)

## Additional practice by unit

| Unit practice | Topic | Supporting handout |
|-----|-------|------|
| [Unit 1 practice](#lab-1-eer-modeling-exercises) | Enhanced ER Modeling | [Lab Sheet PDF](/resources/advanced-db/Pratical%20Lab%20Sheet%20on%20ADBMS.pdf) |
| [Unit 2 practice](#lab-2-odl-oql) | Object/OR Database (ODL, OQL) | [Lab Sheet PDF](/resources/advanced-db/Pratical%20Lab%20Sheet%20on%20ADBMS.pdf) |
| [Unit 3 practice](#lab-3-query-optimization) | Query Optimization | [Lab Sheet PDF](/resources/advanced-db/Pratical%20Lab%20Sheet%20on%20ADBMS.pdf) |
| [Unit 4 practice](#lab-4-distributed-database) | Distributed Database | [Lab Sheet PDF](/resources/advanced-db/Pratical%20Lab%20Sheet%20on%20ADBMS.pdf) |
| [Unit 5 practice](#lab-5-advanced-models) | Advanced Models (Temporal/Spatial/NoSQL) | [Lab Sheet PDF](/resources/advanced-db/Pratical%20Lab%20Sheet%20on%20ADBMS.pdf) |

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
    attribute long student_id;
    attribute string name;
    attribute string major;
    attribute float gpa;
    relationship set<Course> enrolled_in inverse Course::students;
};

class Course (extent Courses key course_id) {
    attribute string course_id;
    attribute string title;
    attribute long credits;
    relationship Professor taught_by inverse Professor::teaches;
    relationship set<Student> students inverse Student::enrolled_in;
};

class Professor (extent Professors key emp_id) {
    attribute long emp_id;
    attribute string name;
    attribute string department;
    relationship set<Course> teaches inverse Course::taught_by;
};
```

### OQL Queries
```text
// 1. Students with GPA > 3.5
SELECT s.name FROM Students s WHERE s.gpa > 3.5

// 2. Courses taught by Prof. Smith
SELECT c.title FROM Professors p, p.teaches c WHERE p.name = "Smith"

// 3. Avg GPA per major
SELECT struct(major: major, average: avg(select x.s.gpa from x in partition)) FROM Students s GROUP BY major: s.major

// 4. Students enrolled in CS courses
SELECT s.name FROM Students s, s.enrolled_in c WHERE c.course_id LIKE "CS*"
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
5. Compare join orders using join predicates, selectivity and estimated intermediate sizes.

### Exercise: Cost Estimation
Given:
- Employee: 10,000 tuples, 100 blocks, V(dno)=10, V(ssn)=10000
- Department: 100 tuples, 10 blocks
- Project: 500 tuples, 20 blocks

Compare Employee joined to Department first with Employee joined to Project first. State your assumptions about key uniqueness, matching values, the join algorithm, and intermediate page counts. The given relation sizes alone cannot determine physical cost.

For example, before applying the salary and department-name filters, assume Department.dnumber is unique, every employee has a matching department, and each project manager references one Employee.ssn. The first join then produces 10,000 rows with Department first or 500 rows with Project first. Estimate the filters' effects and choose a join algorithm before comparing page transfers.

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

## Practical handout walkthrough

The [supplied practical handout](/resources/advanced-db/Pratical%20Lab%20Sheet%20on%20ADBMS.pdf) uses the CSC461 code and contains eight exercises. Use the following checks with the original prompts and diagrams. The practice sections above provide additional exercises.

| Handout exercise | Method and expected result |
|---|---|
| 1. EER to SQL | Identify Employee, Department and Project keys. Put the department key on the many side of WorksFor and Controls. Map WorksOn with employee and project keys plus hours. For a department manager, store the employee reference and start date on the department or in a 1:1 Manages relation. Add circular references after both tables exist where needed. |
| 2. Object database | Follow the handout's db4o Java workflow using the instructor's JAR. Construct Student or Book instances, store them in the container, commit, close and reopen before retrieving by class. Confirm identity, values, and count. db4o is a legacy product; keep the exercise in the instructor-provided environment. |
| 3. Fragmentation | Filter patients by Address = Kathmandu to obtain IDs 1 and 4 in the handout sample. Project distinct MainDisease values to obtain Gastric and Cancer. The distinct list is a derived dictionary, so a reconstructable vertical design additionally stores (ID, MainDisease) with the shared key. Include a complementary horizontal fragment if reconstructing the whole relation. |
| 4. MapReduce | Emit (normalized word, 1) for each occurrence, group equal keys and reduce by sum. Test with repeated words across splits. |
| 5. Active database | Trace stock deduction after SaleItem INSERT, audit only real student-name changes, and place a reorder when quantity crosses below 100. Use OLD.quantity ≥ 100 and NEW.quantity < 100 if exactly one order per threshold crossing is required. Account for initial values already below the threshold if the business rule covers those. |
| 6. Deductive rules | Given oversmart(hari) and child(ram,hari), applying stupid(X) from oversmart(X) yields stupid(hari). Applying naughty(X) from child(X,Y) and stupid(Y) yields naughty(ram). In the family rules, Dasarath is father of the four listed sons. The facts provide no derivation for a father of Dasarath. |
| 7. Temporal ID | Use a half-open validity period and query expired cards with valid_to ≤ CURRENT_DATE. A DML trigger does not fire as the clock passes a date. To notify on expiry without writes, run a scheduled scan and deduplicate notifications by card or version. A trigger can validate edited dates or notify on a qualifying write. |
| 8. Phrase retrieval | Normalize and tokenize each document. For “black cat”, check that a posting for cat is exactly one position after black in the same document. The sample returns Doc1 and Doc3. Boolean term intersection alone would also match a document where those terms occur apart. |

### Practical verification queries

```sql
-- Use an actual PostgreSQL table with these columns and loaded handout data.
SELECT id, name FROM patient WHERE address = 'Kathmandu' ORDER BY id;
SELECT DISTINCT main_disease FROM patient ORDER BY main_disease;

-- Review expired cards without assuming a write event occurs on expiry.
SELECT roll, name, class FROM student_id
WHERE valid_to <= CURRENT_DATE ORDER BY roll;
```

For the name-change audit in PostgreSQL, use an AFTER UPDATE row trigger with WHEN (OLD.name IS DISTINCT FROM NEW.name) and an audit function that inserts into Backup. Test a same-value update, a changed name, a multi-row update, and a rolled-back update. For stock deduction, use the worked function in [Unit 5](/advanced-db/unit-5#worked-postgresql-example-prevent-overselling) and compare before-and-after stock and sale records.

### Run a MapReduce word-count exercise

The scripts below use Hadoop Streaming's tab-delimited input between map and reduce. Use separate files named mapper.py and reducer.py. The reducer assumes equal keys arrive consecutively, which Hadoop's shuffle supplies. A local sorted pipeline gives a quick correctness check.

```python
# mapper.py
import re
import sys

for line in sys.stdin:
    for word in re.findall(r"[a-z0-9]+", line.lower()):
        print(f"{word}\t1")
```

```python
# reducer.py
from itertools import groupby
import sys

pairs = (line.rstrip("\n").split("\t", 1) for line in sys.stdin)
for key, values in groupby(pairs, key=lambda pair: pair[0]):
    print(f"{key}\t{sum(int(count) for _, count in values)}")
```

```bash
# Run in a shell with Python and sort. Example expected counts: db 2, query 1.
printf 'DB query db\n' | python3 mapper.py | sort | python3 reducer.py

# On an instructor-provided Hadoop cluster, use a fresh output path.
hadoop jar "$STREAMING_JAR" -files mapper.py,reducer.py \
    -mapper "python3 mapper.py" -reducer "python3 reducer.py" \
    -input /user/student/input -output /user/student/wordcount
hdfs dfs -cat '/user/student/wordcount/part-*'
```

Set STREAMING_JAR to the Hadoop Streaming JAR that matches the installed distribution. Put the corpus in the input directory and verify Python is available in the task environment. Compare cluster output against the local test for the same corpus. [Apache Hadoop Streaming documentation](https://hadoop.apache.org/docs/current/hadoop-streaming/HadoopStreaming.html).

## End-of-course mini project

The syllabus requires practical work across the units and a mini project. For a campus library project, submit an EER model and relational DDL, a documented object model for a publication or loan, a query tree and plan comparison, a proposed branch fragmentation and reconstruction, and a stock or audit trigger.

Add a MapReduce job that counts checkouts by category from log data. Use a small fixture with known output, record results before and after each operation, and include a failure case for each technology used. In the viva, explain which subsystem owns each invariant and where the design trades simplicity for performance.


## Practical Exam Preparation

### Practical question types

| Type | Example |
|------|---------|
| **EER Diagram** | Design for given scenario |
| **ODL/OQL** | Write schema + 3 queries |
| **Optimization** | Apply heuristic to query |
| **Fragmentation** | Horizontal/Vertical + allocation |
| **2PC/Concurrency** | Trace protocol / deadlock |
| **NoSQL** | MongoDB CRUD + aggregation |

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
