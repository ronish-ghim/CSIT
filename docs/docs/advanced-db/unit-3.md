# Unit 3: Query Processing & Optimization

**Course:** Advanced Database  
**Priority:** Very High  
**Source:** `Unit3_QueryProcessingAndOptimization.pptx`, `Heuristic Query Optimization.pdf`

---

## Overview

Query processing transforms a high-level query (SQL) into an efficient execution plan. Optimization chooses the best plan among alternatives.

---

## Query Processing Steps

```
SQL Query
    ↓
Parsing & Translation (Parser)
    ↓
Logical Query Plan (Relational Algebra)
    ↓
Optimization (Logical + Physical)
    ↓
Physical Query Plan (Execution Plan)
    ↓
Execution Engine
    ↓
Result
```

### 1. Parsing & Translation
- **Syntax check** - Valid SQL?
- **Semantic check** - Tables/columns exist?
- **Parse tree** → **Relational Algebra Expression**

### 2. Logical Optimization (Heuristic)
- Apply equivalence rules regardless of cost
- **Goal:** Reduce intermediate result sizes early

### 3. Physical Optimization (Cost-Based)
- Estimate cost of each physical plan
- **Goal:** Choose minimum cost plan

---

## Heuristic Optimization Rules

### Core Equivalence Rules

| Rule | Transformation | Benefit |
|------|----------------|---------|
| **σ Pushdown** | $\sigma(R \bowtie S) \to \sigma(R) \bowtie S$ | Reduce rows early |
| **π Pushdown** | $\pi(R \bowtie S) \to \pi(R) \bowtie \pi(S)$ | Reduce columns early |
| **Join Commutativity** | $R \bowtie S = S \bowtie R$ | Choose better join order |
| **Join Associativity** | $(R \bowtie S) \bowtie T = R \bowtie (S \bowtie T)$ | Reorder for smaller intermediates |
| **Selection Splitting** | $\sigma_{A \land B}(R) = \sigma_A(\sigma_B(R))$ | Push individual conditions |
| **Projection Splitting** | $\pi_{A,B}(R) = \pi_A(\pi_B(R))$ | Remove unused columns early |

### Heuristic Optimization Algorithm

1. Decompose conjunctive selections: $\sigma_{\theta_1 \land \theta_2}(R) \to \sigma_{\theta_1}(\sigma_{\theta_2}(R))$
2. Push selections down: Move $\sigma$ as close to leaves as possible
3. Push projections down: Move $\pi$ as close to leaves as possible
4. Combine selections with Cartesian product: $\sigma(R \times S) \to R \bowtie S$
5. Reorder joins: Join smaller relations first
6. Eliminate redundant operations

---

## Example: Heuristic Optimization

**Query:** Find names of employees in 'CS' department working on 'AI' project

```sql
SELECT E.name
FROM Employee E, Works_On W, Project P
WHERE E.emp_id = W.emp_id
  AND W.proj_id = P.proj_id
  AND E.dept = 'CS'
  AND P.name = 'AI'
```

**Initial Plan:**
$$
\pi_{\text{name}}\Big(
\sigma_{\text{dept='CS'} \land \text{name='AI'}}\big(
\text{Employee} \times \text{Works\_On} \times \text{Project}
\big)
\Big)
$$

**After Heuristic Optimization:**
$$
\begin{aligned}
\pi_{\text{name}}\Big(
&\text{Employee} \bowtie_{\text{emp\_id}}
\big(\sigma_{\text{name='AI'}}(\text{Project}) \bowtie_{\text{proj\_id}} \text{Works\_On}\big) \\
&\bowtie \sigma_{\text{dept='CS'}}(\text{Employee})
\Big)
\end{aligned}
$$

**Steps Applied:**
1. Decompose selection: $\sigma_{\text{dept='CS'} \land \text{name='AI'}}$ → $\sigma_{\text{dept='CS'}}$ and $\sigma_{\text{name='AI'}}$
2. Push selections: $\sigma_{\text{dept='CS'}}$ to Employee, $\sigma_{\text{name='AI'}}$ to Project
3. Replace Cartesian product with joins using join conditions
4. Join filtered Project with Works_On first (smaller result)

---

## Cost-Based Optimization

### Cost Components
| Component | Formula |
|-----------|---------|
| **Disk I/O** | Blocks read/written |
| **CPU** | Tuple comparisons, function evaluations |
| **Network** | Distributed DB data transfer |
| **Memory** | Sort/hash join memory requirements |

### Statistics Used
| Statistic | Symbol | Used For |
|-----------|--------|----------|
| Number of tuples | n(R) | Result size estimation |
| Number of blocks | b(R) | I/O cost |
| Tuple size | l(R) | Block capacity |
| Distinct values | V(A,R) | Selectivity estimation |
| Min/Max values | min(A), max(A) | Range selectivity |

### Selectivity Estimation

**Equality:** $\sigma_{A=c}(R)$ → Selectivity = $1 / V(A,R)$

**Range:** $\sigma_{A>c}(R)$ → Selectivity = $(max(A) - c) / (max(A) - min(A))$

**Join:** $R \bowtie_{A=B} S$ → Result size = $n(R) \times n(S) / \max(V(A,R), V(B,S))$

---

## Join Algorithms & Costs

### 1. Nested Loop Join
```python
for each tuple r in R:
    for each tuple s in S:
        if r.A == s.B: output(r,s)
```
| Scenario | Cost (I/O) |
|----------|------------|
| R outer, S inner | b(R) + n(R) × b(S) |
| With index on S.B | b(R) + n(R) × (index lookup + matching tuples) |

### 2. Block Nested Loop Join
```
for each block BR in R:
    for each block BS in S:
        for each r in BR, s in BS: check join
```
**Cost:** b(R) + b(R) × b(S) blocks (if memory holds 1 block of R + 1 of S + output)

### 3. Hash Join
```
Build phase: Hash R on join key into buckets
Probe phase: Hash S, match with R buckets
```
**Cost:** 3 × (b(R) + b(S)) for partitioning + b(R) + b(S) for probing ≈ 4(b(R) + b(S))

**Best when:** No index, large relations, equi-join

### 4. Sort-Merge Join
```
Sort R on join key
Sort S on join key
Merge sorted files
```
**Cost:** Sort cost + b(R) + b(S)

**Best when:** Already sorted, range joins, output needs sorting

---

## Join Order Optimization

For n relations, number of join orders = (2(n-1))! / (n-1)! (Catalan number)

| n | Join Orders |
|---|-------------|
| 3 | 12 |
| 4 | 120 |
| 5 | 1,680 |
| 6 | 30,240 |

**Dynamic Programming** (System R approach):
- Compute best plan for each subset of relations
- Build up from 1-relation to n-relation plans
- Memoize to avoid recomputation

---

## Query Plan Representation

```mermaid
flowchart TD
    A["π<sub>name</sub>"] --> B["⨝<sub>emp_id</sub>"]
    B --> C["σ<sub>dept='CS'</sub>"]
    C --> D[Employee]
    B --> E["⨝<sub>proj_id</sub>"]
    E --> F["σ<sub>name='AI'</sub>"]
    F --> G[Project]
    E --> H[Works_On]
```

**Physical Operators:**
- **Seq Scan** - Full table scan
- **Index Scan** - B-tree, Hash, Bitmap index
- **Sort** - External merge sort
- **Hash Agg** - Hash-based aggregation
- **Nested Loop / Hash Join / Merge Join**

---

## Materialized Views

```sql
CREATE MATERIALIZED VIEW dept_salary_summary AS
SELECT department, AVG(salary) AS avg_sal, COUNT(*) AS emp_count
FROM Employee
GROUP BY department;

-- Refresh
REFRESH MATERIALIZED VIEW dept_salary_summary;
```

**Use Cases:** Pre-computed aggregates, expensive joins, snapshot isolation

---

## Exam Focus

| Topic | Weight | Key Points |
|-------|--------|------------|
| Heuristic Rules | Very High | 6 rules, pushdown, join reordering |
| Optimization Algorithm | High | Step-by-step application |
| Cost Formulas | Very High | I/O cost for each join algorithm |
| Selectivity Estimation | High | Equality, range, join selectivity |
| Join Algorithms | Very High | Nested Loop, Hash, Sort-Merge - when to use |
| Dynamic Programming | Medium | Join order enumeration |

---

## Resources

- 📄 [Unit 3 PPTX](/resources/advanced-db/Unit3_QueryProcessingAndOptimization.pptx)
- 📄 [Heuristic Query Optimization PDF](/resources/advanced-db/Heuristic%20Query%20Optimization.pdf)
- 🔗 [Related: Distributed DB](/advanced-db/unit-4)

---

## Practice Questions

1. Apply heuristic optimization to: `SELECT * FROM R, S, T WHERE R.a=S.a AND S.b=T.b AND R.c>10`

2. Estimate cost of Hash Join vs Sort-Merge Join for R(1000 blocks) ⨝ S(500 blocks) with 50 memory blocks.

3. Calculate selectivity and result size for $\sigma_{\text{age}>30}(\text{Employee})$ given $n=10000$, $\min=18$, $\max=65$.

4. Why does System R use dynamic programming for join ordering? What's the complexity?