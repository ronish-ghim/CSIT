# Unit 4: Distributed Database Systems

**Course:** Advanced Database  
**Priority:** Very High  
**Source:** `Unit4_DistributedDatabase.pptx`

---

## Overview

A Distributed Database (DDB) is a collection of logically interrelated databases distributed over a computer network. A Distributed DBMS (DDBMS) manages the DDB and makes the distribution transparent to users.

---

## DDB Architecture

### Transparencies (Goals)

| Transparency | Description |
|--------------|-------------|
| **Distribution** | User unaware of data location |
| **Fragmentation** | User unaware of fragmentation |
| **Replication** | User unaware of replicated copies |
| **Concurrency** | Concurrent execution = serializable |
| **Failure** | System masks failures |

### ANSI/SPARC 3-Level Architecture (Extended)

```
Global External Schema (User Views)
    ↓
Global Conceptual Schema (Global Logical Schema)
    ↓
Fragmentation & Allocation Schema
    ↓
Local Internal Schemas (Site-specific)
```

### Component Architecture

```mermaid
flowchart TD
    A[Global Query] --> B[Global Query Processor]
    B --> C[Decomposer]
    C --> D[Global Optimizer]
    D --> E[Local Query Optimizers]
    E --> F[Site 1: Local DBMS]
    E --> G[Site 2: Local DBMS]
    E --> H[Site n: Local DBMS]
    F -.-> I[(Local Data)]
    G -.-> I
    H -.-> I
```

---

## Data Fragmentation

### Horizontal Fragmentation
Divide tuples by predicate
```sql
-- Fragment 1: CS Department
CREATE VIEW Employee_CS AS
SELECT * FROM Employee WHERE dept = 'CS';

-- Fragment 2: EE Department  
CREATE VIEW Employee_EE AS
SELECT * FROM Employee WHERE dept = 'EE';
```

### Vertical Fragmentation
Divide attributes (with primary key in each)
```sql
-- Fragment 1: Basic info
CREATE VIEW Employee_Basic AS
SELECT emp_id, name, dept FROM Employee;

-- Fragment 2: Sensitive info
CREATE VIEW Employee_Salary AS
SELECT emp_id, salary, bonus FROM Employee;
```

### Mixed/Hybrid Fragmentation
Combination of horizontal + vertical

### Correctness Rules
1. **Completeness** - All data in fragments
2. **Reconstruction** - Original relation recoverable
3. **Disjointness** - Horizontal: no overlapping tuples (usually)

### Allocation Schema
Mapping fragments → sites
| Fragment | Site 1 | Site 2 | Site 3 |
|----------|--------|--------|--------|
| Employee_CS | ✓ (Primary) | ✓ (Replica) | |
| Employee_EE | | ✓ (Primary) | ✓ (Replica) |

---

## Distributed Query Processing

### Phases
1. **Decomposition** - Global query → Fragment queries
2. **Localization** - Map fragments to sites
3. **Global Optimization** - Minimize data transfer
4. **Local Optimization** - Each site optimizes locally

### Query Decomposition Example

**Global:** `SELECT * FROM Employee WHERE salary > 50000`

**Fragments:** Employee_CS (Site 1), Employee_EE (Site 2)

**Decomposed:**
```
Site 1: SELECT * FROM Employee_CS WHERE salary > 50000
Site 2: SELECT * FROM Employee_EE WHERE salary > 50000
```

**Result:** UNION of both results

---

## Distributed Transaction Management

### ACID in Distributed Systems

| Property | Centralized | Distributed |
|----------|-------------|-------------|
| **Atomicity** | Local log | Two-Phase Commit (2PC) |
| **Consistency** | Local constraints | Global constraints |
| **Isolation** | Local locking | Distributed locking |
| **Durability** | Local recovery | Distributed recovery |

---

## Two-Phase Commit (2PC)

### Protocol

```mermaid
sequenceDiagram
    participant C as Coordinator
    participant P1 as Participant 1
    participant P2 as Participant 2
    
    C->>P1: PREPARE
    C->>P2: PREPARE
    P1->>C: VOTE-COMMIT (or VOTE-ABORT)
    P2->>C: VOTE-COMMIT (or VOTE-ABORT)
    alt All VOTE-COMMIT
        C->>P1: GLOBAL-COMMIT
        C->>P2: GLOBAL-COMMIT
        P1->>C: ACK
        P2->>C: ACK
    else Any VOTE-ABORT
        C->>P1: GLOBAL-ABORT
        C->>P2: GLOBAL-ABORT
    end
```

### Phases
1. **Prepare Phase** - Coordinator asks all to prepare
2. **Commit Phase** - Coordinator decides based on votes

### Coordinator Failure
- **Before prepare:** Participants timeout → abort
- **After prepare, before commit:** Participants wait (blocking)
- **Solution:** Three-Phase Commit (3PC) - non-blocking

---

## Concurrency Control

### Distributed Locking
- **Centralized** - Single lock manager (bottleneck)
- **Distributed** - Lock manager per site
- **Primary Copy** - One site manages locks for a fragment

### Timestamp Ordering
- Global timestamps (logical clocks)
- Coordinator assigns timestamps
- **Problem:** Clock synchronization

### Optimistic Concurrency Control
- No locks during execution
- Validation phase before commit
- Good for low conflict workloads

---

## Deadlock Handling

### Centralized Deadlock Detection
- Global wait-for graph at coordinator
- Periodic cycle detection

### Distributed Deadlock Detection
- **Path-pushing** - Send local wait-for paths
- **Edge-chasing** - Probe messages follow edges
- **Timeout** - Abort after timeout (simple, may abort unnecessarily)

---

## Reliability & Recovery

### Failure Types
| Type | Description |
|------|-------------|
| **Site Failure** | Node crashes |
| **Network Partition** | Sites can't communicate |
| **Media Failure** | Disk corruption |

### Recovery Techniques
1. **Checkpointing** - Periodic global state save
2. **Logging** - Write-ahead logging at each site
3. **Backup/Restore** - Periodic backups
4. **Replication** - Multiple copies for availability

### Commit Protocols Comparison

| Protocol | Blocking | Messages | Rounds |
|----------|----------|----------|--------|
| **2PC** | Yes (participants) | 3n | 2 |
| **3PC** | No | 4n | 3 |
| **Paxos/Raft** | No | Variable | Variable |

---

## Replication Management

### Types
| Type | Consistency | Availability |
|------|-------------|--------------|
| **Synchronous** | Strong | Lower (wait for all) |
| **Asynchronous** | Eventual | Higher |
| **Quorum-based** | Configurable | Configurable |

### Quorum Protocol
- **Read Quorum (R)** - Minimum replicas to read
- **Write Quorum (W)** - Minimum replicas to write
- **Constraint:** R + W > N (N = total replicas)
- **Example:** N=3, W=2, R=2 → Strong consistency

---

## Exam Focus

| Topic | Weight | Key Points |
|-------|--------|------------|
| Fragmentation Types | Very High | Horizontal, Vertical, Mixed - correctness rules |
| Allocation Schema | High | Fragment → Site mapping |
| 2PC Protocol | Very High | Steps, failure scenarios, blocking |
| 3PC vs 2PC | High | Non-blocking, extra phase |
| Concurrency Control | High | Locking, timestamps, OCC |
| Deadlock Detection | Medium | Path-pushing, edge-chasing |
| Replication | High | Sync vs async, quorum protocol |

---

## Resources

- 📄 [Unit 4 PPTX](/resources/advanced-db/Unit4_DistributedDatabase.pptx)
- 🔗 [Related: Query Optimization](/advanced-db/unit-3)

---

## Practice Questions

1. Design horizontal and vertical fragmentation for a `Student(course, year, gpa)` relation. Show reconstruction.

2. Explain 2PC with a diagram. What happens if coordinator fails after sending PREPARE?

3. Compare centralized vs distributed deadlock detection. When would you use each?

4. For N=5 replicas, what R,W values give: (a) strong consistency, (b) high availability?