# Unit 6: Cloud Platforms and Applications

**Course:** Cloud Computing  
**Priority:** High  
**Source:** `Unit 6 - Cloud Platforms and Applications (1).pdf`

---

## Overview

This unit covers major cloud providers (AWS, Azure, GCP), their core services, and real-world application architectures.

---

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

## Exam Focus

| Topic | Weight | Key Points |
|-------|--------|------------|
| AWS Core Services | Very High | EC2, S3, RDS, Lambda, VPC, IAM |
| Azure Core Services | High | VM, Blob, SQL DB, Functions, VNet, Entra ID |
| GCP Core Services | High | Compute Engine, Cloud Storage, BigQuery, Cloud Run |
| Service Mapping | High | AWS ↔ Azure ↔ GCP equivalents |
| Reference Architectures | High | 3-tier, serverless, microservices, data pipeline |
| Migration Strategies | Medium | 6 R's, tools |
| Cost Optimization | Medium | Right-sizing, RI/SP, Spot, tiering |

---

## Resources

- 📄 [Unit 6 PDF](../Unit 6 - Cloud Platforms and Applications (1).pdf)
- 🔗 [Related: Cloud Architecture](/cloud-computing/unit-2)
- 🔗 [Related: Security](/cloud-computing/unit-5)
- 🔗 [Lab Resources](/cloud-computing/lab)

---

## Practice Questions

1. Map these AWS services to Azure and GCP equivalents: EC2, S3, RDS, Lambda, VPC, IAM, CloudFront, Route 53.

2. Design a highly available 3-tier architecture on AWS with multi-AZ deployment.

3. Explain the 6 R's of cloud migration. When would you use "Refactor" vs "Replatform"?

4. Design a serverless image processing pipeline on AWS (S3 → Lambda → DynamoDB).

5. Compare BigQuery (GCP) vs Redshift (AWS) vs Synapse (Azure) for data warehousing.

6. List 5 cost optimization strategies with specific AWS/Azure/GCP implementations.