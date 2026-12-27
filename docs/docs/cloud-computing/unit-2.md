# Unit 2: Cloud Computing Architecture

**Course:** Cloud Computing  
**Priority:** High  
**Source:** `Unit 2 - Cloud-Computing-Architecture.pdf`

---

## Overview

Cloud architecture defines the components, relationships, and principles for building cloud systems.

---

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

## Exam Focus

| Topic | Weight | Key Points |
|-------|--------|------------|
| Reference Architecture Layers | Very High | 4-5 layers, components each |
| OpenStack Services | High | 8+ services, functions |
| Data Center Network | High | Spine-leaf, ToR, redundancy |
| HA Patterns | High | Active-passive, multi-AZ, RTO/RPO |
| Security Architecture | High | Defense in depth, Zero Trust |

---

## Resources

- 📄 [Unit 2 PDF](/resources/cloud-computing/Unit%202%20-%20Cloud-Computing-Architecture.pdf)
- 🔗 [Related: Virtualization](/cloud-computing/unit-3)

---

## Practice Questions

1. Draw the cloud reference architecture with all layers and key components.

2. Explain OpenStack architecture. List 7 core services and their functions.

3. Design a high-availability architecture for a 3-tier web app across 2 AZs.

4. Compare spine-leaf vs traditional 3-tier network topology.

5. Explain Zero Trust security model in cloud context.