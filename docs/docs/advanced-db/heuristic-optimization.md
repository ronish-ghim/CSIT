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
```
σ_{θ1 ∧ θ2 ∧ ... ∧ θn}(R) 
→ σ_{θ1}(σ_{θ2}(...σ_{θn}(R)...))
```
**Why:** Allows individual conditions to be pushed down separately.

### Rule 2: Push Selection Down (Selection Pushdown)
```
σ_{θ}(R ⨝ S) → σ_{θ}(R) ⨝ S        if θ only uses R attributes
σ_{θ}(R ⨝ S) → R ⨝ σ_{θ}(S)        if θ only uses S attributes
σ_{θ}(R × S) → σ_{θ1}(R) ⨝ σ_{θ2}(S)  if θ = θ1 ∧ θ2 split by relation
```
**Why:** Reduces intermediate result size early.

### Rule 3: Push Projection Down (Projection Pushdown)
```
π_{A}(R ⨝ S) → π_{A}(π_{A∪J}(R) ⨝ π_{A∪J}(S))
where J = join attributes needed for join
```
**Why:** Removes unused columns early, reduces tuple width.

### Rule 4: Combine Selection with Cartesian Product
```
σ_{θ}(R × S) → R ⨝_{θ} S
```
**Why:** Join is vastly more efficient than Cartesian product + filter.

### Rule 5: Reorder Join Operations
```
(R ⨝ S) ⨝ T → R ⨝ (S ⨝ T)    if n(S ⨝ T) < n(R ⨝ S)
```
**Heuristics for ordering:**
1. Join on primary key/foreign key first
2. Join smallest relations first
3. Apply most selective conditions first

### Rule 6: Eliminate Redundant Operations
- Remove duplicate projections: `π_A(π_A(R)) → π_A(R)`
- Remove duplicate selections: `σ_θ(σ_θ(R)) → σ_θ(R)`
- Remove unnecessary sorts

---

## Complete Heuristic Algorithm

```
INPUT: Relational Algebra Expression
OUTPUT: Optimized Expression

1. BREAK UP SELECTIONS
   Replace σ_{θ1∧θ2}(R) with σ_{θ1}(σ_{θ2}(R))

2. PUSH SELECTIONS DOWN
   For each σ, move it as close to leaf relations as possible
   - Use commutativity/associativity of join
   - Split multi-relation conditions

3. PUSH PROJECTIONS DOWN
   For each π, move it down keeping only needed attributes
   - Preserve join attributes
   - Preserve attributes used in upper selections

4. COMBINE CARTESIAN PRODUCT + SELECTION
   Replace σ(R × S) with R ⨝ S using join condition

5. REORDER JOINS
   - Join on keys first
   - Smallest intermediate results first
   - Consider join selectivity

6. ELIMINATE REDUNDANCY
   - Remove duplicate operations
   - Merge adjacent projections/selections

7. INTRODUCE COMMUTATIVE JOINS
   - Reorder for pipelining
   - Enable index usage
```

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
```
π_{name,dname,pname}(
  σ_{dname='Research' ∧ salary>40000}(
    E ⨝_{dno=dnumber} D ⨝_{ssn=mgr_ssn} P
  )
)
```

### Step 1: Decompose Selections
```
π(...)(
  σ_{dname='Research'}(
    σ_{salary>40000}(
      E ⨝ D ⨝ P
    )
  )
)
```

### Step 2: Push Selections
```
π(...)(
  σ_{dname='Research'}(D) ⨝_{dno=dnumber} 
  σ_{salary>40000}(E) ⨝_{ssn=mgr_ssn} P
)
```

### Step 3: Push Projections (keep join attrs)
```
π_{name,dname,pname}(
  π_{dname,dnumber}(σ_{dname='Research'}(D)) 
  ⨝_{dno=dnumber} 
  π_{name,ssn,dno}(σ_{salary>40000}(E)) 
  ⨝_{ssn=mgr_ssn} 
  π_{pname,mgr_ssn}(P)
)
```

### Step 4: Reorder Joins (Department filtered to 1 tuple first)
```
π_{name,dname,pname}(
  (π_{dname,dnumber}(σ_{dname='Research'}(D)) 
   ⨝_{dno=dnumber} 
   π_{name,ssn,dno}(σ_{salary>40000}(E)))
  ⨝_{ssn=mgr_ssn} 
  π_{pname,mgr_ssn}(P)
)
```

### Final Optimized Plan
1. `σ_{dname='Research'}(D)` → 1 tuple (use index on dname)
2. `σ_{salary>40000}(E)` → ~1000 tuples (index on salary)
3. Join (1) ⨝ (2) on dno=dnumber → ~100 tuples
4. `π_{pname,mgr_ssn}(P)` → all projects
5. Join (3) ⨝ (4) on ssn=mgr_ssn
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

1. **6 Rules** - Decompose, Push σ, Push π, Combine ×+σ, Reorder ⨝, Eliminate redundancy
2. **Order matters** - Apply in sequence for best results
3. **Always reduces intermediate sizes** - Core principle
4. **Precursor to CBO** - Heuristics first, then cost-based
5. **Memorize steps** - Frequently asked in exams

---

## Related

- [Unit 3: Query Processing & Optimization](/advanced-db/unit-3)
- [Lab: Query Optimization](/advanced-db/lab#lab-3-query-optimization)