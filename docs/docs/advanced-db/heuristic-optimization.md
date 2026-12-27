# Heuristic Query Optimization - Detailed Guide

**Source:** `Heuristic Query Optimization.pdf`

---

## Overview

Heuristic optimization applies a set of fixed rules to transform a query into a more efficient form **without** considering cost estimates. It's rule-based and always applied before cost-based optimization.

---

## Why Heuristics?

- **Fast** - No statistics needed
- **Always beneficial** - Rules proven to improve or maintain performance
- **Reduces search space** - Simplifies cost-based optimizer's job
- **Platform independent** - Works on any DBMS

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
\sigma_{\theta}(R \times S) &\to \sigma_{\theta_1}(R) \bowtie \sigma_{\theta_2}(S)
&&\text{if } \theta = \theta_1 \land \theta_2 \text{ split by relation}
\end{aligned}
$$
**Why:** Reduces intermediate result size early.

### Rule 3: Push Projection Down (Projection Pushdown)
$$
\pi_{A}(R \bowtie S) \to \pi_{A}(\pi_{A \cup J}(R) \bowtie \pi_{A \cup J}(S))
$$
where $J$ = join attributes needed for join

**Why:** Removes unused columns early, reduces tuple width.

### Rule 4: Combine Selection with Cartesian Product
$$
\sigma_{\theta}(R \times S) \to R \bowtie_{\theta} S
$$
**Why:** Join is vastly more efficient than Cartesian product + filter.

### Rule 5: Reorder Join Operations
$$
(R \bowtie S) \bowtie T \to R \bowtie (S \bowtie T)
\quad \text{if } n(S \bowtie T) < n(R \bowtie S)
$$
**Heuristics for ordering:**
1. Join on primary key/foreign key first
2. Join smallest relations first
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
   - Split multi-relation conditions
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
7. **INTRODUCE COMMUTATIVE JOINS**
   - Reorder for pipelining
   - Enable index usage

---

## Worked Example

### Original Query
```sql
SELECT E.name, D.dname, P.pname
FROM Employee E, Department D, Project P
WHERE E.dno = D.dnumber
  AND E.ssn = P.mgr_ssn
  AND D.dname = 'Research'
  AND E.salary > 40000
```

### Initial Relational Algebra
$$
\pi_{\text{name,dname,pname}}\Big(
\sigma_{\text{dname='Research'} \land \text{salary>40000}}\Big(
E \bowtie_{\text{dno=dnumber}} D \bowtie_{\text{ssn=mgr\_ssn}} P
\Big)
\Big)
$$

### Step 1: Decompose Selections
$$
\pi(\dots)\Big(
\sigma_{\text{dname='Research'}}\Big(
\sigma_{\text{salary>40000}}\big(E \bowtie D \bowtie P\big)
\Big)
\Big)
$$

### Step 2: Push Selections
$$
\pi(\dots)\Big(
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

### Step 4: Reorder Joins (Department filtered to 1 tuple first)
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

### Final Optimized Plan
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

**That's why** heuristic optimization is followed by **cost-based optimization**.

---

## Heuristic vs Cost-Based

| Aspect | Heuristic | Cost-Based |
|--------|-----------|------------|
| **Input** | Query structure | Query + statistics |
| **Rules** | Fixed equivalence rules | Cost model + search |
| **Speed** | Very fast | Slower |
| **Optimality** | Good, not guaranteed | Optimal (within search space) |
| **Statistics needed** | None | Cardinality, histograms, indexes |
| **Typical use** | First pass | Second pass |

---

## Implementation in DBMS

### PostgreSQL
- **No explicit heuristic phase** - Integrated into planner
- Uses `enable_nestloop`, `enable_hashjoin`, etc. to guide

### Oracle
- **RBO (Rule-Based Optimizer)** - Legacy, removed in 10g+
- **CBO (Cost-Based Optimizer)** - Current, uses heuristics internally

### SQL Server
- **Trivial Plan** - Simple queries get heuristic plan
- **Full Optimization** - Cost-based for complex queries

### MySQL
- **Heuristic-like** - Join order by table size, index hints
- **Cost model** - Improved in 8.0

---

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
2. **Order matters** - Apply in sequence for best results
3. **Always reduces intermediate sizes** - Core principle
4. **Precursor to CBO** - Heuristics first, then cost-based
5. **Memorize steps** - Frequently asked in exams

---

## Related

- [Unit 3: Query Processing & Optimization](/advanced-db/unit-3)
- [Lab: Query Optimization](/advanced-db/lab#lab-3-query-optimization)
