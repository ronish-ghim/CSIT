# Unit 3: Query Processing and Optimization

**CSC475 · 7 hours** · [Unit 3 lecture slides](/resources/advanced-db/Unit3_QueryProcessingAndOptimization.pptx) · [Heuristic handout](/resources/advanced-db/Heuristic%20Query%20Optimization.pdf) · [Syllabus coverage](/syllabus#csc475-advanced-database)

Unit 1 introduced tables and indexes. This unit follows a SQL query from its initial logical tree to a rewritten tree, then compares different ways of executing it.

## From SQL to execution

**Query processing** transforms a declarative statement into database operations and executes them. **Query optimization** searches equivalent strategies to find one with a low estimated cost. An **access path** describes how a plan reaches the data, such as a table scan or an index lookup. The **catalog** stores metadata such as table and column definitions. The **optimizer** selects a plan from the alternatives it considers, using estimates based on statistics and modeling assumptions. The **execution engine** runs the selected plan.

1. **Scan and parse.** Tokenize keywords, identifiers and literals, and check grammar.
2. **Bind and validate.** Resolve aliases, columns, data types and expressions against the catalog. The binder catches ambiguous column names and invalid references.
3. **Translate and rewrite.** Turn SQL into logical operations such as scan, filter, project, join, grouping and sorting. Expand views and apply safe equivalence rules.
4. **Enumerate and cost.** Consider access paths, join orders, algorithms and useful output orders.
5. **Execute.** Operators read pages, communicate or spill intermediate state as needed, and produce the result.

A **query tree** has relations at its leaves and operations at its internal nodes. A logical tree specifies relational operations. A physical plan adds access paths and algorithms, such as an index scan feeding an index nested loop.

A **query block** is one SELECT and its associated clauses. For example, SELECT name FROM employee is a block without WHERE. A block may also contain filtering, grouping, or HAVING. A nested SELECT is another block. For example, finding employees with a salary greater than the company average includes an outer employee filter and an inner aggregate that produces the average. The optimizer can translate both to extended relational algebra and decide how to combine or execute them. Grouping and aggregation are examples of operators in extended relational algebra.

The lecture separates the scanner, parser and validator from the optimizer and execution machinery. For example, SELECT e.name FROM WHERE fails the grammar check, while SELECT e.unknown FROM Employee e can be grammatical but fails name resolution. Once a plan has been chosen, the engine prepares its operators and executes them, either by interpreting the operator plan or generating executable code for some or all of it.

A query graph uses vertices for relations and edges for join predicates, helping the optimizer avoid disconnected Cartesian products when possible.

| Operator | Meaning |
|---|---|
| Selection σ | Keep rows satisfying a predicate |
| Projection π | Keep named attributes under set semantics |
| Product × | Pair every tuple of one input with every tuple of the other |
| Theta join ⋈ | Combine tuples that satisfy a join predicate |
| Grouping | Partition rows by key and compute aggregates |
| Sort | Produce a requested physical ordering |

SQL preserves duplicates unless DISTINCT or a distinct-producing operation is used. Pure relational algebra uses sets. In translations, say whether projection is bag-preserving or use DISTINCT where set semantics are intended.

## Heuristic optimization and worked query tree

A **heuristic** is a rule of thumb for finding a promising plan. A rewrite must first preserve the answer. Here the goal is to find distinct names of CS employees assigned to a project named AI.

| Relation | Columns used | Sample rows |
|---|---|---|
| Employee | emp_id, name, dept | (1, Mira, CS), (2, Arun, EE), (3, Isha, CS) |
| WorksOn | emp_id, proj_id | (1, 10), (2, 10), (3, 20) |
| Project | proj_id, name | (10, AI), (20, Networks) |

WorksOn links employees to projects. The query returns Mira: Arun works on AI but is in EE, while Isha is in CS but works on Networks.


```sql
SELECT DISTINCT e.name
FROM employee e
JOIN works_on w ON w.emp_id = e.emp_id
JOIN project p ON p.proj_id = w.proj_id
WHERE e.dept = 'CS' AND p.name = 'AI';
```

### Initial tree: combine, filter, and project

This canonical tree translates the example into a Cartesian product, a selection, and a final projection. The selection contains both join conditions and both local filters. A **local filter** references only one relation. The tree describes the result even though a DBMS need not actually build the full Cartesian product.

```mermaid
flowchart TD
    A["Keep e.name and remove duplicates"] --> B["Filter using both join conditions and both local filters"]
    B --> C["Cartesian product"]
    C --> D["Employee × WorksOn"]
    C --> E["Project"]
    D --> F["Employee"]
    D --> G["WorksOn"]
```

### Rewrite the tree

1. **Push selections down.** Apply e.dept = 'CS' at Employee and p.name = 'AI' at Project. Each filter can run without reading the other relations.
2. **Replace product plus filter with joins.** Use w.proj_id = p.proj_id and w.emp_id = e.emp_id as join conditions. Join the selected projects to their assignments, then join those assignments to the filtered employees.
3. **Push projections down.** Keep only the columns needed by a later filter, join, or output. A filter's column can be dropped once the filter has run. Early SQL projections here preserve multiplicity. The final DISTINCT still removes repeated names from the answer.

| Input | Read or filter using | Keep after the local filter | Why keep it |
|---|---|---|---|
| Employee | emp_id, name, dept | emp_id, name | The final join needs emp_id. The output needs name. |
| WorksOn | emp_id, proj_id | emp_id, proj_id | The two joins use these keys. After the project join, carry only emp_id forward. |
| Project | proj_id, name | proj_id | The project join needs proj_id. The project name has already served its filter. |

Employee.name and Project.name are separate columns. The last step returns the employee name.

```mermaid
flowchart TD
    A["Keep e.name and remove duplicates"] --> B["Join on e.emp_id = w.emp_id"]
    B --> E1["Keep e.emp_id and e.name"]
    E1 --> E2["Filter e.dept = CS"]
    E2 --> E3["Employee"]
    B --> W1["Keep w.emp_id"]
    W1 --> W2["Join on w.proj_id = p.proj_id"]
    W2 --> W3["Keep w.emp_id and w.proj_id"]
    W3 --> W4["WorksOn"]
    W2 --> P1["Keep p.proj_id"]
    P1 --> P2["Filter p.name = AI"]
    P2 --> P3["Project"]
```

**Trace the sample.** Project 10 survives the name filter and matches assignments (1, 10) and (2, 10). Both employee IDs reach the last join. Only ID 1 matches the filtered Employee rows, so the final result is Mira. If Mira had two qualifying assignments, both could survive the early projections and joins before the final DISTINCT produced her name once.

| Rewrite | Validity condition |
|---|---|
| Split or reorder selections | Predicates form a conjunction of compatible expressions |
| Push a selection below an inner join | Predicate references only the target input |
| Push projection | Retain all later join, filter, grouping, ordering and output columns, with duplicate semantics preserved |
| Collapse consecutive projections | Outer projected attributes are contained in the inner set |
| Replace filter over product by theta join | Predicate relates the two inputs |
| Reorder inner joins | Preserve all predicates and dependencies |

The inner-join rewrite above uses the same predicates throughout. A LEFT JOIN has an extra rule: it keeps every left row, filling missing right columns with NULL. That makes the placement of a right-side predicate important.

### Why outer joins need care

Use Employee rows Mira (1) and Isha (3) and the same WorksOn sample above. To keep both employees but show assignments only to project 10, put the project condition in ON.

```sql
SELECT e.name, w.proj_id
FROM employee e
LEFT JOIN works_on w
    ON w.emp_id = e.emp_id AND w.proj_id = 10
WHERE e.emp_id IN (1, 3)
ORDER BY e.emp_id;
```

The results are (Mira, 10) and (Isha, NULL). Isha has an assignment to project 20, but the ON condition excludes that assignment. The LEFT JOIN still preserves her employee row.

If you instead join on employee ID alone and add AND w.proj_id = 10 to WHERE, Isha's row is filtered out. WHERE runs on the joined results and keeps only rows where its condition is true. A NULL comparison would also fail to pass that filter.

### SQL choices that can reduce work

The lecture's query-writing examples illustrate how SQL can expose opportunities to the optimizer. Preserve the intended result before changing a predicate:

- **Select only needed columns.** SELECT e.name can move less data than SELECT e.*. It can also let an index supply the requested columns in some plans. A table scan may still have to read the same data pages.
- **Check the meaning of a suggested predicate.** If ages 9, 10 and 11 are present, age > 10 matches only 11, while age <> 10 matches 9 and 11. Replacing one with the other changes the answer unless the data constraints make them equivalent.
- **Use WHERE for row conditions and HAVING for group conditions.** For example, restrict to CS employees before grouping, then keep project groups with at least two assignments.

```sql
SELECT w.proj_id, COUNT(*) AS assignments
FROM employee e JOIN works_on w ON w.emp_id = e.emp_id
WHERE e.dept = 'CS'
GROUP BY w.proj_id
HAVING COUNT(*) >= 2;
```

With the sample rows above, Mira and Isha are CS employees, but they belong to different project groups. Each group has one assignment, so the query returns no groups. Adding another CS employee assigned to project 10 would make that group's count reach two.

For the lecture's Aquarius example, apply the same rewrites to the project name and the employee birth-date filter. The [heuristic guide](/advanced-db/heuristic-optimization#apply-the-lecture-handout-example) identifies the keys to keep through the joins.

## Cost estimation and plan choice

- **Selectivity** is the fraction of input tuples expected to pass a predicate.
- **Cardinality** is the number of rows in a relation or an operator result. **Estimated cardinality** is the optimizer’s prediction. **Actual cardinality** is the number of rows produced when the operation runs.

Use $N(R)$ for the number of rows in R, $B(R)$ for the number of pages, and $V(R,A)$ for the number of distinct non-null values of A in R. Multiply input cardinality by filter selectivity to estimate the output row count. Reducing row width can shrink intermediate data even when a table scan still reads the same pages. A cost model can account for page transfers, seeks, CPU, spills and network transfer.

### Equality selectivity

**Assumptions.** Value c is present, frequencies are uniform, and the column has no nulls.

$$
s_{A=c}\approx\frac{1}{V(R,A)}
$$

### Range selectivity

**Assumptions.** Value c lies inside the bounds of a continuous uniform distribution.

$$
s_{A>c}\approx\frac{\max(A)-c}{\max(A)-\min(A)}
$$

For 10,000 employees with salaries modeled as uniformly distributed between Rs 20,000 and Rs 80,000, a threshold of Rs 74,000 gives a selectivity of 0.10 and an estimated 1,000 matching rows. Handle a constant column, an out-of-range c, nulls and integer boundary effects separately. For combined filters, multiply selectivities only under an independence assumption. City and province, for example, can be strongly correlated.

### Equijoin cardinality

**Assumptions.** The condition is R.A = S.B. Frequencies are uniform, there are no nulls, and the smaller value domain is contained in the larger one.

$$
N(R\bowtie_{A=B}S)\approx
\frac{N(R)\times N(S)}{\max\!\bigl(V(R,A),V(S,B)\bigr)}
$$

For the worked query's scaled dataset, assume every project has ten assignments: 5,000 WorksOn rows cover all 500 Project IDs. Filtering Project to one AI project leaves one row and one distinct project ID. Under these assumptions the join estimate is:

$$
\frac{5{,}000\times1}{\max(500,1)}=10\ \text{rows}
$$

Before filtering Project, the same join returns 5,000 rows. Each non-null WorksOn foreign key references one existing Project key.

Histograms model value ranges, frequent-value statistics model skew, and multi-column statistics help with correlations. If Employee has 10,000 rows, 20 departments and uniformly distributed values, dept = CS estimates 500 rows. If 10% of employees exceed the salary threshold and salary is treated as independent of department, the combined estimate is 50 rows.

If CS salaries differ systematically, actual cardinality can depart from that estimate and change the preferred join algorithm.

### Access paths and join algorithms

- **Nested loop** uses one input to drive repeated access to the other.
  - **Outer input:** Supplies the current row or batch.
  - **Inner input:** Is scanned or probed for that outer row or batch.
  - **Buffer allocation:** In block nested loop, with M buffers of one page each, reserve one for the inner scan and one for output. The remaining M − 2 hold outer pages.

- **Hash join** matches keys using a hash table.
  - **Build:** Load one input into the hash table.
  - **Probe:** Use the other input's keys to look up matches.
- **Sort-merge join** traverses two sorted inputs together and matches groups of equal keys.

The estimates include base input pages and any specified temporary I/O. They exclude writing the final output.

| Algorithm | How it works | Estimated page transfers and use |
|---|---|---|
| Tuple nested loop | Scan S for every tuple of R | B(R) + N(R) × B(S). Supports arbitrary predicates. |
| Block nested loop | Read up to M − 2 outer pages at once and rescan inner | B(R) + ceil(B(R)/(M − 2)) × B(S), for M ≥ 3. Compare both orientations. |
| Index nested loop | Probe an index on the inner relation for each outer tuple | B(R) + N(R) × average probe and matching page fetches. Attractive for small outer results and selective lookup. |
| In-memory hash join | Build a hash table on smaller input and probe using the other | B(R) + B(S) if the build fits. Handles equijoins and must check full key equality after hashing. |
| Grace hash join | Partition both inputs on join key, then build and probe corresponding partitions | 3 × (B(R) + B(S)) for one partition pass. Read/write once to partition, then read to join. Further partitioning may be needed under skew. |
| Sort-merge join | Sort both inputs by join key and merge matching runs | Sort costs plus B(R) + B(S) if materialized separately and matching runs can be handled without extra I/O. Existing order or pipelining saves work. |

**Worked comparison.** Let R have 1,000 pages, S have 500, and M = 50. There are 48 outer buffers. Round up the number of outer batches because even a partly filled last batch requires an inner scan.

**Block nested loop with R as the outer relation:**

$$
1{,}000+\left\lceil\frac{1{,}000}{48}\right\rceil\times500=11{,}500
$$

**Block nested loop with S as the outer relation:**

$$
500+\left\lceil\frac{500}{48}\right\rceil\times1{,}000=11{,}500.
$$

**Grace hash join.** Read the two inputs, write their partitions, and then read those partitions to join them. If the build partitions fit, this gives:

$$
3\times(1{,}000+500)=4{,}500
$$

For unsorted inputs, a two-pass external sort first reads 50-page batches, sorts each in memory, and writes the sorted batches as runs. That creates 20 runs for R and 10 for S. The second pass merges the runs of each relation. If both sorts are materialized, each input is read and written twice, then reread for the join, yielding 7,500 transfers. Already sorted inputs can reduce the merge cost to about 1,500.

Output costs, skew, caching and CPU can change the decision.

### Compare two physical plans for the same query

The three-row sample shows the answer. Use this separate, larger dataset to estimate execution costs. The logical query and its filters are the same.

| Relation | Rows | Data pages | Working assumption |
|---|---:|---:|---|
| Project | 500 | 10 | A sequential scan finds one project with name AI. |
| WorksOn | 5,000 | 50 | There are 10 assignments for each project. An index on proj_id retrieves the 10 AI assignments for an estimated three page transfers, including index and row access. |
| Employee | 10,000 | 100 | emp_id has a primary-key index. Each probe and row fetch together cost an estimated three page transfers. Apply the CS filter to the fetched row. |

All these costs are assumptions for a page-transfer exercise, not measured PostgreSQL costs. Assume the hash tables fit in memory, ignore caching and CPU differences, and assume the final DISTINCT fits in memory with no extra temporary I/O. Both plans use the same join conditions and return the same distinct names.

| Operation | Plan A — sequential scans and hash joins | Plan B — index nested loops |
|---|---|---|
| Find AI projects | Scan Project and filter to one project. | Scan Project and filter to one project. |
| Find assignments | Scan WorksOn and hash-match against the filtered project. Produce 10 assignments. | For that project, use the WorksOn.proj_id index and fetch its 10 assignments. |
| Find CS employees | Scan Employee, filter CS, and hash-join on emp_id. | Probe Employee.emp_id once per assignment. Keep fetched employees in CS. |
| Return names | Project e.name and apply DISTINCT. | Project e.name and apply DISTINCT. |

$$
\begin{aligned}
\text{Plan A} &= 10+50+100=160\ \text{page transfers} \\
\text{Plan B} &= 10+3+10\times3=43\ \text{page transfers}
\end{aligned}
$$

**Choice:** Prefer Plan B under these assumptions. Selective project filtering gives it only 10 employee probes. If the name filter selects more projects, or if AI has many more assignments than estimated, the probes and row fetches grow. The scans in Plan A may then do less work. The DBMS can also consider other plans, including different scan methods and join orders.

#### Read the plan produced by PostgreSQL

Run EXPLAIN on the same SELECT with the earlier expected tables and columns. Use ANALYZE when you want to execute the query and compare estimates with observed results.

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT DISTINCT e.name
FROM employee e
JOIN works_on w ON w.emp_id = e.emp_id
JOIN project p ON p.proj_id = w.proj_id
WHERE e.dept = 'CS' AND p.name = 'AI';
```

- **Scan and join nodes:** Read upward from the inputs. Check how Project is filtered, how WorksOn is matched, and whether Employee is scanned or probed. A Sort with Unique or a hash-based aggregate can implement the final DISTINCT.
- **Estimated versus actual rows:** For example, if the assignment lookup estimates 10 rows and reports 30 actual rows with one loop, it produced three times the estimate. A following nested loop may need many more employee probes than expected. With multiple loops, actual rows at a node are reported per loop on average.
- **Buffers and cost:** Buffer hits are pages served from the shared cache; reads are buffers read into it. PostgreSQL's estimated cost units are not the page-transfer totals in the classroom calculation. The observed plan and its measurements depend on local data, indexes, statistics, and configuration.

[PostgreSQL guide to reading EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html).

### Join enumeration and execution

- **Dynamic programming** reuses plans for smaller relation sets when constructing plans for larger ones.
  - **Starting point:** System R-style enumeration considers candidate scans of individual relations.
  - **Build step:** Add a relation to generate plans for larger subsets.
  - **What to retain:** Keep cheap alternatives for each subset and useful output ordering. An interesting order can save a later merge or sort.

A **left-deep** tree joins the growing intermediate result with one base relation at a time.

A **bushy** tree can join two independently computed intermediates. Counting ordered labeled alternatives with distinct relations gives n! left-deep orders under a fixed left-deep shape and n! × Catalan(n−1) for all plane binary shapes, counting mirrored trees separately. For three inputs those counts are 6 and 12. Search growth motivates pruning and heuristics for large queries.

A **pipelined** operator sends rows directly to its parent. **Materialization** stores an intermediate result for reuse or because an operation must complete substantial work first. Sort and hash build typically need buffering. A **materialized view** persists a query result beyond one execution. It can accelerate a dashboard, at the cost of storage and refresh work.

Readers may observe stale data between refreshes.

```sql
-- Employee also has a numeric salary column in this example.
CREATE MATERIALIZED VIEW dept_salary_summary AS
SELECT dept, AVG(salary) AS avg_salary, COUNT(*) AS employee_count
FROM employee GROUP BY dept;

REFRESH MATERIALIZED VIEW dept_salary_summary;

SELECT dept, avg_salary, employee_count
FROM dept_salary_summary
WHERE dept = 'CS';
```

This query reads the stored summary. It is a separate example from the employee-project plan comparison.

## Worked examples: SQL, relational algebra, and query trees

In both examples, read the tree from the bottom up. A selection ($\sigma$) filters rows, a join ($\bowtie$) matches rows from two inputs, and a projection ($\pi$) keeps the listed columns. Classical relational algebra uses sets, so the final projection removes duplicates. The SQL examples use `DISTINCT` to match that behavior.

### Example 1: Stafford projects and their department managers

Find the project number, controlling department number, manager's last name, address, and birth date for each project located in Stafford. `P.Dnum` identifies the controlling department. `D.Mgr_ssn` identifies that department's manager in `EMPLOYEE`.

```sql
SELECT DISTINCT P.Pnumber, P.Dnum, E.Lname, E.Address, E.Bdate
FROM PROJECT AS P
JOIN DEPARTMENT AS D ON P.Dnum = D.Dnumber
JOIN EMPLOYEE AS E ON D.Mgr_ssn = E.Ssn
WHERE P.Plocation = 'Stafford';
```

In the algebra, $P$, $D$, and $E$ denote the three aliased input relations. The parentheses show which join is evaluated first in this tree.

$$
\begin{aligned}
\pi_{P.\mathrm{Pnumber},\,P.\mathrm{Dnum},\,E.\mathrm{Lname},\,E.\mathrm{Address},\,E.\mathrm{Bdate}}\Bigl(
  &\bigl(\sigma_{P.\mathrm{Plocation}=\text{'Stafford'}}(P)
    \bowtie_{P.\mathrm{Dnum}=D.\mathrm{Dnumber}} D\bigr)\\
  &\bowtie_{D.\mathrm{Mgr\_ssn}=E.\mathrm{Ssn}} E
\Bigr)
\end{aligned}
$$

```mermaid
flowchart TD
    A["Project P.Pnumber, P.Dnum, E.Lname, E.Address, E.Bdate"] --> B["Join on D.Mgr_ssn = E.Ssn"]
    B --> C["Join on P.Dnum = D.Dnumber"]
    B --> E["EMPLOYEE AS E"]
    C --> S["Select P.Plocation = Stafford"]
    C --> D["DEPARTMENT AS D"]
    S --> P["PROJECT AS P"]
```

1. **Select the Stafford projects.** Suppose project 12 is in Stafford and project 15 is in Houston. Only project 12 reaches the first join.
2. **Find the controlling department.** If project 12 has `Dnum = 5`, it matches department 5. Suppose that department's `Mgr_ssn` is 101.
3. **Find the manager and project the result.** If employee 101 is Shah, the output is one row, shown below. The join follows the department's manager key, so it returns the manager even if that employee has no assignment to project 12.

| Pnumber | Dnum | Lname | Address | Bdate |
|---|---|---|---|---|
| 12 | 5 | Shah | 10 Oak Street | 1980-04-15 |

### Example 2: Students who passed a database course

Suppose `STUDENT(StudentID, StudentName)` stores students, `ENROLLMENT(StudentID, CourseID, Grade)` stores grades, and `COURSE(CourseID, Title, Subject)` stores courses. Find student names and course titles for database enrollments with a grade of at least 50.

```sql
SELECT DISTINCT S.StudentName, C.Title
FROM STUDENT AS S
JOIN ENROLLMENT AS N ON S.StudentID = N.StudentID
JOIN COURSE AS C ON N.CourseID = C.CourseID
WHERE N.Grade >= 50 AND C.Subject = 'Database';
```

Use $N'$ and $C'$ for the filtered and narrowed inputs. Each filter runs before its filter column is dropped. The early projections in this set-algebra expression keep all keys required by the joins.

$$
\begin{aligned}
N' &= \pi_{N.\mathrm{StudentID},\,N.\mathrm{CourseID}}
       \bigl(\sigma_{N.\mathrm{Grade}\ge 50}(N)\bigr)\\
C' &= \pi_{C.\mathrm{CourseID},\,C.\mathrm{Title}}
       \bigl(\sigma_{C.\mathrm{Subject}=\text{'Database'}}(C)\bigr)
\end{aligned}
$$

$$
\pi_{S.\mathrm{StudentName},\,C.\mathrm{Title}}
\bigl(S \bowtie_{S.\mathrm{StudentID}=N.\mathrm{StudentID}}
      (N' \bowtie_{N.\mathrm{CourseID}=C.\mathrm{CourseID}} C')\bigr)
$$

```mermaid
flowchart TD
    A["Project S.StudentName, C.Title"] --> B["Join on S.StudentID = N.StudentID"]
    B --> S["STUDENT AS S"]
    B --> J["Join on N.CourseID = C.CourseID"]
    J --> NP["Project N.StudentID, N.CourseID"]
    J --> CP["Project C.CourseID, C.Title"]
    NP --> NF["Select N.Grade >= 50"]
    CP --> CF["Select C.Subject = Database"]
    NF --> N["ENROLLMENT AS N"]
    CF --> C["COURSE AS C"]
```

**Trace the rows.** Mira (student 1) scores 68 in Query Optimization (course 20, Database) and 90 in Routing (course 30, Networks). Arun (student 2) scores 42 in Query Optimization. The grade filter removes Arun's enrollment. Mira's Routing enrollment clears the grade filter but finds no match among the database courses. The surviving enrollment joins to Mira's student row and yields **(Mira, Query Optimization)**.

**Exam check.** Why can `Grade` and `Subject` be dropped before the joins? Both filters have already run. `N.CourseID` and `C.CourseID` must reach the first join, and `N.StudentID` must reach the second. Dropping any of these keys too early makes its join condition impossible to evaluate.

## Exam practice

- **Short answer:** Define a logical query tree, physical plan, selectivity, and an interesting order, giving one example of each.
- **Long answer:** Draw the initial and transformed trees for R.a = S.a AND S.b = T.b AND R.c > 10. Push R.c > 10 to R, replace products with joins, and justify a join order using estimated cardinalities.
- **Numerical:** For 10,000 rows uniformly distributed over ages 18–65, the continuous estimate for age > 30 is 35/47, or about 7,447 rows. For equally probable integer ages, there are 35 qualifying ages of 48, giving about 7,292. State the model.
- **Conceptual:** Explain how stale statistics, skew, and a useful ordering can each change the best estimated plan.
- **Debugging:** Explain why projecting out WorksOn.proj_id before its join breaks the example, and why a projection that removes duplicates can change COUNT.

[Detailed heuristic walkthrough](/advanced-db/heuristic-optimization) · [Database System Concepts companion material, chapters 15–16](https://www.db-book.com/slides-dir/) · [Unit 4](/advanced-db/unit-4).

## Past-year and model-set questions

Questions are grouped by topic. The labels identify their original paper and question number. Repeated prompts share one answer, and parts spanning different units appear under their respective topics. Select a question to reveal its answer.

### Query processing stages and relational algebra

**2080 Q7 · 2079 Q7 · 2082 Q1 (translation part)**

::: details Explain query processing, distinguish it from optimization, and explain why SQL is translated into relational algebra.

**Query processing** covers the path from a submitted statement to its result. **Query optimization** is the stage that searches for an efficient equivalent plan.

1. **Parse and validate.** Check syntax, resolve tables and columns, and verify types.
2. **Translate.** Form a logical tree of operations such as selection, projection and join. The tree exposes predicates, required columns and operator dependencies.
3. **Rewrite and optimize.** Apply valid equivalences and choose physical access paths, join order and algorithms with estimated costs.
4. **Execute.** Run the physical operators and return the results.

For example, a SQL WHERE clause on a single table becomes a selection node. Its position is explicit and an optimizer can move it below an inner join when it references just one input. The logical representation supports such transformations while retaining the required SQL semantics, including duplicates and NULL handling.

**Example translation.** The SQL query below asks for distinct names of employees in Computing. Selection tests the department, and projection keeps names.

```sql
SELECT DISTINCT Name
FROM Employee
WHERE Dept = 'Computing';
```

$$
\pi_{\mathrm{Name}}\bigl(\sigma_{\mathrm{Dept}=\text{'Computing'}}(\mathrm{Employee})\bigr)
$$

The logical plan describes the operations and their dependencies. A physical plan can implement the selection by scanning all Employee pages or by using a suitable department index, depending on estimated cost. DISTINCT aligns this example with set projection.

:::

### Query trees

**Model Set Q7 · 2081 Q7**

::: details What is a query tree, and why is it used?

A **query tree** depicts how operators consume their inputs. Leaves are input relations or their physical access operators, internal nodes apply operations, and the root produces the final answer. The optimizer can identify filters to push down, compare join orders and annotate nodes with cardinality estimates. A physical tree records concrete scans and join algorithms for the executor.

For example, to return names of employees in Computing, start at Employee, filter Dept = 'Computing', then project Name. The filter must see Dept even though the output contains only Name.

```mermaid
flowchart TD
    P["Project Name and remove duplicates"] --> S["Select Dept = Computing"]
    S --> E["Employee"]
```

Read the tree from the leaves toward the root. If Employee contains (Mira, Computing), (Arun, Finance) and (Nima, Computing), selection keeps the first and third rows. Projection returns Mira and Nima. The tree exposes why Dept must survive until the selection and lets the optimizer compare alternative implementations of that node.

:::

### Heuristic optimization and its main rules

**2082 Q1 (heuristics part) · 2081 Q2 · 2080 Q8 · Model Set Q3 (need for optimization)**

::: details Why optimize queries? Explain the main heuristics with an example.

Equivalent plans can require very different amounts of I/O, CPU, memory and intermediate storage. **Heuristic optimization** applies rules that usually reduce work while preserving the query result.

Suppose Employee E joins Department D on E.DeptID = D.DeptID, with E.Status = 'Active' and output E.Name and D.Name. A canonical tree combines E and D, applies all predicates, and then projects the names. Rewrite it in this order.

1. Split the conjunction into the local status filter and the join predicate. Apply the status filter directly to Employee.
2. Replace the Cartesian product and matching predicate with an inner equijoin. For longer inner-join chains, consider joining highly selective inputs early.
3. After filtering, carry only E.Name and E.DeptID on the Employee side. Keep D.DeptID and D.Name on the Department side. At the root keep the two names. Preserve SQL row multiplicity unless the query calls for DISTINCT.

The selection reduces row count and the projections reduce row width. The join keys must remain until they are used.

**Worked logical rewrite.** Use DISTINCT so the SQL follows classical set projection.

```sql
SELECT DISTINCT E.Name AS EmployeeName, D.Name AS DepartmentName
FROM Employee AS E
JOIN Department AS D ON E.DeptID = D.DeptID
WHERE E.Status = 'Active';
```

```mermaid
flowchart TD
    P["Project employee and department names"] --> J["Join E.DeptID = D.DeptID"]
    J --> PE["Keep E.Name and E.DeptID"]
    J --> PD["Keep D.Name and D.DeptID"]
    PE --> S["Select Active employees"]
    S --> E["Employee"]
    PD --> D["Department"]
```

If Employee has 10,000 rows and 500 are active, the local filter leaves 500 Employee rows to join. This comparison explains the logical benefit of pushdown. The optimizer still has to choose how to access Employee and which join algorithm to run. The same selection rule cannot be applied blindly to outer joins, where unmatched rows and NULLs can change the result.

:::

### Heuristic versus cost-based optimization and plan choices

**Model Set Q3 · 2082 Q5 (optimization part) · 2079 Q8**

::: details Compare heuristic and cost-based optimization, and illustrate physical plan choices.

| Approach | Basis | Limitation |
|---|---|---|
| Heuristic | Equivalence and rules of thumb, such as applying local filters early | A useful rule can be less effective for a particular data distribution or access path. |
| Cost-based | Estimates of rows, I/O, CPU and other resource use from statistics and available operators | Stale statistics, skew or a restricted search can lead to poor estimates or choices. |

For Employee joined to Department, one plan scans and filters Employee, then probes a Department key index for each surviving row. Another scans both inputs, builds a hash table on Department and probes it with matching Employee rows. An index nested-loop join can be attractive for a small outer input. If many employees qualify and separate index probes are expensive, a hash join can be preferable for the equijoin if memory is adequate. Optimizers often use rule-based rewrites and cost comparisons together.

**Worked comparison under a page-I/O model.** Suppose both plans share the Employee scan and filter. An indexed probe for an employee's department costs three page reads on average. Scanning Department costs 120 pages, and a hash table on it fits in memory. Ignore CPU and cache reuse for this comparison.

$$
\mathrm{Index\ nested\ loop}=3n,
\qquad
\mathrm{In\!-\!memory\ hash\ join}=120
$$

With 20 qualifying employees, the index plan costs 60 additional page reads, compared with 120 for hashing. With 100 qualifying employees, the comparison is 300 versus 120, favoring hashing. They tie at 40 rows under the stated assumptions. The optimizer uses cardinality estimates to make this comparison before execution. Actual costs can differ with caching, skew, memory and shared index pages.

:::
