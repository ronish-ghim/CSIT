# Unit 1: Introduction to Cloud Computing

**Course:** Cloud Computing  
**Priority:** Medium  
**Source:** `Unit 1 - Introduction to Cloud Computing.pdf`

---

## Overview

Cloud Computing is a model for enabling ubiquitous, convenient, on-demand network access to a shared pool of configurable computing resources.

---

## Essential Characteristics (NIST SP 800-145)

| Characteristic | Description |
|----------------|-------------|
| **On-Demand Self-Service** | Provision resources automatically without human interaction |
| **Broad Network Access** | Access via standard mechanisms (phones, laptops, tablets) |
| **Resource Pooling** | Multi-tenant model, dynamic assignment |
| **Rapid Elasticity** | Scale out/in rapidly, appears infinite |
| **Measured Service** | Pay-per-use, metered, transparent billing |

---

## Service Models (SPI Model)

```mermaid
graph TD
    A[Cloud Consumer] --> B[SaaS]
    A --> C[PaaS]
    A --> D[IaaS]
    
    B --> E[Applications]
    C --> F[Platform/Runtime]
    D --> G[Infrastructure]
    
    E --> H[Managed by Provider]
    F --> I[Managed by Provider + Consumer]
    G --> J[Managed by Consumer]
```

### 1. Software as a Service (SaaS)
- **Consumer uses:** Provider's applications
- **Control:** None over infrastructure
- **Examples:** Gmail, Salesforce, Office 365, Dropbox
- **Responsibility:** Provider manages everything

### 2. Platform as a Service (PaaS)
- **Consumer deploys:** Consumer-created applications
- **Control:** Over deployed apps, not infrastructure
- **Examples:** Heroku, Google App Engine, AWS Elastic Beanstalk, Azure App Service
- **Responsibility:** Provider: runtime, OS, infra | Consumer: app, data

### 3. Infrastructure as a Service (IaaS)
- **Consumer provisions:** Processing, storage, networks
- **Control:** OS, storage, apps, limited networking
- **Examples:** AWS EC2, Azure VMs, Google Compute Engine, DigitalOcean
- **Responsibility:** Provider: physical | Consumer: OS up

---

## Deployment Models

| Model | Description | Examples |
|-------|-------------|----------|
| **Private Cloud** | Single organization, on-premise or hosted | VMware, OpenStack |
| **Community Cloud** | Shared by organizations with common concerns | GovCloud, Healthcare |
| **Public Cloud** | Open to general public | AWS, Azure, GCP |
| **Hybrid Cloud** | Composition of 2+ clouds (private + public) | AWS Outposts, Azure Stack |

---

## Cloud Reference Model (NIST)

```
┌─────────────────────────────────────┐
│         Cloud Consumer              │
├─────────────────────────────────────┤
│      Cloud Service Provider         │
│  ┌─────────────────────────────┐    │
│  │    Service Layer            │    │  ← SaaS/PaaS/IaaS
│  ├─────────────────────────────┤    │
│  │    Resource Abstraction     │    │  ← Virtualization
│  ├─────────────────────────────┤    │
│  │    Physical Resources       │    │  ← Hardware
│  └─────────────────────────────┘    │
└─────────────────────────────────────┘
```

---

## Key Concepts

### Virtualization
- **Hypervisor (VMM)** - Creates/runs VMs
  - **Type 1 (Bare Metal):** VMware ESXi, Hyper-V, KVM
  - **Type 2 (Hosted):** VMware Workstation, VirtualBox
- **Container** - OS-level virtualization (Docker, containerd)

### Multi-tenancy
- Single instance serves multiple tenants
- **Isolation:** Logical (shared) vs Physical (dedicated)

### Scalability vs Elasticity
| Scalability | Elasticity |
|-------------|------------|
| Planned capacity increase | Automatic, dynamic |
| Manual intervention | Self-service, real-time |
| Vertical/Horizontal | Horizontal (scale out) |

### SLA (Service Level Agreement)
- **Availability:** 99.9% (three nines) = 8.76 hrs downtime/year
- **Performance:** Response time, throughput
- **Support:** Response time, resolution time
- **Penalties:** Service credits for violations

---

## Benefits & Challenges

### Benefits
- **Cost:** CapEx → OpEx, pay-as-you-go
- **Speed:** Provision in minutes
- **Global Scale:** Deploy worldwide
- **Productivity:** Less IT maintenance
- **Reliability:** Built-in redundancy
- **Security:** Provider expertise

### Challenges
- **Security/Privacy:** Data location, compliance
- **Vendor Lock-in:** Proprietary APIs, data gravity
- **Downtime:** Provider outages
- **Limited Control:** Abstraction limits customization
- **Network Dependency:** Requires internet

---

## Cloud Economics

### Cost Models
| Model | Description |
|-------|-------------|
| **Pay-as-you-go** | Per second/hour usage |
| **Reserved Instances** | 1-3 year commitment, 30-70% discount |
| **Spot/Preemptible** | Unused capacity, 90% discount, can be terminated |
| **Savings Plans** | Flexible commitment across services |

### TCO (Total Cost of Ownership)
```
Cloud TCO = Compute + Storage + Network + Support + Migration + Training
vs
On-Premise TCO = Hardware + Power/Cooling + Space + Staff + Licenses + Refresh
```

---

## Exam Focus

| Topic | Weight | Key Points |
|-------|--------|------------|
| NIST Characteristics | High | 5 characteristics, definitions |
| Service Models | Very High | SaaS/PaaS/IaaS - responsibilities, examples |
| Deployment Models | High | 4 models, hybrid details |
| Virtualization | High | Type 1 vs Type 2, containers |
| Cloud Economics | Medium | Cost models, TCO comparison |

---

## Resources

- 📄 [Unit 1 PDF](/resources/cloud-computing/Unit%201%20-%20Introduction%20to%20Cloud%20Computing.pdf)
- 🔗 [Related: Cloud Architecture](/cloud-computing/unit-2)

---

## Practice Questions

1. Explain the 5 essential characteristics of cloud computing per NIST.

2. Compare SaaS, PaaS, IaaS in a table: control level, examples, use cases.

2. What is the difference between scalability and elasticity? Give examples.

3. Explain multi-tenancy. How is isolation achieved?

4. Calculate annual cost for: 10 EC2 t3.medium (on-demand) + 500GB S3 + 1TB data transfer.