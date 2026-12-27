# Unit 6: Cloud Platforms and Applications

**CSC481 · 12 hours** · [Course syllabus](/cloud-computing/syllabus)

---

## Overview

This unit covers major cloud providers (AWS, Azure, GCP), their core services, and real-world application architectures.

---

## Web services and platform interfaces

A **web service** exposes application functionality through a network interface designed for software clients. Cloud teams use provider APIs to create and inspect resources and application APIs to offer domain operations. The control plane might create a storage bucket, while data-plane calls write objects. An interface contract defines requests, responses, authentication, errors and compatibility expectations.

**SOAP** uses structured envelopes, commonly XML. WSDL can describe operations and message schemas.

**REST** is an architectural style organized around resources, representations and a uniform interface. HTTP APIs commonly use GET for retrieval and PUT or DELETE for operations whose intended effect is idempotent. A POST may need an explicit client-generated idempotency key when clients retry. Transport encryption protects messages in transit, while authorization determines who may invoke an operation.

Retries with backoff, timeouts, limits and request tracing make failures easier to handle and diagnose.

**Worked API design.** A lab application submits images for thumbnail generation. POST /jobs accepts an object key, creates a job, and returns a job ID and 202 Accepted. GET /jobs/id reports state. A worker receives a queue message, fetches the object, writes a derived thumbnail to a predictable output key and marks completion.

Repeated deliveries update the same logical job. Use scoped identities for reads and writes. An expired credential or a missing source object should leave a meaningful result rather than an indefinitely pending status.

## Google App Engine

**App Engine** is a managed application platform on Google Cloud. A project’s application groups services. Deployments create versions of a service, and instances run those versions. Separating versions allows a test deployment, traffic migration and rollback. Application data that must survive a worker replacement belongs in durable backing services rather than instance-local temporary files.

| Environment | Typical choice | Design constraint |
|---|---|---|
| Standard | Supported sandboxed runtime for an HTTP app with variable load | Verify supported runtime, scaling configuration and filesystem behavior |
| Flexible | Container-based deployment for apps requiring more runtime flexibility | Account for VM-backed instance behavior, startup and operating costs |

A typical workflow writes the application and its deployment configuration, tests locally, deploys a version, sets traffic, and observes metrics and logs. Platform limits, quotas, data placement and runtime availability matter. Datastore-style document/entity data storage supports denormalized indexed queries.

Model queries and entity keys first, and avoid designs that direct all writes to a single hot item or range. A relational backend may fit when the application needs relational joins and constraints. The choice affects portability as well as cost.

## Microsoft Azure platform and management

**Azure Resource Manager (ARM)** is Azure’s management layer for deploying and operating resources. The management hierarchy includes management group, subscription, resource group, and resource scopes. A **resource group** organizes resources commonly managed together. A region locates resources according to the services’ placement rules. Resource group and member resources do not all have to share a location.

**Azure Cloud Shell** offers an authenticated shell environment with Azure tools. ARM templates and Bicep describe resource state declaratively so dev and production can use repeatable deployments with different parameters. Azure Monitor combines metrics, logs and alerts, with application telemetry and dependency data available through Application Insights. The Activity Log records subscription-level control-plane events.

A workload identity can access dependencies while role assignments restrict scope.

**Worked deployment.** Put a student portal’s App Service, database resources and monitoring in a group appropriate to their lifecycle. Place secrets in Key Vault and let the application read only the values it needs through managed identity. Deploy a separate test environment from the same template.

Monitor response latency, error rate and database pressure, and trace a slow request across application and database. Keep retention or backups with a deliberately chosen lifecycle so deleting a disposable test group does not remove production recovery data.

## Aneka platform

**Aneka** is distributed application middleware used in the course to illustrate programmable cloud resources. Its **container** is a service host on a participating machine. It differs from an OS container such as Docker. A node can host scheduler services, worker services or supporting infrastructure based on its role. A private installation can use owned computers.

An installation can also use rented resources or combine both when workload and connectivity allow.

| Aneka service layer | Main job | Example |
|---|---|---|
| Fabric | Discover and represent resources and provision compute capacity | Monitor eligible hosts and add a worker VM |
| Foundation | Provide shared middleware functions | Membership, storage, security, accounting and reporting |
| Application | Schedule and execute work for a programming model | Task jobs, distributed threads, or MapReduce work |

For a parameter sweep, the client supplies executable, input files and parameter combinations. Application services produce and queue tasks. Foundation services authorize work and track usage. Fabric services advertise available machines or provision additional capacity. Workers stage inputs, execute tasks and return results. Failed tasks can be retried under an appropriate output policy.

Aneka is especially suited to studying how middleware schedules computation across a pool and how programming models affect execution and limits.

**Worked sweep.** Run 160 independent simulations at 3 minutes each. With 20 equal workers and balanced tasks, ideal worker elapsed time is

$$
8\ \text{waves}\times3\ \text{minutes per wave}=24\ \text{minutes}.
$$

With only 12 local workers, at least 14 waves are needed, or 42 minutes. Renting 8 workers saves up to 18 idealized minutes before staging, startup and result transfer.

A workload with tightly coupled steps or repeatedly transferred large inputs might see less benefit.

## Scientific, business and consumer applications

Cloud scientific workloads include satellite-image processing, astronomical catalog analysis, climate ensembles and remote health monitoring. Independent ensembles suit task scheduling. Tight numerical solvers may need fast interconnects and specialized compute, and public cloud convenience does not remove data gravity or reproducibility requirements. Store input dataset versions, parameters and software builds for repeatable results.

Healthcare examples also require explicit access and data-governance planning.

Business workloads include ERP, sales analytics, payroll batch processing and retail order systems. For a shop, a managed application tier can scale during promotions, while a transactional data service stores inventory and orders. A queue moves emails and report generation out of the checkout path. Consumer workloads include photo backup, video streaming, gaming and collaborative documents.

A video service uses object storage, encoding jobs and edge delivery. A collaborative editor prioritizes synchronization and conflict handling. Subscription, advertising, consumption billing and free service tiers are possible business models, with costs from compute, storage, transfer and operational support.

### Open challenges

- **Interoperability** is the ability of systems to work together.
- **Portability** is the ability to move workloads or data with a manageable amount of change.

A container can make compute packaging portable while identity, database semantics and event APIs remain provider-specific. Cloud **federation** requires explicit trust, identity, routing, monitoring, data policies and service commitments across providers. A multi-cloud deployment can increase resilience for selected failures and also creates coordination and testing work.

Cost visibility requires allocating shared services and transfer to the workloads that use them. Sustainable operation involves utilization, power sources, facility and hardware efficiency, and demand timing. **Quality of service** requirements such as latency, throughput and recovery objectives remain workload-specific.

Managed runtimes and distributed frameworks reduce some operations but cannot remove partial failure, resource quotas, debugging complexity, governance, and dependent-service limits.

## Major Cloud Providers Comparison

| Aspect | **AWS** | **Azure** | **Google Cloud (GCP)** |
|--------|---------|-----------|------------------------|
| **Launch** | 2006 | 2010 | 2008 (GA 2011) |
| **Market Share** | ~32% | ~23% | ~10% |
| **Regions** | 33+ | 60+ | 38+ |
| **Availability Zones** | 105+ | 200+ | 115+ |
| **Strengths** | Maturity, breadth, enterprise | Hybrid, Windows, AD integration | Data/ML, Kubernetes, network |
| **Certifications** | Most extensive | Role-based | Role-based |

---

## AWS Core Services

### Compute
| Service | Description |
|---------|-------------|
| **EC2** | Virtual machines, multiple instance types |
| **Lambda** | Serverless functions |
| **ECS/EKS** | Container orchestration |
| **Fargate** | Serverless containers |
| **Batch** | Batch computing |
| **Lightsail** | Simple VPS |

### Storage
| Service | Type | Use Case |
|---------|------|----------|
| **S3** | Object | Static assets, backups, data lake |
| **EBS** | Block | EC2 volumes, databases |
| **EFS** | File (NFS) | Shared file storage |
| **FSx** | File (Windows/Lustre) | Windows apps, HPC |
| **Glacier** | Archive | Long-term backup |

### Database
| Service | Type |
|---------|------|
| **RDS** | Managed relational (MySQL, PostgreSQL, SQL Server, Oracle, Aurora) |
| **DynamoDB** | Managed NoSQL (key-value/document) |
| **ElastiCache** | In-memory (Redis, Memcached) |
| **Neptune** | Graph database |
| **DocumentDB** | MongoDB-compatible |
| **Keyspaces** | Cassandra-compatible |

### Networking
| Service | Function |
|---------|----------|
| **VPC** | Isolated network |
| **Route 53** | DNS, health checks |
| **CloudFront** | CDN |
| **ALB/NLB/CLB** | Load balancing (L7/L4) |
| **API Gateway** | REST/GraphQL APIs |
| **Direct Connect** | Dedicated network |
| **Transit Gateway** | Hub-spoke VPC connectivity |

### Security & Identity
| Service | Function |
|---------|----------|
| **IAM** | Identity & access |
| **Cognito** | User identity for apps |
| **KMS** | Key management |
| **Secrets Manager** | Secret rotation |
| **GuardDuty** | Threat detection |
| **Security Hub** | Centralized findings |
| **WAF** | Web app firewall |
| **Shield** | DDoS protection |

### Management & Monitoring
| Service | Function |
|---------|----------|
| **CloudWatch** | Metrics, logs, alarms |
| **CloudTrail** | API audit logs |
| **Config** | Resource compliance |
| **Systems Manager** | Ops automation |
| **CloudFormation** | IaC (YAML/JSON) |
| **CDK** | IaC (TypeScript, Python, etc.) |

---

## Azure Core Services

### Compute
| Service | AWS Equivalent |
|---------|----------------|
| **Virtual Machines** | EC2 |
| **Virtual Machine Scale Sets** | Auto Scaling Groups |
| **App Service** | Elastic Beanstalk |
| **Functions** | Lambda |
| **AKS** | EKS |
| **Container Instances** | Fargate |
| **Batch** | Batch |

### Storage
| Service | AWS Equivalent |
|---------|----------------|
| **Blob Storage** | S3 |
| **Disk Storage** | EBS |
| **Files** | EFS |
| **Archive Storage** | Glacier |
| **Data Lake Storage Gen2** | S3 + analytics |

### Database
| Service | AWS Equivalent |
|---------|----------------|
| **SQL Database** | RDS (SQL Server) |
| **Database for PostgreSQL/MySQL** | RDS |
| **Cosmos DB** | DynamoDB (multi-model) |
| **Cache for Redis** | ElastiCache |
| **MariaDB** | RDS |

### Networking
| Service | AWS Equivalent |
|---------|----------------|
| **Virtual Network** | VPC |
| **Load Balancer** | ALB/NLB |
| **Application Gateway** | ALB + WAF |
| **Front Door** | CloudFront + WAF |
| **VPN Gateway** | VPN |
| **ExpressRoute** | Direct Connect |
| **DNS** | Route 53 |

### Identity & Security
| Service | AWS Equivalent |
|---------|----------------|
| **Microsoft Entra ID (Azure AD)** | IAM + Cognito |
| **Key Vault** | KMS + Secrets Manager |
| **Microsoft Defender for Cloud** | GuardDuty + Security Hub |
| **WAF** | WAF |
| **DDoS Protection** | Shield |

---

## Google Cloud (GCP) Core Services

### Compute
| Service | AWS Equivalent |
|---------|----------------|
| **Compute Engine** | EC2 |
| **Cloud Run** | Fargate + Lambda |
| **GKE** | EKS |
| **Cloud Functions** | Lambda |
| **App Engine** | Elastic Beanstalk |
| **Batch** | Batch |

### Storage
| Service | AWS Equivalent |
|---------|----------------|
| **Cloud Storage** | S3 |
| **Persistent Disk** | EBS |
| **Filestore** | EFS |
| **Cloud Storage Archive** | Glacier |

### Database
| Service | AWS Equivalent |
|---------|----------------|
| **Cloud SQL** | RDS |
| **Cloud Spanner** | Aurora (global, SQL) |
| **Firestore** | DynamoDB (document) |
| **Bigtable** | DynamoDB (wide-column) |
| **Memorystore** | ElastiCache |
| **AlloyDB** | PostgreSQL-compatible |

### Networking
| Service | AWS Equivalent |
|---------|----------------|
| **VPC** | VPC |
| **Cloud Load Balancing** | ALB/NLB (global) |
| **Cloud CDN** | CloudFront |
| **Cloud DNS** | Route 53 |
| **Cloud Interconnect** | Direct Connect |
| **Network Connectivity Center** | Transit Gateway |

### Data & AI (GCP Strength)
| Service | Function |
|---------|----------|
| **BigQuery** | Serverless data warehouse |
| **Dataflow** | Managed Apache Beam (stream/batch) |
| **Dataproc** | Managed Spark/Hadoop |
| **Vertex AI** | ML platform (training, deployment) |
| **AutoML** | No-code ML |
| **Looker** | BI/Analytics |

---

## Multi-Cloud & Hybrid Strategies

### Why Multi-Cloud?
- **Avoid vendor lock-in**
- **Best-of-breed services**
- **Regulatory compliance** (data residency)
- **Disaster recovery** (provider failure)
- **Cost optimization** (spot markets)

### Challenges
- **Complexity** - Multiple APIs, tools
- **Skills** - Expertise across providers
- **Networking** - Inter-cloud connectivity
- **Security** - Consistent policies
- **Cost management** - Unified billing

### Tools
| Category | Tools |
|----------|-------|
| **IaC** | Terraform, Pulumi, Crossplane |
| **Kubernetes** | Anthos, Rancher, Tanzu |
| **Management** | CloudBolt, Morpheus, Scalr |
| **Security** | Prisma Cloud, Wiz, Orca |
| **Cost** | CloudHealth, Cloudability, Finout |

---

## Reference Architectures

### 1. 3-Tier Web Application (AWS)
```mermaid
graph TB
    subgraph "Public Subnet"
        ALB[ALB]
        NAT[NAT Gateway]
    end

    subgraph "Private Subnet - App"
        ASG[Auto Scaling Group<br/>EC2 / ECS]
    end

    subgraph "Private Subnet - Data"
        RDS[(RDS Multi-AZ)]
        ElastiCache[(ElastiCache)]
    end

    subgraph "Public Subnet - Static"
        S3[S3 + CloudFront]
    end

    User --> Route53[Route 53] --> ALB
    ALB --> ASG
    ASG --> RDS
    ASG --> ElastiCache
    ASG --> S3
```

### 2. Serverless Event Processing (AWS)
```mermaid
graph LR
    S3[S3 Upload] --> Lambda1[Lambda: Process]
    Lambda1 --> SQS[SQS Queue]
    SQS --> Lambda2[Lambda: Transform]
    Lambda2 --> DynamoDB[(DynamoDB)]
    Lambda2 --> SNS[SNS Topic]
    SNS --> Email[Email/Slack]
```

### 3. Microservices on Kubernetes (GKE)
```mermaid
graph TB
    Ingress[Cloud Load Balancer] --> Gateway[API Gateway / Istio]
    Gateway --> SvcA[Service A]
    Gateway --> SvcB[Service B]
    Gateway --> SvcC[Service C]

    SvcA --> SQL[(Cloud SQL)]
    SvcB --> Redis[(Memorystore)]
    SvcC --> PubSub[Pub/Sub] --> SvcA

    Monitoring[Cloud Monitoring] -.-> All
    Logging[Cloud Logging] -.-> All
    Trace[Cloud Trace] -.-> All
```

### 4. Data Analytics Pipeline (GCP)
```mermaid
graph LR
    Source[Data Sources] --> PubSub[Pub/Sub]
    PubSub --> Dataflow[Dataflow<br/>Apache Beam]
    Dataflow --> BigQuery[(BigQuery)]
    BigQuery --> Looker[Looker / Data Studio]
    BigQuery --> VertexAI[Vertex AI<br/>ML Models]
```

---

## Migration Strategies (6 R's)

| Strategy | Description | Effort | Risk |
|----------|-------------|--------|------|
| **Rehost (Lift & Shift)** | Move as-is to VMs | Low | Medium |
| **Replatform** | Minor optimizations (managed DB) | Medium | Low |
| **Repurchase** | Move to SaaS (e.g., CRM → Salesforce) | Medium | Low |
| **Refactor** | Re-architect for cloud-native | High | High |
| **Retire** | Decommission unused | Low | None |
| **Retain** | Keep on-prem (for now) | None | None |

### Migration Tools
| Tool | Purpose |
|------|---------|
| **AWS Migration Hub** | Track migrations |
| **AWS Server Migration Service** | VM replication |
| **AWS Database Migration Service** | DB migration |
| **Azure Migrate** | Assessment + migration |
| **Google Migrate for Compute Engine** | VM migration |
| **Anthos Migrate** | VM → Containers |

---

## Cost Optimization

### Strategies
| Strategy | Description |
|----------|-------------|
| **Right-sizing** | Match instance to workload |
| **Reserved Instances/Savings Plans** | 1-3 year commitment |
| **Spot/Preemptible** | Fault-tolerant workloads |
| **Auto-scaling** | Scale to demand |
| **Storage tiering** | Move cold data to cheaper tiers |
| **Delete unused** | Snapshots, volumes, IPs, load balancers |

### Tools
| Provider | Tool |
|----------|------|
| **AWS** | Cost Explorer, Compute Optimizer, Trusted Advisor |
| **Azure** | Cost Management, Advisor |
| **GCP** | Cost Management, Recommender |
| **Third-party** | CloudHealth, Cloudability, Finout |

---

## Exam preparation

- **Short answer:** Define a web service, App Engine service and version, Azure resource group, and Aneka container.
- **Long answer:** Draw Aneka’s layers and trace a parameter sweep from submission to result collection. Explain which services own scheduling, identity and provisioning.
- **Compare:** Choose App Engine, Azure App Service, or a self-managed cluster for a portal that needs a supported runtime and has variable demand. Discuss portability, deployment, data and operating responsibility.
- **Design:** Design a satellite imagery pipeline or a video service. Identify compute, storage, task segmentation, cost and security trade-offs.
- **Numerical:** A parameter sweep has 96 independent tasks taking 5 minutes each and uses 12 identical workers. Ideal completion is 40 minutes before input transfer, scheduling and output processing.

[App Engine documentation](https://docs.cloud.google.com/appengine/docs/standard/overview) · [Azure Resource Manager documentation](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/overview) · [Buyya, Vecchiola and Selvi, Mastering Cloud Computing](https://shop.elsevier.com/books/mastering-cloud-computing/buyya/978-0-12-411454-8).

## Resources

- [Unit 6 PDF](/resources/cloud-computing/Unit%206%20-%20Cloud%20Platforms%20and%20Applications%20%281%29.pdf)
- [Related: Cloud Architecture](/cloud-computing/unit-2)
- [Related: Security](/cloud-computing/unit-5)
- [Lab Resources](/cloud-computing/lab)

---

## Practice Questions

1. Map these AWS services to Azure and GCP equivalents: EC2, S3, RDS, Lambda, VPC, IAM, CloudFront, Route 53.

2. Design a highly available 3-tier architecture on AWS with multi-AZ deployment.

3. Explain the 6 R's of cloud migration. When would you use "Refactor" vs "Replatform"?

4. Design a serverless image processing pipeline on AWS (S3 → Lambda → DynamoDB).

5. Compare BigQuery (GCP) vs Redshift (AWS) vs Synapse (Azure) for data warehousing.

6. List 5 cost optimization strategies with specific AWS/Azure/GCP implementations.