# Cloud Computing - Syllabus

**Source:** [cc_syllabus.md](https://github.com/ronish-ghim/CSIT/blob/main/Cloud_Computing/cc_syllabus.md)

---

## Course Information

| Detail | Information |
|--------|-------------|
| **Course Code** | CSC-410 |
| **Course Name** | Cloud Computing |
| **Semester** | 8th Semester |
| **Credit Hours** | 3 (Theory) + 1 (Practical) |
| **Prerequisites** | Computer Networks, Operating Systems, Distributed Systems |

---

## Detailed Syllabus

### Unit 1: Introduction to Cloud Computing (6 hours)
- **Cloud Computing Definition** - NIST model, essential characteristics
- **Service Models** - IaaS, PaaS, SaaS (SPI model)
- **Deployment Models** - Public, Private, Hybrid, Community
- **Cloud Reference Architecture** - Layers and components
- **Benefits & Challenges** - Cost, scalability, security, vendor lock-in
- **Cloud Economics** - CapEx vs OpEx, TCO, pricing models

### Unit 2: Cloud Computing Architecture (8 hours)
- **Reference Architecture Layers** - Physical, Virtualization, Management, Service
- **OpenStack Architecture** - Core services (Nova, Neutron, Cinder, Swift, Keystone, Glance, Horizon)
- **Data Center Design** - Network topology (spine-leaf), rack design, power/cooling
- **High Availability** - Redundancy levels, failure domains, HA patterns
- **Security Architecture** - Defense in depth, Zero Trust, compliance frameworks

### Unit 3: Cloud Virtualization Technology (10 hours)
- **Hypervisors** - Type 1 vs Type 2, examples (ESXi, Hyper-V, KVM, Xen)
- **CPU Virtualization** - Full virtualization, paravirtualization, hardware-assisted (VT-x, AMD-V, EPT)
- **Memory Virtualization** - Shadow page tables, nested paging, ballooning, KSM, compression
- **Storage Virtualization** - Formats (VMDK, VHDX, QCOW2), thin/thick provisioning, backends
- **Network Virtualization** - VLAN, VXLAN, GENEVE, SR-IOV, virtual switches (OVS, vSwitch)
- **Container Virtualization** - Namespaces, cgroups, Docker, Kubernetes basics
- **Nested Virtualization** - Use cases, requirements

### Unit 4: Cloud Programming Models (10 hours)
- **MapReduce** - Phases, Hadoop ecosystem, limitations
- **Apache Spark** - RDD, transformations/actions, components (SQL, Streaming, MLlib)
- **Stream Processing** - Event-time vs processing-time, windowing (tumbling, sliding, session), watermarks
- **Microservices** - Principles, communication patterns (sync/async), API Gateway
- **Serverless/FaaS** - Characteristics, providers (Lambda, Functions, Cloud Functions), patterns, cold start
- **Container Orchestration** - Kubernetes core objects (Pod, Deployment, Service, ConfigMap, PVC, Ingress, HPA)
- **Service Mesh** - Sidecar pattern, Istio/Linkerd, traffic management, security, observability

### Unit 5: Cloud Security (8 hours)
- **Shared Responsibility Model** - By service model (SaaS/PaaS/IaaS)
- **Identity & Access Management** - Least privilege, MFA, roles, policies, condition keys
- **Data Protection** - Encryption (at rest/transit/use), key hierarchy, tokenization
- **Network Security** - VPC/VNet, Security Groups/NACL/NSG, Zero Trust, DDoS protection
- **Application Security** - SDLC, container security, serverless security
- **Compliance & Governance** - ISO 27001, SOC 2, PCI DSS, HIPAA, GDPR, FedRAMP, policy engines
- **Incident Response** - Cloud-specific challenges, response framework

### Unit 6: Cloud Platforms and Applications (10 hours)
- **AWS Core Services** - Compute, Storage, Database, Networking, Security, Management
- **Azure Core Services** - Compute, Storage, Database, Networking, Identity, Security
- **Google Cloud Core Services** - Compute, Storage, Database, Networking, Data/AI
- **Service Mapping** - AWS ↔ Azure ↔ GCP equivalents
- **Reference Architectures** - 3-tier, serverless, microservices, data analytics pipeline
- **Migration Strategies** - 6 R's (Rehost, Replatform, Repurchase, Refactor, Retire, Retain)
- **Cost Optimization** - Right-sizing, RI/SP, Spot, auto-scaling, storage tiering, tools

---

## Practical Syllabus

| Lab | Topic | Hours |
|-----|-------|-------|
| 1 | AWS Account Setup & IAM | 2 |
| 2 | EC2 Web Server Deployment | 2 |
| 3 | S3 Static Website Hosting | 2 |
| 4 | VPC & Networking | 4 |
| 5 | RDS Database Connectivity | 2 |
| 6 | Lambda & Serverless Functions | 2 |
| 7 | Auto Scaling & Load Balancing | 4 |
| 8 | CloudFormation / Infrastructure as Code | 2 |
| 9 | Monitoring & Logging (CloudWatch) | 2 |
| 10 | Docker & Container Basics | 2 |
| **Total** | | **24 hours** |

---

## Textbooks & References

### Primary Textbooks
1. **Cloud Computing: Concepts, Technology & Architecture** - Thomas Erl, Zaigham Mahmood, Ricardo Puttini (Prentice Hall)
2. **Cloud Computing Bible** - Barrie Sosinsky (Wiley)
3. **Mastering Cloud Computing** - Rajkumar Buyya, Christian Vecchiola, S. Thamarai Selvi (McGraw Hill)

### Reference Books
1. **AWS Certified Solutions Architect Official Study Guide** - Ben Piper, David Clinton
2. **Google Cloud Certified Professional Cloud Architect** - Dan Sullivan
3. **Microsoft Azure Architect Technologies** - Saurabh Pant
4. **Kubernetes Up & Running** - Kelsey Hightower, Brendan Burns, Joe Beda
5. **Designing Data-Intensive Applications** - Martin Kleppmann

### Online Resources
- AWS Well-Architected Framework
- Azure Architecture Center
- Google Cloud Architecture Framework
- CNCF Landscape
- Cloud Security Alliance (CSA) Guidance

---

## Assessment Scheme

| Component | Weight | Details |
|-----------|--------|---------|
| **Mid-term Exam** | 20% | Theory (Units 1-3) |
| **Final Exam** | 40% | Theory (All units) |
| **Practical Exam** | 20% | Lab tasks (VPC, EC2, Lambda, etc.) |
| **Assignments/Quizzes** | 10% | Regular assessments |
| **Project/Presentation** | 10% | Cloud architecture design / migration plan |

---

## Exam Pattern (Theory)

| Section | Questions | Marks Each | Total |
|---------|-----------|------------|-------|
| **Section A** | 10 (Short) | 2 | 20 |
| **Section B** | 5 (Medium) | 6 | 30 |
| **Section C** | 3 (Long) | 10 | 30 |
| **Total** | | | **80** |

**Pass Marks:** 32/80 (40%)

---

## Important Topics for Exam (Priority)

### Very High Priority (Likely 10-mark questions)
1. **Cloud Service Models** - Detailed comparison, use cases
2. **Virtualization** - Hypervisor types, CPU/Memory/Storage/Network virtualization
3. **MapReduce vs Spark** - Architecture, RDD, performance
4. **Serverless Architecture** - FaaS, event sources, patterns, cold start
5. **Cloud Security** - Shared responsibility, IAM, encryption, Zero Trust
6. **Kubernetes** - Core objects, deployment strategies, HPA

### High Priority (6-mark questions)
1. **Deployment Models** - Public/Private/Hybrid/Community
6. **OpenStack Architecture** - Core services
7. **VXLAN** - Frame format, control plane, vs VLAN
8. **Microservices** - Principles, API Gateway, communication
9. **Reference Architectures** - 3-tier, serverless, data pipeline
10. **Migration Strategies** - 6 R's with examples

### Medium Priority (2-mark questions)
1. **NIST Characteristics** - 5 essential characteristics
2. **CapEx vs OpEx** - Cloud economics
3. **Container vs VM** - Comparison table
4. **Compliance Frameworks** - ISO 27001, SOC 2, GDPR
5. **Cost Optimization** - Strategies and tools

---

## Practical Exam Pattern

| Task Type | Example | Marks |
|-----------|---------|-------|
| **Infrastructure Setup** | Create VPC with public/private subnets, IGW, NAT | 30% |
| **Compute Deployment** | Launch EC2 with user data, configure SG | 20% |
| **Serverless** | Create Lambda + API Gateway, test | 20% |
| **Database** | Create RDS, connect from EC2 | 15% |
| **IaC** | Write CloudFormation template for web stack | 15% |

**Time:** 3 hours  
**Environment:** AWS Console / CLI (Free Tier account)

---

## Project Ideas

1. **Multi-Region DR Architecture** - Design and implement cross-region failover
2. **Serverless Data Pipeline** - S3 → Lambda → DynamoDB → API Gateway
3. **Microservices on Kubernetes** - Deploy 3-service app with Istio
4. **Cost Optimization Dashboard** - CloudWatch + Lambda + QuickSight
5. **Security Compliance Checker** - Config Rules + Lambda remediation
6. **Hybrid Cloud VPN** - On-prem simulation + AWS/Azure VPN

---

## Download

📄 <a href="../cc_syllabus.md" target="_blank" rel="noreferrer">Syllabus Source (Markdown)</a>
📄 [Full B.Sc. CSIT Syllabus PDF](/resources/B.Sc_.-CSIT-Syllabus-Grading-System-2079.pdf)

---

## Related

- [Unit 1: Introduction](/cloud-computing/unit-1)
- [Unit 2: Architecture](/cloud-computing/unit-2)
- [Unit 3: Virtualization](/cloud-computing/unit-3)
- [Unit 4: Programming Models](/cloud-computing/unit-4)
- [Unit 5: Security](/cloud-computing/unit-5)
- [Unit 6: Platforms](/cloud-computing/unit-6)
- [Lab Resources](/cloud-computing/lab)