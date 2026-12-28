# Unit 4: Distributed Databases, NoSQL and Big Data

**CSC475 · 12 hours** · [Unit 4 lecture slides](/resources/advanced-db/Unit4_DistributedDatabase.pptx) · [Syllabus coverage](/syllabus#csc475-advanced-database)

Unit 3 followed queries inside a DBMS. This unit spreads the data across sites. First decide where rows, columns and copies belong. Then follow a query and a transaction across those sites. The NoSQL and Hadoop sections apply these ideas to other workloads.

## Distributed database concepts

A **distributed database (DDB)** is a logically related collection of data stored at multiple networked sites. A **distributed DBMS (DDBMS)** coordinates queries, updates, metadata and failures across those sites. A campus system can keep branch enrollment data at each campus while offering a university-wide view. Local access reduces latency and supports autonomy.

Distribution can improve availability and capacity when data is placed or replicated appropriately. It introduces network latency, partial failures, distributed authorization, global integrity checks and operational overhead.

- A **fragment** is a subset of a logical relation.
- A **replica** is a copy stored at another site.
- **Allocation** decides where fragments and copies reside.
- **Transparency** describes what the DBMS can hide from the user.

| Transparency | What the abstraction provides |
|---|---|
| Location or network | Refer to a logical name without choosing a server |
| Fragmentation | Query the whole relation without constructing fragments by hand |
| Replication | Work with a logical item without addressing each copy |
| Concurrency | Observe isolation consistent with the configured guarantees |
| Failure | Recover or continue when permitted by the failure model |

- **Homogeneous systems** share a DBMS or a common data model.
- **Heterogeneous systems** integrate different models, dialects, or platforms.
- A **federation** integrates autonomous component databases and reconciles differences in names, units, identities, and constraints.
  - **Tightly coupled:** The federation publishes integrated schemas.
  - **Loosely coupled:** Applications take on more of the integration work.

### Distribution transparency in practice

A global catalog records fragmentation, allocation and replica mappings. For example, a query on Employee can use the global table name while a coordinator reads one copy of the Kathmandu fragment and one copy of the Pokhara fragment. Moving a fragment changes its location mapping. Maintaining multiple copies changes how an update is coordinated. Neither operation requires a corresponding change to a logical SELECT.

### Architectures

- **Client/server:** clients issue operations and servers manage storage. In a three-tier design the presentation tier calls an application tier which accesses the DBMS tier.
- **Peer-to-peer or pure distributed:** sites coordinate global operations and also optimize local work. A global external schema supplies views, the global conceptual schema describes the logical database, the fragmentation schema defines fragments, allocation maps fragments and copies to sites, and local schemas describe storage and access at each site.
- **Federated five-level schema:** a local schema describes a component in its own model, a component schema translates it to a common model, an export schema selects shared data, a federated schema integrates exports, and external schemas tailor views for applications.
- **Parallel architectures** often emphasize coordinated throughput in a cluster. Shared memory shares memory and storage, shared disk gives processors separate memory and common storage, and shared nothing gives nodes their own memory and storage. Shared-nothing systems can also be geographically distributed. Administrative autonomy, latency and failure boundaries help distinguish the deployment goals.

### Worked architecture example: two campus systems

A **local conceptual schema (LCS)** describes the logical data at a site. A **local internal schema (LIS)** describes that site's storage and access paths. The **global conceptual schema (GCS)** describes the data available across sites. The same global Employee query can reach a site that uses a local index and another site that scans its fragment. The site-local access choice belongs below the global query interface.

Consider a federation in which one campus stores Staff as a relational table and another exposes employee records in a document model. The component mappings translate each local representation to common fields such as employee ID and campus. Each site exports only the fields allowed for sharing. The federated schema combines those exports, and an external view selects the fields needed by the payroll application. The mappings must resolve different field names and types and account for different local query capabilities or rules.

A **multidatabase system** can let applications integrate selected sources without maintaining one permanent global conceptual schema. The same two campuses could expose approved source schemas and let a reporting application assemble its own integrated view. Integration work then moves toward the application or mediation layer.

## Fragmentation, replication and allocation

A **fragment** is a logical subset of a relation. **Allocation** assigns fragments to sites. **Replication** maintains copies on multiple sites. Keep these design decisions distinct when drawing a solution.

- **Primary horizontal fragmentation** selects rows using a condition on the relation itself.
- **Derived horizontal fragmentation** selects rows by matching a related fragment. If departments are split by campus, the Kathmandu Employee fragment can contain employees whose department is in the Kathmandu Department fragment. A **semijoin** returns those matching Employee rows without adding Department columns.
- **Vertical fragmentation** selects columns and keeps an identifying key in each fragment.
- **Mixed fragmentation** combines row and column splitting.

Consider the Employee relation:

$$
\texttt{Employee(EID, Name, Campus, Salary)}
$$

Campus is non-null and limited to K (Kathmandu) or P (Pokhara). EID is the employee's primary key. Trace the SQL with the following sample:

| EID | Name | Campus | Salary |
|---:|---|---|---:|
| 101 | Mira | K | 50000 |
| 102 | Arun | P | 48000 |
| 103 | Isha | K | 52000 |

Allocate employees at K to site K and employees at P to site P. Optional copies at the other site are replicas. At K, split basic data and payroll data into separate column sets, retaining EID in both.

```sql
-- Logical definitions. Views alone do not move data between servers.
CREATE VIEW employee_k AS SELECT * FROM employee WHERE campus = 'K';
CREATE VIEW employee_p AS SELECT * FROM employee WHERE campus = 'P';
CREATE VIEW employee_k_basic AS SELECT eid, name, campus FROM employee_k;
CREATE VIEW employee_k_pay AS SELECT eid, salary FROM employee_k;

SELECT eid, name, campus, salary FROM employee_k
UNION ALL
SELECT eid, name, campus, salary FROM employee_p;

SELECT b.eid, b.name, b.campus, p.salary
FROM employee_k_basic b JOIN employee_k_pay p ON p.eid = b.eid;
```

The union returns all three employees once because the campus fragments are disjoint. The join restores the complete Kathmandu rows for 101 and 103. EID matches each salary to the right employee. Neither query guarantees output order without ORDER BY.

Check **completeness** (every tuple or relevant attribute is represented), **reconstruction** (union or key join recovers the original), and **disjointness** (non-replicated horizontal fragments do not overlap, while vertical fragments reuse identifying columns). A nullable Campus would require a separate rule for NULL. If fragments overlap intentionally, guard against duplicate reporting.

Replicas are copies of the same fragment and should be counted once per logical read.

Allocation options include central placement, partitioned placement, partial replication and full replication. Use local demand, update frequency, network transfer, resilience and compliance constraints to choose. A global query is decomposed, localized onto the needed fragments or replicas, globally optimized for transfer, then locally optimized and executed.

A distributed semijoin can cut network transfer. Ship the Department keys to the remote Employee site, use them to filter Employee rows there, then return only the matches. If 100 department keys take 800 bytes and 1,000 of 100,000 remote employees match, the coordinator receives 1,000 employee rows after sending the initial key list.

## Distributed transactions and recovery

A **distributed transaction** spans resources at multiple sites. Atomicity requires all participants to reach the same final decision. Consistency concerns integrity rules, isolation governs interleaving, and durability preserves committed outcomes. A global funds transfer must debit one account and credit the other together. Local durability or isolation alone does not establish global atomicity.

### Commit a transaction across sites

In the transfer example, one site prepares the debit and the other prepares the credit. Each is a **participant**. The **coordinator** gathers their votes and announces one decision. A transaction **log** records changes and transaction states for recovery. To **force** a log record means to make it durable before proceeding.

**Two-phase commit (2PC)** first prepares and votes, then communicates a commit or abort decision.

1. The coordinator sends PREPARE.
2. A participant that can commit forces a prepared record and votes YES, preserving the resources needed to honor either decision. A participant voting NO can abort.
3. The coordinator forces a decision record before broadcasting COMMIT when all vote YES or ABORT otherwise.

Participants log and apply the decision, release resources, and usually acknowledge it.

```mermaid
sequenceDiagram
    participant C as Coordinator
    participant A as Site A
    participant B as Site B
    C->>A: PREPARE
    C->>B: PREPARE
    A->>C: YES after durable prepare
    B->>C: YES after durable prepare
    C->>C: Force commit decision to log
    C->>A: COMMIT
    C->>B: COMMIT
    A->>C: ACK
    B->>C: ACK
```

After a YES vote, a participant that loses contact cannot unilaterally abort because commit might already be durable elsewhere. A participant that has not promised YES can generally abort its local work without waiting for a decision. After recovery, a coordinator with a durable commit record must resend COMMIT as necessary.

With acknowledgments included, the basic successful exchange for n participants uses 4n point-to-point messages under the diagram's assumptions. **Three-phase commit** adds a precommit state so decisions can be inferred under its timing and failure assumptions. Network partitions invalidate a blanket nonblocking guarantee.

Consensus such as Raft can replicate a decision service, requires an available quorum for progress, and by itself does not replace coordination across independent transaction participants.

### Isolation and recovery

**2PC** coordinates one commit decision across sites. **2PL** controls how concurrent transactions interleave.

- **Two-phase locking (2PL)** controls isolation through locks.
  - **Growing phase:** The transaction acquires locks.
  - **Shrinking phase:** It releases locks and acquires no new ones.
  - **Strict variant:** Hold exclusive locks through commit or abort to avoid exposing uncommitted updates.
  - **Implementation:** Use a central lock manager, per-site managers, or a primary-copy manager per item.

- **Timestamp ordering** enforces a transaction order using logical timestamps.
  - **Mechanism:** Reject reads or writes that conflict with that order.
  - **Limitation:** Local wall clocks alone do not establish a reliable total order.
- **Optimistic concurrency control** lets transactions work speculatively.
  - **Mechanism:** Check for conflicts before publishing changes and retry failures.
  - **Best fit:** Workloads with relatively few conflicts.

A **global deadlock** can exist even when each local wait-for graph is acyclic. If T1 at site A waits on T2 and T2 at site B waits on T1, the combined graph has a cycle. Centralized detection gathers edges. Path-pushing exchanges paths. Edge-chasing sends probes along dependencies.

Delay can produce stale detections, and timeout is an inexpensive heuristic that can abort transactions without a true deadlock.

**Write-ahead logging** requires relevant log records to reach durable storage before corresponding data pages. Recovery uses logs for undo or redo as needed, checkpoints to bound recovery work, and backups plus logs to recover from media loss. Site crashes, partitioned links and torn or failed storage require different responses.

Replication gives redundancy but can propagate logical errors, so backup and point-in-time recovery remain important.

### Replica policies and quorums

- Synchronous replication waits for required acknowledgments before success.
- Asynchronous replication permits response before followers have applied updates, so a replica can lag.
- A single leader orders updates, multi-leader systems must coordinate or reconcile concurrent updates, and leaderless systems may query multiple copies.

- A **quorum** is the minimum replica count required for an operation.
  - **N:** Total number of replicas in the fixed set.
  - **R:** Number required for a read.
  - **W:** Number required for a write.

Every read quorum and write quorum overlap when:

$$
R+W>N.
$$

Two write quorums overlap when

$$
2W>N.
$$

For N = 5, R = W = 3 satisfies both and can tolerate up to two absent replicas for each operation in the simple reachability model.

Linearizable behavior additionally depends on the protocol's ordering, read rules, and failure handling. With R = 1 and W = 5, reads can use one available replica while writes require all five.

## NoSQL systems and the CAP theorem

**NoSQL** covers several families of data models commonly designed around flexible representations, access patterns or distributed scaling. Flexible schema moves some validation into applications or explicit schema rules. Denormalization trades duplication and update coordination for fast access. Choose a partition key using access locality and distribution to avoid hot partitions.

| Family | Design and operation | Appropriate example and limitation |
|---|---|---|
| Key–value | Address an opaque or structured value by key | Redis session lookup. Secondary queries require other structures or features. |
| Document | Store nested JSON-like documents and index selected fields | MongoDB catalog with varying attributes. Embedding fits data read together and bounded in size. |
| Wide-column | Partition by row or partition key and store sparse, ordered groups of columns | Cassandra readings by device and day. Query around the partition key. This model differs from analytical columnar storage, which physically groups values by column for scans. |
| Graph | Represent nodes, relationships and properties, then traverse paths | Neo4j prerequisite graph. Deep traversals across partitions can become costly. |

```text
Redis:     SET session:101 "active"
MongoDB:   db.products.find({category: "Books", price: {$lt: 1000}})
Cassandra: SELECT recorded_at, value FROM reading_by_device_day
           WHERE device_id = 'D1' AND day = '2026-12-27';
Cypher:    MATCH (c:Course {code:'CSC475'})-[:REQUIRES]->(p:Course)
           RETURN p.code;
```

The Cassandra example assumes a partition key (device_id, day) and a clustering column recorded_at. The Cypher example traverses outgoing prerequisite edges. A document index on category and price can support the MongoDB filter. Indexes and data modeling depend on each product's execution semantics.

### Worked NoSQL access patterns

In a document store, embed a product's bounded tag list and use references for independent entities with frequent updates. To summarize prices by category in MongoDB, write:

```javascript
db.products.aggregate([
    {$match: {price: {$gte: 0}}},
    {$group: {_id: "$category", meanPrice: {$avg: "$price"}, count: {$sum: 1}}}
]);
```

For Redis, SET writes a string value. HSET and HGETALL work with a hash value, a field–value collection. Use a different key for that hash or first change the key's type. Pub/Sub PUBLISH can notify connected subscribers of a change, while durable event processing needs a persistent mechanism.

For Cassandra, choose the clustering order within each partition when modeling access such as latest readings per device and day.

### CAP: when sites cannot communicate

**CAP consistency** means linearizability for the modeled operation, as if operations were applied in one order preserving real-time precedence. **Availability** in CAP requires every request to a non-failing node to eventually receive a valid response. A **partition** prevents some nodes from communicating. Under a partition, a replicated system cannot guarantee both linearizability and full availability.

For an inventory item last known as one unit on each side, a consistency-first policy can refuse writes on the side without authority. An availability-first policy may accept both updates locally and reconcile their conflict when the link returns. Describe the operation and behavior before labeling it CP or AP.

CAP consistency differs from ACID consistency, which describes preservation of constraints.

### Reading the CAP labels in the slides

- **CP behavior:** During the partition, maintain linearizable results. A site unable to participate in the required coordination may reject or delay certain requests.
- **AP behavior:** During the partition, all reachable non-failing nodes still answer the modeled requests. The answers or accepted updates may diverge until reconciliation.
- **CA behavior:** Consistency and availability can coexist when the required communication succeeds. CA is not a guarantee of both properties through a network partition.

The product labels on the slides should not be used as fixed classifications. The relevant question is what a particular operation and configuration do when links fail. For a precise account, see [Gilbert and Lynch, Perspectives on the CAP Theorem](https://groups.csail.mit.edu/tds/papers/Gilbert/Brewer2.pdf).

### Wide-column model and column-oriented storage

The slides show two ways to lay out the same records physically. For Student(ID, Name, Marks), a row-oriented layout keeps each student's fields together. A column-oriented layout keeps all ID values together, all names together and all marks together. A scan for AVG(Marks) can read primarily the Marks column, and similar values may compress well. This is a storage layout choice.

The **wide-column** NoSQL model instead organizes access around row or partition keys and column families. A table of readings keyed by device and day efficiently retrieves one device's readings for that day. That access pattern differs from scanning all Marks values in a column-oriented analytics engine. The lecture discusses both ideas under column-based models, so state which one the question refers to.

## Big data, MapReduce and Hadoop

**Big data** refers to datasets and workloads whose size, arrival rate, diversity or processing requirements call for scalable techniques. The common three Vs are **volume** (amount), **velocity** (arrival and processing rates) and **variety** (formats and sources). **Veracity** concerns reliability and **value** concerns useful outcomes. Batch analytics emphasizes throughput over a bounded dataset.

Streaming processes events as they arrive and typically requires explicit time and state handling.

**MapReduce** is a batch programming model that transforms records and combines results by key. An **input split** is a logical chunk of input assigned to one map task.

1. **Map:** Read records and emit key-value pairs. In a word count, use the word as the key and 1 as the value for each occurrence.
2. **Shuffle and sort:** Route pairs so all values for a key reach the same reducer, and group them by key.
3. **Reduce:** Process each group. In a word count, sum the values and emit one total per word.

A combiner may reduce transfer locally and must be safe to apply zero or many times. Summing counts is safe, averaging partial averages directly is unsafe unless equal group sizes are guaranteed.

```text
Input split A: "db sql db"
Input split B: "sql query"

map(_, line):
    for word in tokenize(line):
        emit(word, 1)

reduce(word, counts):
    emit(word, sum(counts))

Map A: (db,1) (sql,1) (db,1)
Map B: (sql,1) (query,1)
Shuffle groups: db -> [1,1], query -> [1], sql -> [1,1]
Output: (db,2) (query,1) (sql,2)
```

### Worked MapReduce example: average grade by course

Each mapper uses the course as the key and the pair (grade, 1) as its value. Combine and reduce by adding sums to sums and counts to counts. For CSC475, grades 60 and 90 on split A give (150, 2), and grade 75 on split B gives (75, 1).

$$
(\text{sum},\text{count})=(150+75,\;2+1)=(225,\;3)
$$

$$
\text{Average grade}=\frac{\text{sum}}{\text{count}}=\frac{225}{3}=75
$$

A **skewed key** has disproportionately many values and can overload one reducer. Controlled partial aggregation or a two-stage design can spread work. Retried tasks make side effects outside the framework risky.

MapReduce is suited to high-throughput batch work; repeated disk and network barriers are costly for some interactive and iterative workloads.

**Apache Hadoop** combines HDFS for distributed storage, YARN for resource negotiation, MapReduce for batch execution, and Hadoop Common libraries. In **HDFS** the NameNode manages namespace and block metadata, while DataNodes store and serve block replicas. A client asks for block locations and streams data with DataNodes.

HDFS favors large sequential workloads and uses replication and placement policies for fault tolerance. **YARN** uses a ResourceManager for cluster resources, NodeManagers for node containers, and an ApplicationMaster for an application's task orchestration. A job defines input format and splitting, mapper, optional combiner and partitioner, reducer, and output format.

An input split is a logical unit of map work and need not match an HDFS block exactly.

```mermaid
flowchart TD
    A["HDFS input files"] --> B["Input splits and map tasks"]
    B --> C["Optional local combine"]
    C --> D["Partition, shuffle and sort"]
    D --> E["Reduce by key"]
    E --> F["HDFS output files"]
```

## Exam practice

- **Short answer:** Distinguish fragmentation, placement and replication. Define partition key, HDFS block and MapReduce split.
- **Design:** Fragment Student(ID, Campus, Course, GPA) across three sites. Include all campuses, mark shared keys in vertical fragments, and write the reconstruction operations.
- **Trace:** Site A votes YES, B votes YES, and the coordinator fails before either gets a decision. Describe which sites can decide, which log records matter, and what happens after a coordinator with a durable COMMIT record returns.
- **Long answer:** Compare four NoSQL families using a schema or query for each. Explain CAP with a partitioned two-site application.
- **Worked problem:** Trace sum and count for CSC475 grades 60 and 90 on split A, and 75 on split B. The partial pairs (150,2) and (75,1) produce (225,3), hence average 75. Explain how Hadoop schedules work and recovers from a failed worker.

[Lab exercises](/advanced-db/lab) · [Database System Concepts companion material, chapters 10 and 20–23](https://www.db-book.com/slides-dir/).

[Apache Hadoop MapReduce Tutorial](https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html).

## Past-year and model-set questions

Questions are grouped by topic. The labels identify their original paper and question number. Repeated prompts share one answer, and parts spanning different units appear under their respective topics. Select a question to reveal its answer.

### Distributed database benefits, architectures and transparency

**2079 Q3 · 2080 Q3 · 2081 Q3 (architecture part) · 2082 Q2**

::: details Define a distributed database, explain its benefits and architectural choices, and describe transparency.

A **distributed database** is a logically related collection of data stored at multiple networked sites. A distributed DBMS coordinates access and transactions across them. For example, bank branches can process local accounts nearby while the system supports a consolidated query.

| Property | Meaning and example |
|---|---|
| Availability | The service can respond despite some failures, for example by using another reachable replica. |
| Reliability | The system operates correctly over time and preserves consistent, durable data through logging and recovery. |
| Scalability | Adding sites can increase capacity or throughput when workload and data partition effectively. |

**Client–server** architecture splits application requests from database servers. **Peer-to-peer** systems let sites act as coordinators or participants. A **federated** system integrates autonomous databases through interfaces or a global view. Homogeneous sites use compatible DBMS technology. Heterogeneous sites may use different engines and require translation or mediation. Local autonomy and proximity can be advantages, while cross-site coordination adds latency and complexity.

**Transparency** hides implementation details behind a common interface. **Location transparency** hides which site stores the data. **Fragmentation transparency** lets applications query the logical relation while the system finds and reconstructs fragments. **Replication transparency** hides which copy is chosen and how copies are maintained. **Naming transparency** supports stable, unambiguous access names. **Transaction, concurrency and failure transparency** expose coherent transaction semantics, coordinate conflicts and provide fault handling within the system's guarantees.

**Architecture in operation.** A client submits a global query. A coordinating site uses the catalog to locate relevant fragments and copies, sends subqueries to the sites that hold them, and combines their replies. In a client–server system, database servers manage storage and execute requests. In a peer system, a database site can coordinate a query and also process requests from other sites. A federation may add adapters and mappings to integrate autonomous systems while allowing them to retain local control.

For example, a query against the logical Account relation can retrieve accounts from two regional fragments. The application uses the same logical name, the coordinator selects a nearby available copy, and the result contains the requested accounts across regions. This single query illustrates naming, location, replication and fragmentation transparency.

:::

### Fragmentation techniques

**Model Set Q2 · 2081 Q3 (fragmentation part) · 2080 Q9 · 2079 Q9**

::: details Why fragment data? Compare horizontal and vertical fragmentation and explain other techniques.

**Fragmentation** divides a logical relation into pieces for access locality, parallel processing or placing only needed data at a site. Suppose Account has AcctID, Region, Customer and Balance.

| Technique | Example | Reconstruction |
|---|---|---|
| Horizontal | Kathmandu accounts at one site and remaining accounts at another | Union the rows. For a disjoint SQL partition, UNION ALL preserves multiplicity. |
| Vertical | Keep (AcctID, Customer, Region) and (AcctID, Balance) separately | Join on the retained key AcctID. |
| Derived horizontal | Place Payment rows according to the fragment holding their referenced Account | Union the payment fragments. |
| Mixed | Divide accounts by region, then split each fragment by columns | Reverse the fragmentation stages using key joins and union. |

A valid design supports **completeness** and **lossless reconstruction**. Disjointness keeps rows or non-key attributes in separate fragments where required. Vertical fragmentation deliberately repeats a reconstruction key. Ensure the horizontal predicates cover all intended rows, including any permitted NULL regions.

**Worked decomposition and reconstruction.** Assume Region is non-null and AcctID is a primary key. Let $A$ denote Account. Horizontal fragments select different rows and keep the same columns.

$$
A_K=\sigma_{\mathrm{Region}=\text{'Kathmandu'}}(A),\qquad
A_O=\sigma_{\mathrm{Region}\ne\text{'Kathmandu'}}(A),\qquad
A=A_K\cup A_O
$$

Vertical fragments retain different columns from the same rows. Keep AcctID in both so each row can be reconstructed without false matches.

$$
A_1=\pi_{\mathrm{AcctID,Customer,Region}}(A),\qquad
A_2=\pi_{\mathrm{AcctID,Balance}}(A),\qquad
A=A_1\bowtie_{\mathrm{AcctID}} A_2
$$

An account $(17,\text{Kathmandu},\text{Mira},5000)$ goes entirely into $A_K$ under horizontal fragmentation. Under vertical fragmentation, joining $(17,\text{Mira},\text{Kathmandu})$ with $(17,5000)$ recovers it. Derived horizontal fragmentation can place the corresponding Payment rows at the same site as account 17 using their AcctID foreign key.

:::

### Distributed design, allocation and replication

**Model Set Q8 · 2082 Q4**

::: details Explain distributed database design techniques, especially replication and allocation.

A **top-down** design starts with global requirements and a global schema, then chooses fragments, copies and sites. A **bottom-up** design integrates existing local schemas, resolving differences in naming, keys and representations. Within either approach, **allocation** decides where to place each fragment and **replication** decides how many copies to maintain.

- **Nonreplicated allocation.** Store one copy, usually close to its main writers. This simplifies update coordination, while site outages can interrupt access.
- **Full replication.** Store copies at every participating site. Local reads and failover can improve, while storage and update coordination increase.
- **Partial replication.** Duplicate selected fragments at selected sites. For example, keep regional order writes near their owners and replicate a shared Product catalog to each branch.

**Synchronous replication** waits for the required replica acknowledgments before success. **Asynchronous replication** can acknowledge earlier but permits replica lag. Choose locations and copy policies from read/write patterns, latency, availability targets and consistency requirements.

**Worked allocation.** Suppose Kathmandu and Pokhara each write local Orders frequently, and both read Product prices frequently. Allocate each Orders fragment to its region, then replicate Product to both sites. Local orders and catalog queries can usually run without cross-site reads. If the catalog must reflect approved prices immediately, select an acknowledgement and read policy that provides the required consistency. If the business allows brief lag, asynchronous replication can reduce write latency. Include the cost of network traffic, storage, update coordination and recovery when choosing the allocation.

:::

### CAP theorem

**2082 Q5 (CAP part) · 2081 Q8 · 2079 Q12(a)**

::: details State CAP and explain the trade-off during a partition.

CAP states that when a network partition prevents some nodes from communicating, a distributed system cannot guarantee both **linearizable consistency** and **availability** for all requests to nonfailed nodes. Linearizability makes operations appear to take effect atomically between invocation and response. Availability requires requests to nonfailed nodes to complete with the operation's prescribed result. Partition tolerance means the model allows communication splits.

Suppose both replicas previously showed stock 10. A write sets stock to 9 on one side during a partition. To preserve consistency, the isolated replica may need to reject or wait on a read it cannot safely serve. If it answers immediately with stock 10 after the write has completed, it sacrifices linearizability. The trade-off arises during the partition.

| Choice during a partition | Consequence |
|---|---|
| Favor consistency and partition tolerance (CP) | Serve only requests for which a current result can be guaranteed. An isolated side may have to refuse service. |
| Favor availability and partition tolerance (AP) | Keep responding on both sides, allowing stale or divergent values and reconciling them as the design permits. |

For the stock example, a successful read after a completed write of 9 must reflect that write or a later one to remain linearizable. Returning the old value of 10 illustrates the loss of that guarantee. The choice concerns specific operations under a communication failure. Replication alone does not establish either guarantee.

:::

### NoSQL and document databases

**Model Set Q9 · 2082 Q6 · 2080 Q10 · 2079 Q10**

::: details Why use NoSQL systems, what are their characteristics, and how does a document store work?

**NoSQL** covers systems such as key–value, document, wide-column and graph databases. They can suit changing record shapes, large distributed workloads or access patterns built around aggregates and relationships. Common features include flexible schemas, partitioning, replication and data-model-specific query APIs. Transaction, consistency and query capabilities vary by engine. Denormalization can simplify reads while making updates to repeated data harder.

A **document database** stores and queries structured documents by ID and often by nested fields. For example, an order document can embed the purchased items.

```json
{"orderId": 42, "customerId": 7, "items": [{"sku": "DB101", "qty": 2}]}
```

Reading order 42 can retrieve its items in one fetch. A query can also match items.sku to find orders containing DB101 if the engine supports that path. Frequently updated information shared by many orders may be better stored separately and referenced.

**How a document design supports the workload.** Group fields that are usually retrieved together. For order 42, storing line items inside the order lets the application fetch the order and its items in one read. A nested-field index can support finding orders by stock-keeping unit. In MongoDB-style syntax, the query reads documents containing at least one matching item.

```javascript
db.orders.find({ "items.sku": "DB101" })
```

A document schema can evolve as new fields are introduced, and validation can still enforce required structure. Embedded data simplifies reads, while replicated shared attributes can be harder to keep current. Choose references for frequently updated shared information whose independent lifecycle matters.

:::

### Big Data and the three Vs

**2081 Q9 · 2080 Q12(a)**

::: details Define Big Data and explain the three Vs.

**Big Data** refers to workloads whose scale, arrival rate or diversity lead to specialized storage and processing approaches. **Volume** is the amount of data, such as years of sensor histories. **Velocity** is the rate at which data arrives and must be processed, such as continuous telemetry. **Variety** refers to different forms, such as tabular readings, JSON messages and images. A traffic monitoring service can face all three at once.

| Dimension | Traffic monitoring example | Processing implication |
|---|---|---|
| Volume | Years of camera footage and sensor logs | Partition storage and process history in parallel. |
| Velocity | New vehicle counts arrive continuously | Process events fast enough for congestion alerts. |
| Variety | The same system receives table rows, JSON messages and video | Use suitable formats and integrate data through shared identifiers and timestamps. |

A traffic dashboard can process current sensor events for alerts while a batch job analyzes historical patterns. Different characteristics shape different parts of the design.

:::

### MapReduce

**Model Set Q12(b) · 2081 Q12(a)**

::: details Explain MapReduce with an example.

**MapReduce** is a batch processing model in which parallel mappers emit intermediate key-value pairs. The framework groups values by key, and reducers process those groups. Partitioned input and retryable tasks support processing across machines. Repeated shuffles and batch overhead can make MapReduce inefficient for iterative or low-latency work.

**Worked example.** Count words in the documents 'data query' and 'data index'.

| Stage | Output in the word-count example |
|---|---|
| Map | Document 1 emits $(\text{data},1)$ and $(\text{query},1)$. Document 2 emits $(\text{data},1)$ and $(\text{index},1)$. |
| Shuffle and sort | Group the values as $(\text{data},[1,1])$, $(\text{index},[1])$ and $(\text{query},[1])$. |
| Reduce | Sum each group to produce $(\text{data},2)$, $(\text{index},1)$ and $(\text{query},1)$. |

All occurrences of a key reach the same reducer. Different keys or partitions can be handled in parallel. An optional local combiner can sum counts before transfer because summation preserves the result when applied in stages. The shuffle may still be expensive when intermediate data is large.

:::
