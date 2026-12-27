# Unit 4: Cloud Programming Models

**CSC481 · 12 hours** · [Course syllabus](/cloud-computing/syllabus)

---

## Overview

Cloud programming models define how applications are developed, deployed, and scaled in cloud environments.

---

## Thread programming

- A **process** has its own address space and operating-system resources.
- A **thread** is a schedulable execution flow within a process, with its own instruction pointer, registers and stack.

Threads in a process usually share global data, heap and open resources. Typical life-cycle states are ready, running, blocked and terminated.

**Concurrency** allows work to overlap in time. **Parallelism** executes work simultaneously on different compute resources. Data parallelism applies similar operations to partitions of a dataset. Task parallelism can run distinct operations concurrently.

Shared mutable state introduces **race conditions**. If two threads read counter = 40 before either increments it, both can store 41, losing a result.

- A **critical section** protects the update using a mutex or an atomic operation.
- A condition variable coordinates waiting for a predicate.
- A semaphore limits concurrent entry to a finite resource.
- A thread pool bounds the number of workers.
- Deadlock can occur when threads each hold a lock needed by the other; consistent lock ordering avoids the circular wait in that example.

Too much synchronization reduces concurrency.

### Worked example: shared counter

```python
from concurrent.futures import ThreadPoolExecutor
from threading import Lock

total = 0
lock = Lock()

def add_one(_):
    global total
    with lock:
        total += 1

with ThreadPoolExecutor(max_workers=4) as workers:
    list(workers.map(add_one, range(100)))

assert total == 100
```

The lock preserves correctness, while all increments serialize. One improvement for a computational workload is to accumulate independently and merge once per worker. This Python example demonstrates synchronization. It does not promise CPU speedup from threads under a particular interpreter configuration. Distributed-thread systems offer thread-like abstractions across machines but must move data and handle partial failure.

An ordinary shared pointer does not automatically refer to the same memory on a remote machine.

## Task programming

A **task** is a schedulable unit of work with explicit inputs, requirements and a result. It can run in a thread, a process or on another host.

- A **bag of tasks** contains mutually independent jobs, such as rendering separate frames.
- A **parameter sweep** runs the same model on different settings.

A workflow is often modeled as a directed acyclic graph. A node becomes ready once its required predecessors complete. The scheduler can account for data locality, resource requirements, priority and deadlines. Retrying an idempotent task is easier than retrying one that independently issues irreversible side effects.

**Worked schedule.** Six simulation jobs need 9, 8, 7, 4, 3 and 2 minutes. Put jobs 9+2 and 8+3 on two workers and 7+4 on the third. All finish at 11 minutes, matching the lower bound of 33/3.

A two-minute aggregation task that requires all six results starts at minute 11, so the full workflow takes 13 minutes before transfer or startup overhead. In Aneka’s task model, a scheduler dispatches eligible tasks, execution services run them, and the client collects results and handles failures.

## MapReduce programming

### Model
```
Input → Map → Shuffle/Sort → Reduce → Output
```

### MapReduce Phases
| Phase | Function |
|-------|----------|
| **Input Split** | Divide input into chunks |
| **Map** | Process each split → (key, value) pairs |
| **Shuffle** | Group by key, transfer to reducers |
| **Sort** | Sort records by intermediate key |
| **Reduce** | Aggregate values per key → output |

### Example: Word Count

In this framework-level sketch, emit hands a record to the runtime. Use the supplied streaming scripts in the [practical guide](/cloud-computing/lab) for a runnable version.

```python
# Map
def map(doc_id, text):
    for word in text.split():
        emit(word, 1)

# Reduce
def reduce(word, counts):
    emit(word, sum(counts))
```

### Hadoop Ecosystem
| Component | Function |
|-----------|----------|
| **HDFS** | Distributed file system |
| **YARN** | Resource manager, scheduler |
| **MapReduce** | Batch processing engine |
| **Hive** | SQL on Hadoop |
| **Pig** | Data flow scripting |
| **HBase** | NoSQL on HDFS |
| **Spark** | Distributed processing engine that can reuse cached data |

---

## MapReduce efficiency and enterprise batch processing

The **partitioner** maps intermediate keys to reducers. Each key must go to one reduce group. An optional **combiner** performs local aggregation before network transfer. It can run zero or multiple times, so its output must be safe to reduce again. Sum is suitable. To combine means, emit a pair containing the sum and count:

$$
(\text{sum},\;\text{count})
$$

**Shuffle** transfers records to reducers, while sorting groups values by key. A skewed key can leave one worker with most of the work. A straggler may also be caused by a slow host. Speculative execution can rerun such a task where appropriate; duplicated side effects require special handling.

HDFS stores data blocks, while YARN manages resources and containers for jobs.

**Speedup** compares elapsed time for the same workload.

$$
S(p)=\frac{T(1)}{T(p)}
$$

**Parallel efficiency** measures speedup per worker.

$$
E(p)=\frac{S(p)}{p}
$$

**Amdahl’s law** gives idealized fixed-workload speedup, where $s$ is the serial fraction:

$$
\frac{1}{s+(1-s)/p}
$$

With $s = 0.10$ and 8 workers, ideal speedup is about 4.71 and efficiency is 58.8%.

A fixed-workload serial fraction of 10% caps speedup at 10 even with increasing workers in this model. **Gustafson’s law** instead examines scaled work at roughly fixed runtime. If the serial fraction measured in the parallel run is 0.10 on 8 workers, scaled speedup is

$$
8-0.10(8-1)=7.3.
$$

The fraction definitions are tied to their different measurement settings.

**Worked measurement.** A log job takes 120 minutes on one worker and 24 on eight. Speedup is 5 and efficiency is 62.5%. At 16 workers it takes 19 minutes, giving about 6.32 speedup and 39.5% efficiency. More workers cut elapsed time but reduce efficiency and increase total worker-minutes from 192 to 304.

Explain overhead using job startup, HDFS reads, intermediate serialization, shuffle, possible spill to disk, and the slowest reducer.

### Enterprise batch case: daily billing

A telecom operator produces a daily billing summary from usage records. **Extract** obtains a bounded, immutable set of records and identifies their batch. **Transform** parses and validates fields, sends errors to an exception dataset, groups usage by account and computes units and amounts.

**Load** writes results to staging, checks total source and output amounts, then publishes a batch version. An idempotent batch ID and atomic publication or checkpoint protect reruns from double billing.

For input records A:20, B:15 and A:5, emit (A,20), (B,15), and (A,5). The shuffle groups A with [20,5] and B with [15]. Reduce produces A:25 and B:15. If events can arrive twice, deduplicate by event identity before summing. Distributed batch processing suits high-volume workloads whose completion deadline allows a scheduled run.

A modest dataset can be cheaper and simpler to process in one relational database, while a real-time fraud decision may need streaming.

| Dimension | Thread | Task | MapReduce |
|---|---|---|---|
| Main abstraction | Execution flow and shared-state coordination | Explicit unit of scheduled work | Keyed transformation and grouped aggregation |
| Common locality | One process or host | Local or distributed workers | Distributed data partitions and shuffle |
| Programmer controls | Locks, shared state and execution | Task inputs, dependencies and result handling | Mapper, reducer and optional partition or combine logic |
| Best fit | Shared-memory or I/O concurrency | Independent or graph-structured jobs | Large batch scans, grouping and aggregation |
| Key overhead | Contention and switching | Scheduling, transfer and retries | Startup, sorting, shuffle and skew |

The earlier Spark, streaming, microservices, serverless and orchestration sections extend these distinctions. Spark’s reusable distributed datasets help iterative processing. Streaming handles unbounded records with explicit time semantics. Microservices organize deployment boundaries. Serverless functions package independently invoked operations. These solve different problems even when they all rely on distributed scheduling.

## Apache Spark (In-Memory Processing)

### RDD (Resilient Distributed Dataset)
- **Immutable** distributed collection
- **Lineage** for fault tolerance
- **Lazy evaluation** - transformations build DAG

```text
// Word Count in Spark
val text = sc.textFile("hdfs://input")
val counts = text.flatMap(line => line.split(" "))
                 .map(word => (word, 1))
                 .reduceByKey(_ + _)
counts.saveAsTextFile("hdfs://output")
```

### Spark Components
| Component | Description |
|-----------|-------------|
| **Spark Core** | RDD, scheduling, memory management |
| **Spark SQL** | DataFrames, Datasets, SQL queries |
| **Spark Streaming** | Micro-batch streaming |
| **MLlib** | Machine learning library |
| **GraphX** | Graph processing |

### Transformations vs Actions
| Type | Examples | Lazy? |
|------|----------|-------|
| **Transformations** | map, filter, join, groupBy | Yes |
| **Actions** | count, collect, saveAsTextFile | No (trigger execution) |

---

## Dataflow Models (Streaming)

### Apache Flink / Google Dataflow / Apache Beam

**Event-Time vs Processing-Time**
```mermaid
graph LR
    A[Events] --> B{Windowing}
    B --> C[Tumbling Window]
    B --> D[Sliding Window]
    B --> E[Session Window]
    C --> F[Aggregation]
    D --> F
    E --> F
```

### Window Types
| Window | Description |
|--------|-------------|
| **Tumbling** | Fixed size, non-overlapping |
| **Sliding** | Fixed size, overlapping |
| **Session** | Activity-based, gap-defined |

### Watermarks
- Track event-time progress
- Handle late events
- Trigger window emission

---

## Microservices Architecture

### Principles
| Principle | Description |
|-----------|-------------|
| **Single Responsibility** | One service, one business capability |
| **Loose Coupling** | API contracts, async messaging |
| **High Cohesion** | Related functionality together |
| **Autonomy** | Independent deploy, scale, fail |
| **Observability** | Logs, metrics, traces |

### Service Communication
| Pattern | Protocol | Use Case |
|---------|----------|----------|
| **Sync (RPC)** | gRPC, REST | Query, command |
| **Async (Messaging)** | Kafka, RabbitMQ | Events, notifications |
| **Event Sourcing** | Kafka, EventStore | Audit, replay |

### API Gateway
```mermaid
graph TB
    Client --> GW[API Gateway]
    GW --> S1[User Service]
    GW --> S2[Order Service]
    GW --> S3[Payment Service]
    GW --> S4[Inventory Service]

    GW -.-> Auth[Auth/Rate Limit]
    GW -.-> Log[Logging/Monitoring]
```

---

## Serverless / FaaS (Function as a Service)

### Characteristics
- **No server management**
- **Event-driven** - HTTP, queue, timer, storage events
- **Auto-scaling** - 0 to N instantly
- **Pay-per-execution** - Millisecond billing
- **Stateless** - External state (DB, cache)

### Providers Comparison

| Feature | AWS Lambda | Azure Functions | Google Cloud Functions |
|---------|------------|-----------------|------------------------|
| **Languages** | Node, Python, Java, Go, .NET, Ruby | C#, JS, Python, Java, PowerShell | Node, Python, Go, Java |
| **Max Duration** | 15 min | 10 min (consumption) | 9 min (1st gen), 60 min (2nd) |
| **Memory** | 128MB - 10GB | 128MB - 1.5GB | 128MB - 8GB |
| **Cold Start** | ~100-500ms | ~1-5s | ~100-500ms |
| **Triggers** | 200+ | 100+ | 50+ |

### Serverless Patterns

```mermaid
graph TB
    subgraph "API Pattern"
        API[API Gateway] --> F1[Function]
        F1 --> DB[(DynamoDB)]
    end

    subgraph "Event Pattern"
        SQS[SQS/EventBridge] --> F2[Function]
        F2 --> S3[S3/DB]
    end

    subgraph "Stream Pattern"
        Kinesis[Kinesis] --> F3[Function]
        F3 --> ES[Elasticsearch]
    end
```

### Cold Start Mitigation
- **Provisioned Concurrency** (AWS) / **Premium Plan** (Azure)
- **Keep warm** - Scheduled invocations
- **Smaller packages** - Minimize dependencies
- **SnapStart** (AWS Java) / **Fast Startup** (Azure)

---

## Container Orchestration (Kubernetes)

### Core Concepts

| Object | Description |
|--------|-------------|
| **Pod** | Smallest unit, 1+ containers |
| **Deployment** | Rolling updates, rollback |
| **Service** | Stable IP, load balancing |
| **ConfigMap/Secret** | Configuration |
| **PVC/PV** | Persistent storage |
| **Ingress** | HTTP(S) routing |
| **HPA** | Horizontal Pod Autoscaler |

### Deployment Example
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web-app
  template:
    metadata:
      labels:
        app: web-app
    spec:
      containers:
      - name: web
        image: myapp:v1
        ports:
        - containerPort: 8080
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
---
apiVersion: v1
kind: Service
metadata:
  name: web-app
spec:
  selector:
    app: web-app
  ports:
  - port: 80
    targetPort: 8080
  type: ClusterIP
```

---

## Service Mesh (Istio/Linkerd)

```mermaid
graph TB
    subgraph "Data Plane"
        P1[Pod] --> S1[Sidecar Proxy]
        P2[Pod] --> S2[Sidecar Proxy]
        S1 <--> S2
    end

    subgraph "Control Plane"
        CP[Control Plane]
        CP --> S1
        CP --> S2
    end
```

| Feature | Description |
|---------|-------------|
| **Traffic Management** | Routing, retries, timeouts, fault injection |
| **Security** | mTLS, cert rotation, authorization |
| **Observability** | Metrics, logs, distributed tracing |

---

## Exam preparation

- **Short answer:** Define process, thread, critical section, task, combiner and shuffle. Explain why a combiner cannot simply average local averages.
- **Long answer:** Compare thread, task and MapReduce programming in terms of memory, synchronization, scheduling and failure handling. Select a model for a shared counter, image rendering and multi-terabyte log aggregation.
- **Numerical:** A job takes 96 minutes on one worker and 18 on eight. Speedup is 5.33 and efficiency is 66.7%. Explain how a single skewed reducer can constrain both.
- **Design problem:** Draw the stages of a nightly sales ETL pipeline. Explain how to handle malformed records, duplicates, retries and validation before publication.

[Reading: Apache Hadoop MapReduce Tutorial](https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html).

## Resources

- [Unit 4 PDF](/resources/cloud-computing/Unit%204%20-%20Cloud%20Programming%20Models.pdf)
- [Related: Virtualization](/cloud-computing/unit-3)
- [Related: Security](/cloud-computing/unit-5)

---

## Practice Questions

1. Explain MapReduce phases with a diagram. Why is Spark faster than MapReduce?

2. Write Spark code to find average salary per department from an Employee dataset.

3. Compare tumbling, sliding, and session windows in stream processing.

4. Design a microservices architecture for an e-commerce system. Show communication patterns.

5. Explain serverless cold start problem. List 4 mitigation strategies.

6. Write a Kubernetes Deployment + Service YAML for a 3-replica web app with resource limits.