# Unit 1: Introduction to Cloud Computing

**CSC481 · 6 hours** · [Course syllabus](/cloud-computing/syllabus)

---

## Overview

Cloud Computing is a model for enabling ubiquitous, convenient, on-demand network access to a shared pool of configurable computing resources.

---

## Evolution of cloud computing

Cloud computing combines earlier ideas about shared computing with automated, network-accessible provisioning. **Time-sharing** let several users interact with a central computer while the operating system multiplexed its resources.

- Personal computers later moved processing onto individual desks.
- Growing networks made it practical to link those machines again.
- A **cluster** usually consists of closely coordinated nodes under one administrator.
- A **grid** coordinates resources that may belong to different organizations.

**Utility computing** introduced a consumption-based service model. Virtualization, commodity data centers, faster networks, web APIs and distributed storage made it possible to offer these ideas at large scale through managed services.

The five characteristics form a useful test. A campus virtualization team that requires a manual approval and two-week wait to create each VM provides hosted infrastructure, but lacks on-demand self-service. An automated campus cloud that provisions VMs from a shared pool, meters their use and releases capacity after exams demonstrates more of the model.

**Measured service** means usage is monitored and reported. A university can meter internal use even when students receive no invoice. **Broad network access** refers to access through standard network mechanisms from different client types.

The lecture’s **Cloud Cube Model** offers supplementary dimensions for describing arrangements, including internal versus external location, proprietary versus open technologies, perimeter-based versus de-perimeterized protection, and insourced versus outsourced operation. Use these as separate questions about a design. For example, an externally hosted environment can still be a private cloud dedicated to one organization.

## Applications and choosing a service model

Consider three university workloads. Staff email uses a ready-made application, so a SaaS subscription provides user administration and configurable policies. A booking portal with ordinary language and database requirements can run on PaaS, leaving developers in charge of its code and data.

A legacy research program that requires custom system libraries and privileged host configuration may fit IaaS because the team can manage the guest operating system. Other applications include remote teaching, backup and disaster recovery, scientific parameter sweeps, e-commerce peaks, and analytics over shared datasets.

A **cloud broker** can aggregate or intermediate services, for example by giving applications one interface to approved storage backends. A **carrier** provides connectivity and an **auditor** independently evaluates controls or performance. These roles matter when identifying who can resolve an outage or verify a contractual control.

## Cloud storage

| Model | How applications access it | Typical use and constraint |
|---|---|---|
| Object | An API retrieves an object by bucket and key, with associated metadata | Backups, images and archives. Objects are commonly replaced as units through the API. |
| Block | A volume presents addressable blocks to an operating system or application | VM boot disks and database volumes. The consumer usually creates or manages the filesystem. |
| File | Applications see hierarchical paths and files over a shared filesystem protocol | Shared departmental folders or applications that need familiar file operations. Access semantics and throughput depend on the service. |

Cloud storage services may distribute data and checks across storage nodes or locations. **Durability** concerns loss of stored data. **Availability** concerns timely access to it. A replicated object can survive a disk failure and still be temporarily inaccessible during a service outage. Versioning helps recover from unwanted overwrites. Backups need independent retention and tested restore procedures.

Access control, residency, lifecycle tiering, retrieval charges and network transfer all affect a storage decision.

**Worked selection.** A college stores 500 GB of lecture videos and runs a database for access records. Put videos in object storage, expose them through an authenticated application or content delivery service, and use lower-cost tiers only when retrieval time meets teaching needs. The database uses managed database storage or a block volume with a transactional filesystem.

Students’ shared editing workspace may need file storage. Assign recovery targets separately to each dataset because a downloadable video and an enrollment record have different consequences if lost.

## Service requirements, dynamic infrastructure and adoption

Start by specifying expected demand, latency, data sensitivity, interoperability, audit, availability, backup and support requirements.

- An **SLI** is a measured indicator such as successful-request ratio.
- An **SLO** is a target for an indicator over a period.
- An **SLA** is a service agreement defining commitments, scope, how they are measured, and possible remedies.

For a 30-day window under a simple continuous time-based measurement, calculate the allowance in minutes as follows:

$$
\begin{aligned}
99.9\% &: (1-0.999)\times30\times24\times60=43.2 \\
99.95\% &: (1-0.9995)\times30\times24\times60=21.6
\end{aligned}
$$

A real agreement can use different measurements and exclusions.

**Dynamic infrastructure** changes capacity and configuration in response to demand or failure. An image or container defines a reproducible software environment. A control plane places workloads on available resources. An autoscaler uses observed metrics or a schedule and adjusts desired capacity within declared limits. A load balancer routes requests to healthy instances.

Stateful services need additional planning for replication, consistency and failover when instances are replaced. CPU alone may be a poor scaling signal for a system whose database is saturated.

An adoption programme proceeds from workload discovery and classification to a small pilot, controlled migration, and ongoing operation. Inventory dependencies and data movement first. Define success and rollback conditions before moving production traffic. After cutover, track service indicators and consumption, and rehearse recovery and exit.

Retain workloads locally where needed for hard latency bounds, unreliable connectivity, specialized equipment or suitable governance. A move can shift expense from capital purchases to operating consumption and still raise cost if capacity is idle or transfer is expensive.

**Worked cost.** At an illustrative Rs 12 per instance-hour, running eight instances continuously for 30 days costs Rs 69,120. If eight are needed for only six hours each day and two suffice for the remaining eighteen, compute is

$$
(8\times6+2\times18)\times30=2{,}520\ \text{instance-hours}
$$

That costs Rs 30,240.

Add storage, networking, support and operational labor before comparing total cost. The example assumes immediate scaling and equal performance per instance.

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
    G --> J[Provider operates hardware and virtualization]
```

### 1. Software as a Service (SaaS)
- **Consumer uses:** Provider's applications
- **Control:** None over infrastructure
- **Examples:** Gmail, Salesforce, Office 365, Dropbox
- **Responsibility:** Provider operates the application and underlying platform. Customers govern tenant access, settings and data use.

### 2. Platform as a Service (PaaS)
- **Consumer deploys:** Consumer-created applications
- **Control:** Over deployed apps, not infrastructure
- **Examples:** Heroku, Google App Engine, AWS Elastic Beanstalk, Azure App Service
- **Responsibility:** Provider: runtime, OS, infra | Consumer: app, data

### 3. Infrastructure as a Service (IaaS)
- **Consumer provisions:** Processing, storage, networks
- **Control:** OS, storage, apps, limited networking
- **Examples:** AWS EC2, Azure VMs, Google Compute Engine, DigitalOcean
- **Responsibility:** Provider: physical infrastructure and virtualization | Consumer: guest OS, application and data

---

## Deployment Models

| Model | Description | Examples |
|-------|-------------|----------|
| **Private Cloud** | Single organization, on-premise or hosted | An organization-operated OpenStack cloud |
| **Community Cloud** | Shared by organizations with common concerns | A jointly governed cloud for public hospitals |
| **Public Cloud** | Open to general public | AWS, Azure, GCP |
| **Hybrid Cloud** | Composition of 2+ clouds (private + public) | A campus private cloud that bursts eligible jobs to a public cloud |

---

## Cloud Reference Model (NIST)

```mermaid
flowchart TD
    A["Cloud consumer"] --> B["Service layer"]
    B --> C["Resource abstraction and control"]
    C --> D["Physical compute, storage and network"]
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

## Exam preparation

- **Short answer:** Define measured service, elasticity, availability and durability. Give a workload example of each.
- **Long answer:** Trace cloud computing from time-sharing through utility computing, virtualization and self-service. Explain why a cluster alone does not establish all five cloud characteristics.
- **Design problem:** Recommend a deployment and service model for a college portal that peaks around registration. Explain storage choice, scaling signal, recovery target and provider responsibilities.
- **Numerical:** Calculate allowed downtime at 99.95% for a 31-day time-based measurement. Answer: 22.32 minutes before any contractual exclusions.

[Reading: NIST SP 800-145](https://csrc.nist.gov/pubs/sp/800/145/final).

## Resources

- [Unit 1 PDF](/resources/cloud-computing/Unit%201%20-%20Introduction%20to%20Cloud%20Computing.pdf)
- [Related: Cloud Architecture](/cloud-computing/unit-2)

---

## Practice Questions

1. Explain the 5 essential characteristics of cloud computing per NIST.

2. Compare SaaS, PaaS, IaaS in a table: control level, examples, use cases.

2. What is the difference between scalability and elasticity? Give examples.

3. Explain multi-tenancy. How is isolation achieved?

4. Calculate annual cost for: 10 EC2 t3.medium (on-demand) + 500GB S3 + 1TB data transfer.