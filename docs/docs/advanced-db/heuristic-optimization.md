# Heuristic Query Optimization - Detailed Guide

**Source:** `Heuristic Query Optimization.pdf`

---

## Overview

Heuristic optimization applies equivalence rules and planning shortcuts to produce promising query plans. Equivalence rules preserve the answer under stated conditions. A planner may apply rewrites before or during cost-based exploration.

---

## Why Heuristics?

- **Fast** - No statistics needed
- **Often reduces intermediate work** - Safe rewrites preserve results, while performance still depends on access paths and data.
- **Reduces search space** - Simplifies cost-based optimizer's job
- **Transferable ideas** - Specific rewrites and applicability vary across engines.

---

## Core Heuristic Rules (Detailed)

### Rule 1: Decompose Conjunctive Selections
$$
\sigma_{\theta_1 \land \theta_2 \land \dots \land \theta_n}(R)
\to \sigma_{\theta_1}(\sigma_{\theta_2}(\dots\sigma_{\theta_n}(R)\dots))
$$
**Why:** Allows individual conditions to be pushed down separately.

### Rule 2: Push Selection Down (Selection Pushdown)
$$
\begin{aligned}
\sigma_{\theta}(R \bowtie S) &\to \sigma_{\theta}(R) \bowtie S
&&\text{if } \theta \text{ only uses R attributes} \\
\sigma_{\theta}(R \bowtie S) &\to R \bowtie \sigma_{\theta}(S)
&&\text{if } \theta \text{ only uses S attributes} \\
\sigma_{\theta}(R \times S) &\to \sigma_{\theta_1}(R) \times \sigma_{\theta_2}(S)
&&\text{if } \theta = \theta_1 \land \theta_2 \text{ split by relation}
\end{aligned}
$$
**Why:** Reduces intermediate result size early.

### Rule 3: Push Projection Down (Projection Pushdown)
$$
\pi_{A}(R \bowtie S) \to \pi_{A}(\pi_{(A \cup J)\cap \mathrm{attrs}(R)}(R) \bowtie \pi_{(A \cup J)\cap \mathrm{attrs}(S)}(S))
$$
Here $J$ contains the join attributes. The rule uses inner joins and set semantics as written. For SQL bags, retain duplicate multiplicity and all columns needed by higher operators.

**Why:** Removes unused columns early, reduces tuple width.

### Rule 4: Combine Selection with Cartesian Product
$$
\sigma_{\theta}(R \times S) \to R \bowtie_{\theta} S
$$
**Why:** Join operators can avoid generating all Cartesian pairs.

### Rule 5: Reorder Join Operations
$$
(R \bowtie S) \bowtie T \to R \bowtie (S \bowtie T)
\quad \text{if } n(S \bowtie T) < n(R \bowtie S)
$$
**Heuristics for ordering:**
1. Join on primary key/foreign key first
2. Prefer small estimated intermediate results, taking fan-out and available access paths into account
3. Apply most selective conditions first

### Rule 6: Eliminate Redundant Operations
- Remove duplicate projections: $\pi_A(\pi_A(R)) \to \pi_A(R)$
- Remove duplicate selections: $\sigma_\theta(\sigma_\theta(R)) \to \sigma_\theta(R)$
- Remove unnecessary sorts

---

## Complete Heuristic Algorithm

**Input:** Relational Algebra Expression

**Output:** Optimized Expression

1. **BREAK UP SELECTIONS** — Replace $\sigma_{\theta_1 \land \theta_2}(R)$ with $\sigma_{\theta_1}(\sigma_{\theta_2}(R))$
2. **PUSH SELECTIONS DOWN** — For each $\sigma$, move it as close to leaf relations as possible:
   - Use commutativity/associativity of join
   - Split conjunctions into individual predicates and place each where every required relation is available
3. **PUSH PROJECTIONS DOWN** — For each $\pi$, move it down keeping only needed attributes:
   - Preserve join attributes
   - Preserve attributes used in upper selections
4. **COMBINE CARTESIAN PRODUCT + SELECTION** — Replace $\sigma(R \times S)$ with $R \bowtie S$ using join condition
5. **REORDER JOINS**
   - Join on keys first
   - Smallest intermediate results first
   - Consider join selectivity
6. **ELIMINATE REDUNDANCY**
   - Remove duplicate operations
   - Merge adjacent projections/selections
After rewrites, compare physical implementations including available indexes and pipelining.

---

## Worked Example

### Original Query
```sql
SELECT DISTINCT E.name, D.dname, P.pname
FROM Employee E, Department D, Project P
WHERE E.dno = D.dnumber
  AND E.ssn = P.mgr_ssn
  AND D.dname = 'Research'
  AND E.salary > 40000
```

### Initial Relational Algebra

This equivalent starting expression already uses explicit joins. In the canonical product-first form used by the lecture, put the product of E, D and P under one selection containing both join conditions and both local filters, followed by the final projection. [Unit 3 shows both tree forms](/advanced-db/unit-3#heuristic-optimization-and-worked-query-tree).

$$
\pi_{\text{name,dname,pname}}\Big(
\sigma_{\text{dname='Research'} \land \text{salary>40000}}\Big(
E \bowtie_{\text{dno=dnumber}} D \bowtie_{\text{ssn=mgr\_ssn}} P
\Big)
\Big)
$$

### Step 1: Decompose Selections
$$
\pi_{\text{name,dname,pname}}\Big(
\sigma_{\text{dname='Research'}}\Big(
\sigma_{\text{salary>40000}}\big((E \bowtie_{\text{dno=dnumber}} D) \bowtie_{\text{ssn=mgr\_ssn}} P\big)
\Big)
\Big)
$$

### Step 2: Push Selections
$$
\pi_{\text{name,dname,pname}}\Big(
\sigma_{\text{dname='Research'}}(D) \bowtie_{\text{dno=dnumber}}
\sigma_{\text{salary>40000}}(E) \bowtie_{\text{ssn=mgr\_ssn}} P
\Big)
$$

### Step 3: Push Projections (keep join attrs)
$$
\begin{aligned}
\pi_{\text{name,dname,pname}}\Big(
&\pi_{\text{dname,dnumber}}\big(\sigma_{\text{dname='Research'}}(D)\big)
\bowtie_{\text{dno=dnumber}} \\
&\pi_{\text{name,ssn,dno}}\big(\sigma_{\text{salary>40000}}(E)\big)
\bowtie_{\text{ssn=mgr\_ssn}}
\pi_{\text{pname,mgr\_ssn}}(P)
\Big)
\end{aligned}
$$

### Step 4: Choose a join order using estimated cardinalities
$$
\begin{aligned}
\pi_{\text{name,dname,pname}}\Big(
&\Big(\pi_{\text{dname,dnumber}}\big(\sigma_{\text{dname='Research'}}(D)\big)
\bowtie_{\text{dno=dnumber}}
\pi_{\text{name,ssn,dno}}\big(\sigma_{\text{salary>40000}}(E)\big)\Big) \\
&\bowtie_{\text{ssn=mgr\_ssn}}
\pi_{\text{pname,mgr\_ssn}}(P)
\Big)
\end{aligned}
$$

### Final Plan Under Example Assumptions

Suppose Research matches one department, 1,000 employees exceed the threshold, and about 100 of those belong to Research. An index is an available candidate only if it exists and its lookup cost is favorable.
1. $\sigma_{\text{dname='Research'}}(D)$ → 1 tuple (use index on dname)
2. $\sigma_{\text{salary>40000}}(E)$ → ~1000 tuples (index on salary)
3. Join (1) $\bowtie$ (2) on dno=dnumber → ~100 tuples
4. $\pi_{\text{pname,mgr\_ssn}}(P)$ → all projects
5. Join (3) $\bowtie$ (4) on ssn=mgr_ssn
6. Project final attributes

---

## Limitations of Heuristics

| Limitation | Example |
|------------|---------|
| **Not always optimal** | May choose plan that looks good but isn't |
| **Ignores data distribution** | Doesn't know if index is selective |
| **No cost comparison** | Can't choose between two good plans |
| **Fixed rules** | Can't adapt to specific workloads |

Cost-based comparison is useful when several equivalent plans remain.

---

## Heuristic vs Cost-Based

| Aspect | Heuristic | Cost-Based |
|--------|-----------|------------|
| **Input** | Query structure | Query + statistics |
| **Rules** | Fixed equivalence rules | Cost model + search |
| **Speed** | Very fast | Slower |
| **Plan quality** | Depends on which heuristics apply | Chooses according to estimated costs among explored alternatives |
| **Statistics needed** | None | Cardinality, histograms, indexes |
| **Typical use** | Rewrite and prune | Compare physical alternatives |

---

## Apply the lecture handout example

The [heuristic handout](/resources/advanced-db/Heuristic%20Query%20Optimization.pdf) asks for employees born after 1957 who work on Aquarius. Filter Employee on birth date and Project on name, then join Project.ProjectNo to WorksOn.ProjectNo and WorksOn.EmployeeID to Employee.EmployeeID. Retain the employee surname and both assignment keys until their last use. ProjectNo being unique does not prove that the name Aquarius is unique.

To estimate one selected project, assume unique project names or check the statistics.

In PostgreSQL, compare estimates and actual rows using EXPLAIN (ANALYZE, BUFFERS) on a representative SELECT. Analyze whether a sequential or index scan is actually selected and inspect both join order and intermediate row counts. Query plans and rewrite options vary across PostgreSQL, Oracle, SQL Server and MySQL.

## Exam Questions

### Short Answer (5 marks)
1. List the 6 heuristic optimization rules with examples.
2. Why is selection pushdown beneficial?
3. Difference between heuristic and cost-based optimization.

### Long Answer (10 marks)
1. Apply complete heuristic optimization to given query (show each step).
2. Explain why heuristics alone are insufficient. How does cost-based complement it?

### Diagram Question
Draw the query tree before and after heuristic optimization.

---

## Key Takeaways

1. **6 Rules** - Decompose, Push $\sigma$, Push $\pi$, Combine $\times$+$\sigma$, Reorder $\bowtie$, Eliminate redundancy
2. **Apply each rewrite with its validity conditions** - Preserve both join keys and result multiplicity.
3. **Estimate size and cost** - Selectivity, row width and access paths affect the result.
4. **Compare physical alternatives** - Equivalent logical plans can have very different costs.
5. **Show intermediate trees** - Label the relations, join predicates and columns retained at each step.

---

## Related

- [Unit 3: Query Processing & Optimization](/advanced-db/unit-3)
- [Lab: Query Optimization](/advanced-db/lab#lab-3-query-optimization)
