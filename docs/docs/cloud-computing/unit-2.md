# Unit 2: Cloud Computing Architecture

**CSC481 · 6 hours** · [Course syllabus](/cloud-computing/syllabus)

---

## Overview

Cloud architecture defines the components, relationships, and principles for building cloud systems.

---

## Service and deployment architecture

A cloud architecture describes components, interfaces, data flow and allocation of responsibilities. The service model fixes the abstraction the consumer uses. The deployment model fixes who can use the cloud and how environments are combined. A private PaaS and a public PaaS can expose similar deployment interfaces while differing in ownership, access, auditing and capacity planning.

| Model | Typical request and control-plane response | Main customer responsibility |
|---|---|---|
| IaaS | Request an image, VM size, network and volume. The scheduler chooses a host, attaches resources and reports state. | Guest OS patches, application configuration and data. |
| PaaS | Submit application code or a supported artifact with configuration. The platform builds or deploys it, schedules workers, routes traffic and observes health. | Application behavior, dependencies, data and service permissions. |
| SaaS | Sign into a provider-hosted application through a browser or API. Identity and tenant configuration determine the allowed data and functions. | Accounts, tenant settings, classification, retention and appropriate use. |

A **control plane** manages resources and state. A **data plane** handles workload traffic or operations on the provisioned resource. A VM creation API can become unavailable while running VMs still serve clients.

An **availability zone** is a provider-defined failure boundary within a region; inspect actual dependency placement when designing for failure. During an instance’s lifecycle, a controller creates it from an image, attaches storage and networking, checks health, and may recreate or replace it when it fails.

For OpenStack, an illustrative request is authenticated through Keystone, then Nova selects compute capacity, Glance supplies an image, Neutron provides connectivity, and Cinder can supply a persistent volume.

Hosted PaaS supplies a managed runtime. A team can also form its own platform from schedulers, build systems and shared services. SaaS isolation commonly uses a database per tenant, a schema per tenant, or shared tables with enforced tenant identifiers. Dedicated databases simplify some isolation and restore operations but increase fleet overhead.

Shared tables improve density but put more weight on authorization, query scoping, cache key design and backup procedures.

Public clouds offer provider-operated pools accessible to a broad market. Private clouds dedicate an environment to one organization and need capacity, operations and upgrade ownership. A **community cloud** serves organizations with shared missions or requirements and needs rules for admission, cost allocation and incident coordination.

In a **hybrid cloud**, distinct environments remain identifiable while integration enables data or application portability. **Cloud bursting** sends extra work to another cloud when local capacity is exceeded. It requires suitable images, connectivity, identity and data placement. Moving sensitive data or gigabytes of inputs for each short job may defeat the intended gain.

## Cloud design using service-oriented architecture

**Service-oriented architecture (SOA)** organizes application capabilities as services with published contracts and meaningful business boundaries. A **service contract** specifies operations, messages, data types, errors and relevant policies.

**Loose coupling** allows the provider to change implementation while clients depend on a compatible interface. A service registry can help discovery, an orchestration engine can coordinate a flow, and messaging can decouple producers from workers. SOAP with WSDL describes some enterprise interfaces. HTTP APIs and event messages are also common. SOA is an architectural approach.

A web service is one way to expose a capability.

**Orchestration** uses a coordinator that instructs each participant. **Choreography** lets services react to events under shared contracts. Orchestration makes the workflow visible but can centralize failure and coupling. Choreography can make services independently evolvable but requires event tracing and care with duplicates and state.

A **compensating action** reverses the business effect of an earlier successful step when a distributed workflow cannot complete. An idempotency key lets repeated requests for the same operation converge on a single result.

### Worked design: university exam registration

```mermaid
flowchart TD
    A["Student portal"] --> B["Registration service"]
    B --> C["Eligibility service"]
    B --> D["Seat reservation service"]
    B --> E["Payment service"]
    B --> F["Registration event"]
    F --> G["Notification worker"]
```

The registration service authenticates a student, checks eligibility, reserves a seat with an expiry, and requests payment under a stable registration identifier. Once payment is confirmed, it records completion and emits an event for notification. If payment fails, release the seat.

If a payment response times out, check status by the original identifier before retrying to avoid duplicate charges. A queue lets notification failures leave a completed registration intact. Attach correlation identifiers to requests and audit events. Run API instances across two zones with a datastore whose replication and recovery match the required service level.

## Security, trust and privacy in architecture

A **trust boundary** is a point where data or an actor crosses into a different security or administrative domain. Define caller identity, authorization, validation, encryption and auditable events for each boundary. Authenticate users and workloads independently. Limit each service’s permissions and avoid giving all services the same administrative identity. **Privacy** governs appropriate collection, purpose, retention and disclosure.

A secure design can still collect more data than is necessary. **Trust** in a provider is supported by measurable commitments, independent assessment, documented incident handling, visibility into controls, and an exit plan.

**Worked availability.** Two independent instances with availability 0.99 each and successful failover give the following instance-tier availability:

$$
1-(1-0.99)^2=0.9999
$$

A required shared database at 0.999 would lower end-to-end availability to about 0.99890 under independence across tiers. Shared dependencies, correlated failures and imperfect failover reduce the usefulness of the idealized calculation.

## Cloud Reference Architecture Layers

```mermaid
graph TB
    subgraph "User Layer"
        U[Cloud Consumer]
    end

    subgraph "Service Layer"
        S1[SaaS]
        S2[PaaS]
        S3[IaaS]
    end

    subgraph "Management Layer"
        M1[Service Management]
        M2[Resource Management]
        M3[Security Management]
    end

    subgraph "Virtualization Layer"
        V1[Compute Virtualization]
        V2[Storage Virtualization]
        V3[Network Virtualization]
    end

    subgraph "Physical Layer"
        P1[Servers]
        P2[Storage]
        P3[Network]
        P4[Power/Cooling]
    end

    U --> S1 & S2 & S3
    S1 & S2 & S3 --> M1 & M2 & M3
    M1 & M2 & M3 --> V1 & V2 & V3
    V1 & V2 & V3 --> P1 & P2 & P3 & P4
```

---

## Layer Details

### 1. Physical Layer (Infrastructure)
| Component | Technologies |
|-----------|--------------|
| **Compute** | Rack servers, Blade servers, GPU/FPGA nodes |
| **Storage** | SAN, NAS, DAS, Object storage, Tape libraries |
| **Network** | Top-of-rack switches, Core switches, SDN controllers |
| **Power/Cooling** | UPS, PDUs, CRAC, Liquid cooling |

### 2. Virtualization Layer
| Virtualization Type | Technology | Purpose |
|---------------------|------------|---------|
| **Compute** | KVM, Xen, Hyper-V, ESXi | VM isolation, resource pooling |
| **Storage** | Ceph, GlusterFS, VSAN | Distributed block/object/file |
| **Network** | OVS, VXLAN, SR-IOV, Calico | Overlay networks, isolation |
| **Container** | Docker, containerd, CRI-O | Lightweight, fast startup |

### 3. Management Layer
| Function | Components |
|----------|------------|
| **Service Mgmt** | Catalog, Provisioning, Orchestration, Metering |
| **Resource Mgmt** | Scheduler, Placement, Autoscaling, Quotas |
| **Security Mgmt** | IAM, Encryption, Audit, Compliance, DLP |

### 4. Service Layer
| Model | Components |
|-------|------------|
| **IaaS** | Nova (compute), Cinder (block), Neutron (network), Glance (images) |
| **PaaS** | App Engine, Buildpacks, Service Brokers, CI/CD |
| **SaaS** | Multi-tenant apps, Identity federation, APIs |

---

## OpenStack Architecture (Reference IaaS)

```mermaid
graph LR
    subgraph "Control Plane"
        K[Keystone<br/>Identity]
        G[Glance<br/>Images]
        N[Neutron<br/>Network]
        C[Cinder<br/>Block Storage]
        SW[Swift<br/>Object Storage]
    end

    subgraph "Compute"
        NO[Nova<br/>Scheduler/Conductor]
        NC[Nova-Compute<br/>Hypervisor]
    end

    subgraph "Dashboard"
        H[Horizon<br/>Web UI]
    end

    K --> NO & NC & N & C & SW & G
    H --> K
```

### Core Services
| Service | Project | Function |
|---------|---------|----------|
| **Keystone** | Identity | Auth, tokens, catalog, policies |
| **Nova** | Compute | VM lifecycle, scheduling, flavors |
| **Neutron** | Network | Networks, subnets, routers, LBaaS, FWaaS |
| **Cinder** | Block Storage | Volumes, snapshots, backups |
| **Swift** | Object Storage | Objects, containers, replication |
| **Glance** | Image Service | VM images, snapshots, conversion |
| **Horizon** | Dashboard | Web UI for all services |
| **Heat** | Orchestration | Templates (HOT), stack management |

---

## Cloud Data Center Design

### Network Topology
```
                    Internet
                       |
              ┌────────┴────────┐
              │  Border Router  │
              └────────┬────────┘
                       |
              ┌────────┴────────┐
              │  Core Switches  │  (Spine)
              └────────┬────────┘
        ┌──────────────┼──────────────┐
        │              │              │
   ┌────┴────┐    ┌────┴────┐    ┌────┴────┐
   │  Aggr   │    │  Aggr   │    │  Aggr   │  (Leaf)
   └────┬────┘    └────┬────┘    └────┬────┘
        │              │              │
   ┌────┴────┐    ┌────┴────┐    ┌────┴────┐
   │ Access  │    │ Access  │    │ Access  │  (ToR)
   └────┬────┘    └────┬────┘    └────┬────┘
        │              │              │
    ┌───┴───┐      ┌───┴───┐      ┌───┴───┐
    │ Rack  │      │ Rack  │      │ Rack  │
    └───────┘      └───────┘      └───────┘
```

### Rack Design
- **ToR (Top of Rack) Switch** - 48x 10/25G + 4-6x 100G uplinks
- **Servers per Rack** - 20-40 (depending on power/cooling)
- **Power** - 3-phase, 20-40kW per rack
- **Cabling** - Structured, color-coded, labeled

---

## High Availability Architecture

### Redundancy Levels
| Level | Components | Availability |
|-------|------------|--------------|
| **N** | Single | 99% |
| **N+1** | One spare | 99.9% |
| **2N** | Full duplicate | 99.99% |
| **2N+1** | Duplicate + spare | 99.999% |

### Failure Domains
- **Rack** - Power, ToR switch
- **Availability Zone** - Separate power, cooling, network
- **Region** - Geographic separation (100km+)

### HA Patterns
| Pattern | Description | RTO/RPO |
|---------|-------------|---------|
| **Active-Passive** | Standby takes over | Minutes/Seconds |
| **Active-Active** | Both serve traffic | Seconds/Zero |
| **Multi-AZ** | Across AZs | Seconds/Zero |
| **Multi-Region** | Across regions | Minutes/Seconds |

---

## Security Architecture

### Defense in Depth
```
Perimeter → Network → Host → Application → Data
   │          │        │         │         │
FW, DDoS   Segmentation  Hardening  WAF      Encryption
   │          │        │         │         │
   └──────────┴────────┴─────────┴─────────┘
              Monitoring & Logging
```

### Zero Trust Model
- **Never trust, always verify**
- **Identity-based** - Not network-based
- **Least privilege** - Minimal access
- **Continuous verification** - Every request

### Key Controls
| Layer | Controls |
|-------|----------|
| **Identity** | MFA, SSO, RBAC, PAM |
| **Network** | VPC, Security Groups, NACL, VPC Peering |
| **Data** | Encryption (at rest/transit), Key Management, DLP |
| **Application** | WAF, API Gateway, Secure SDLC |
| **Operations** | Audit logging, SIEM, Incident Response |

---

## Exam preparation

- **Short answer:** Contrast control plane and data plane. Explain why IaaS and public cloud describe independent dimensions.
- **Long answer:** Draw the layers of a private cloud, trace an authenticated VM request through the components, and explain how consumer responsibility changes under PaaS and SaaS.
- **Design problem:** Model a university payment workflow using SOA. Identify contracts, trust boundaries, timeout handling and compensation.
- **Conceptual:** Explain when cloud bursting is useful and why tight data-residency or transfer constraints can change the decision.

[Reading: NIST Cloud Computing Reference Architecture](https://www.nist.gov/publications/nist-cloud-computing-reference-architecture).

## Resources

- [Unit 2 PDF](/resources/cloud-computing/Unit%202%20-%20Cloud-Computing-Architecture.pdf)
- [Related: Virtualization](/cloud-computing/unit-3)

---

## Practice Questions

1. Draw the cloud reference architecture with all layers and key components.

2. Explain OpenStack architecture. List 7 core services and their functions.

3. Design a high-availability architecture for a 3-tier web app across 2 AZs.

4. Compare spine-leaf vs traditional 3-tier network topology.

5. Explain Zero Trust security model in cloud context.