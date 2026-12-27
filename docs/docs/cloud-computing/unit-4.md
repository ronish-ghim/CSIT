# Unit 4: Cloud Programming Models

**Course:** Cloud Computing  
**Priority:** High  
**Source:** `Unit 4 - Cloud Programming Models.pdf`

---

## Overview

Cloud programming models define how applications are developed, deployed, and scaled in cloud environments.

---

## Programming Model Evolution

```
Traditional → Virtualized → Cloud-Native → Serverless
    │            │            │              │
Monolith    VM-based      Microservices   Functions
Scale-up    Scale-up      Scale-out       Auto-scale
Manual      Semi-auto     Containerized   Fully managed
```

---

## 1. MapReduce (Batch Processing)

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
| **Sort** | Sort intermediate values by key |
| **Reduce** | Aggregate values per key → output |

### Example: Word Count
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
| **Spark** | In-memory processing (replacement) |

---

## 2. Apache Spark (In-Memory Processing)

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

## 3. Dataflow Models (Streaming)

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

## 4. Microservices Architecture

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

## 5. Serverless / FaaS (Function as a Service)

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

## 6. Container Orchestration (Kubernetes)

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

## 7. Service Mesh (Istio/Linkerd)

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

## Exam Focus

| Topic | Weight | Key Points |
|-------|--------|------------|
| MapReduce | High | Phases, word count example, limitations |
| Spark | Very High | RDD, transformations/actions, components |
| Streaming | High | Event-time, windowing, watermarks |
| Microservices | High | Principles, communication patterns |
| Serverless | Very High | Characteristics, providers, patterns, cold start |
| Kubernetes | High | Core objects, deployment, HPA |
| Service Mesh | Medium | Sidecar, control plane, features |

---

## Resources

- 📄 [Unit 4 PDF](/resources/cloud-computing/Unit%204%20-%20Cloud%20Programming%20Models.pdf)
- 🔗 [Related: Virtualization](/cloud-computing/unit-3)
- 🔗 [Related: Security](/cloud-computing/unit-5)

---

## Practice Questions

1. Explain MapReduce phases with a diagram. Why is Spark faster than MapReduce?

2. Write Spark code to find average salary per department from an Employee dataset.

3. Compare tumbling, sliding, and session windows in stream processing.

4. Design a microservices architecture for an e-commerce system. Show communication patterns.

5. Explain serverless cold start problem. List 4 mitigation strategies.

6. Write a Kubernetes Deployment + Service YAML for a 3-replica web app with resource limits.