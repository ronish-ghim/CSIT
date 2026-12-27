# Unit 3: Query Processing and Optimization

**CSC475 · 7 hours** · [Unit 3 lecture slides](/resources/advanced-db/Unit3_QueryProcessingAndOptimization.pptx) · [Heuristic handout](/resources/advanced-db/Heuristic%20Query%20Optimization.pdf) · [Syllabus coverage](/syllabus#csc475-advanced-database)

Unit 1 introduced tables and indexes. This unit follows a SQL query from its initial logical tree to a rewritten tree, then compares different ways of executing it.

## From SQL to execution

**Query processing** transforms a declarative statement into database operations and executes them. **Query optimization** searches equivalent strategies to find one with a low estimated cost. An **access path** describes how a plan reaches the data, such as a table scan or an index lookup. The **catalog** stores metadata such as table and column definitions. The execution engine can only choose among plans considered by the optimizer, and its estimates depend on statistics and modeling assumptions.

1. **Scan and parse.** Tokenize keywords, identifiers and literals, and check grammar.
2. **Bind and validate.** Resolve aliases, columns, data types and expressions against the catalog. The binder catches ambiguous column names and invalid references.
3. **Translate and rewrite.** Turn SQL into logical operations such as scan, filter, project, join, grouping and sorting. Expand views and apply safe equivalence rules.
4. **Enumerate and cost.** Consider access paths, join orders, algorithms and useful output orders.
5. **Execute.** Operators read pages, communicate or spill intermediate state as needed, and produce the result.

A **query tree** has relations at its leaves and operations at its internal nodes. A logical tree specifies relational operations. A physical plan adds access paths and algorithms, such as an index scan feeding an index nested loop.

A **query block** is a SELECT-FROM-WHERE unit, optionally with grouping and HAVING. A nested SELECT is another block. For example, finding employees with a salary greater than the company average includes an outer employee filter and an inner aggregate that produces the average. The optimizer can translate both to extended relational algebra and decide how to combine or execute them. Grouping and aggregation are examples of operators in extended relational algebra.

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

The initial tree shows where the two join predicates and two filters start before the rewrite.

```mermaid
flowchart TD
    A["Project distinct employee names"] --> B["Select using both join predicates and filters"]
    B --> C["Cartesian product"]
    C --> D["Employee × WorksOn"]
    C --> E["Project"]
    D --> F["Employee"]
    D --> G["WorksOn"]
```

1. Start with a projection over a selection on Employee × WorksOn × Project. Put both join conditions and both filters in the selection.
2. Split the conjunction. Move e.dept = CS to Employee and p.name = AI to Project.
3. Replace product plus applicable two-input predicates with joins. Keep WorksOn.emp_id and WorksOn.proj_id for the joins. Keep Employee.name for the final projection.
4. If a single AI project survives and has few assignments, join filtered Project to WorksOn first. Join the resulting assignments to filtered Employee and project names. Assess selectivity, fan-out and indexes before committing to this order.

```mermaid
flowchart TD
    A["Project distinct employee names"] --> B["Join on employee ID"]
    B --> C["Filter department = CS"]
    C --> D["Employee"]
    B --> E["Join on project ID"]
    E --> F["WorksOn"]
    E --> G["Filter name = AI"]
    G --> H["Project"]
```

Read the rewritten tree from its leaves upward:

1. Filtering Project by name keeps project 10. Its join to WorksOn keeps assignments (1, 10) and (2, 10).
2. Filtering Employee by department keeps Mira and Isha. Joining on employee ID then keeps Mira.
3. Project the name and apply DISTINCT as requested.

The initial and rewritten trees return the same answer. Statistics on the full tables determine how much work the rewrite saves.

| Rewrite | Validity condition |
|---|---|
| Split or reorder selections | Predicates form a conjunction of compatible expressions |
| Push a selection below an inner join | Predicate references only the target input |
| Push projection | Retain all later join, filter, grouping, ordering and output columns, with duplicate semantics preserved |
| Collapse consecutive projections | Outer projected attributes are contained in the inner set |
| Replace filter over product by theta join | Predicate relates the two inputs |
| Reorder inner joins | Preserve all predicates and dependencies |

Suppose Projects has 500 rows, each with 10 assignment rows, and one AI project is selected. Its join with WorksOn produces 10 rows under the assumed uniform assignment counts. Joining the full WorksOn to Project first produces 5,000. An outer join can change meaning if a filter is pushed to the nullable side incorrectly.

HAVING can be moved to WHERE only when the transformed predicate has the same semantics, such as a suitable condition over grouping keys. A date predicate written as a half-open range can use a conventional index more readily than applying a function to each date unless an appropriate expression index exists. Verify using a plan.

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
- **Cardinality** is the estimated row count after an operation.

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

Handle a constant column, an out-of-range c, nulls and integer boundary effects separately. For combined filters, multiply selectivities only under an independence assumption. City and province, for example, can be strongly correlated.

### Equijoin cardinality

**Assumptions.** The condition is R.A = S.B. Frequencies are uniform, there are no nulls, and the smaller value domain is contained in the larger one.

$$
N(R\bowtie_{A=B}S)\approx
\frac{N(R)\times N(S)}{\max\!\bigl(V(R,A),V(S,B)\bigr)}
$$

A non-null foreign key referencing a unique key gives one match per referencing row when the referenced rows are present.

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

EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM employee WHERE dept = 'CS';
```

In PostgreSQL, EXPLAIN ANALYZE executes its statement. Read estimated and actual rows, loops, scan type and buffers. A sequential scan can beat an index when a predicate returns much of the relation. A large estimate error can lead to excessive nested-loop probes or an undersized memory plan.

## Exam practice

- **Short answer:** Define a logical query tree, physical plan, selectivity, and an interesting order, giving one example of each.
- **Long answer:** Draw the initial and transformed trees for R.a = S.a AND S.b = T.b AND R.c > 10. Push R.c > 10 to R, replace products with joins, and justify a join order using estimated cardinalities.
- **Numerical:** For 10,000 rows uniformly distributed over ages 18–65, the continuous estimate for age > 30 is 35/47, or about 7,447 rows. For equally probable integer ages, there are 35 qualifying ages of 48, giving about 7,292. State the model.
- **Conceptual:** Explain how stale statistics, skew, and a useful ordering can each change the best estimated plan.
- **Debugging:** Explain why projecting out WorksOn.proj_id before its join breaks the example, and why a projection that removes duplicates can change COUNT.

[Detailed heuristic walkthrough](/advanced-db/heuristic-optimization) · [Database System Concepts companion material, chapters 15–16](https://www.db-book.com/slides-dir/) · [Unit 4](/advanced-db/unit-4).
