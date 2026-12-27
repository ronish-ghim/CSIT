# Unit 3: Cloud Virtualization Technology

**Course:** Cloud Computing  
**Priority:** Very High  
**Source:** `Unit 3 - Cloud Virtualization Technology.pdf`

---

## Overview

Virtualization is the foundation of cloud computing - enabling resource pooling, multi-tenancy, and elasticity.

---

## Virtualization Concepts

### Hypervisor (VMM - Virtual Machine Monitor)
Software layer that creates and manages VMs.

```mermaid
graph TB
    subgraph "Type 1: Bare Metal"
        H1[Hypervisor]
        H1 --> VM1[VM 1]
        H1 --> VM2[VM 2]
        H1 --> VM3[VM 3]
        H1 -.-> HW[Hardware]
    end
    
    subgraph "Type 2: Hosted"
        OS[Host OS]
        H2[Hypervisor]
        OS --> H2
        H2 --> VM4[VM 1]
        H2 --> VM5[VM 2]
        H2 -.-> HW2[Hardware]
    end
```

| Type | Examples | Performance | Use Case |
|------|----------|-------------|----------|
| **Type 1 (Bare Metal)** | ESXi, Hyper-V, KVM, Xen | Near-native | Production clouds |
| **Type 2 (Hosted)** | Workstation, VirtualBox, Parallels | Lower overhead | Development, testing |

---

## CPU Virtualization

### Techniques

| Technique | Description | Performance |
|-----------|-------------|-------------|
| **Full Virtualization** | Binary translation, guest OS unmodified | Good (with HW assist) |
| **Paravirtualization** | Guest OS modified, hypercalls | Better |
| **Hardware-Assisted** | Intel VT-x, AMD-V | Near-native |

### Intel VT-x / AMD-V
- **VMX/SVM mode** - New CPU execution mode
- **VMCS/VMCB** - VM Control Structure/Block
- **EPT/RVI** - Extended Page Tables / Rapid Virtualization Indexing (nested paging)

### CPU Scheduling
- **vCPU** - Virtual CPU presented to guest
- **pCPU** - Physical CPU core/thread
- **Overcommit** - vCPUs > pCPUs (typical 4:1 to 8:1)
- **Scheduler** - Credit scheduler (Xen), CFS (KVM)

---

## Memory Virtualization

### Techniques

| Technique | Description |
|-----------|-------------|
| **Shadow Page Tables** | Hypervisor maintains shadow of guest page tables |
| **Nested Paging (EPT/RVI)** | Hardware walks both guest & host page tables |
| **Memory Ballooning** | Reclaim memory from VMs via balloon driver |
| **Page Sharing (KSM/KPT)** | Deduplicate identical pages across VMs |
| **Memory Compression** | Compress cold pages before swap |

### Memory Overcommit
```
Total Guest Memory > Host Physical Memory
Enabled by: Ballooning + KSM + Compression + Swap
Risk: Performance degradation if overcommitted too far
```

---

## Storage Virtualization

### Virtual Disk Formats

| Format | Features | Used By |
|--------|----------|---------|
| **VMDK** | Snapshots, thin provisioning, compression | VMware |
| **VHD/VHDX** | Dynamic, differencing, 64TB max | Hyper-V |
| **QCOW2** | Snapshots, compression, encryption, backing file | QEMU/KVM |
| **RAW** | No metadata, best performance | All (base) |

### Storage Provisioning

| Type | Description |
|------|-------------|
| **Thick (Eager Zeroed)** | All space allocated + zeroed at creation |
| **Thick (Lazy Zeroed)** | All space allocated, zeroed on first write |
| **Thin** | Space allocated on demand |

### Storage Backends
- **Local** - Direct attached, fastest, no HA
- **SAN (iSCSI/FC)** - Block, shared, enterprise
- **NAS (NFS/SMB)** - File, shared, simpler
- **Distributed** - Ceph, GlusterFS, VSAN - scalable, HA

---

## Network Virtualization

### Virtual Switches

| Switch | Platform | Features |
|--------|----------|----------|
| **vSwitch** | ESXi | Standard, Distributed (vDS) |
| **Hyper-V Switch** | Hyper-V | External, Internal, Private |
| **Open vSwitch (OVS)** | Linux/KVM | OpenFlow, VXLAN, GRE, bonding |
| **Linux Bridge** | Linux/KVM | Simple, VLAN, bonding |

### Network Virtualization Technologies

| Technology | Layer | Description |
|------------|-------|-------------|
| **VLAN (802.1Q)** | L2 | 4094 segments, local |
| **VXLAN** | L2 over L3 | 16M segments (24-bit VNI), overlay |
| **GENEVE** | L2 over L3 | Extensible, OVN standard |
| **NVGRE** | L2 over L3 | Microsoft, 24-bit VSID |
| **SR-IOV** | Hardware | VF/PF, near-native performance |

### VXLAN Deep Dive
```
VXLAN Frame:
┌─────────────────────────────────────────────────────┐
│ Outer Ethernet | Outer IP | Outer UDP | VXLAN Header │
│ (Dest MAC)     | (VTEP)   | (Port 4789)| (VNI + Flags)│
├─────────────────────────────────────────────────────┤
│           Inner Ethernet Frame (Original)           │
└─────────────────────────────────────────────────────┘
```

**Components:**
- **VTEP (VXLAN Tunnel Endpoint)** - Encapsulates/decapsulates
- **VNI (VXLAN Network Identifier)** - 24-bit segment ID (16M)
- **Control Plane** - Multicast, BGP EVPN, or static

---

## Container Virtualization

### Containers vs VMs

| Aspect | VMs | Containers |
|--------|-----|------------|
| **Isolation** | Hardware-level | OS-level (namespaces) |
| **Boot Time** | Minutes | Seconds |
| **Density** | 10-50/host | 100-1000/host |
| **Overhead** | Hypervisor + Guest OS | Minimal (shared kernel) |
| **Portability** | Image + Hypervisor | Image (Docker) |
| **Security** | Stronger | Good (with hardening) |

### Container Internals (Linux)
```
┌─────────────────────────────────────┐
│          Host Kernel                │
├─────────────────────────────────────┤
│  Namespaces (Isolation)             │
│  ├── PID    → Process isolation     │
│  ├── NET    → Network stack         │
│  ├── MNT    → Filesystem            │
│  ├── UTS    → Hostname/domain       │
│  ├── IPC    → Inter-process comm    │
│  ├── USER   → User IDs              │
│  └── CGROUP → Resource limits       │
├─────────────────────────────────────┤
│  Container Runtime (containerd)     │
└─────────────────────────────────────┘
```

### Cgroups (Control Groups)
| Controller | Resource |
|------------|----------|
| **cpu** | CPU shares, quota, period |
| **memory** | Limit, swap, OOM control |
| **blkio** | Block I/O bandwidth |
| **cpuset** | CPU/core assignment |
| **devices** | Device access control |

### Docker Architecture
```mermaid
graph LR
    CLI[Docker CLI] --> API[Docker API]
    API --> Daemon[Dockerd/Containerd]
    Daemon --> Images[Images]
    Daemon --> Containers[Containers]
    Daemon --> Networks[Networks]
    Daemon --> Volumes[Volumes]
    Images --> Registry[(Registry)]
```

### Kubernetes (K8s) - Container Orchestration
| Component | Function |
|-----------|----------|
| **API Server** | Frontend, REST API |
| **Scheduler** | Pod placement |
| **Controller Manager** | ReplicaSets, Deployments, Services |
| **Kubelet** | Node agent, pod lifecycle |
| **Kube-proxy** | Service networking |
| **etcd** | Distributed key-value store |
| **CRI** | Container Runtime Interface (containerd, CRI-O) |

---

## Nested Virtualization

Running hypervisor inside VM:
- **Use cases:** CI/CD, testing hypervisors, nested clouds
- **Requirements:** CPU support (Intel VT-x/EPT, AMD-V/RVI), hypervisor support
- **Performance:** 10-30% overhead per level

---

## Exam Focus

| Topic | Weight | Key Points |
|-------|--------|------------|
| Hypervisor Types | Very High | Type 1 vs Type 2, examples |
| CPU Virtualization | High | Full vs Para vs HW-assisted, VT-x/AMD-V |
| Memory Virtualization | High | Shadow pages, EPT, ballooning, KSM |
| Storage Virtualization | High | Formats, thin/thick, backends |
| Network Virtualization | Very High | VLAN, VXLAN, OVS, SR-IOV |
| Containers | High | Namespaces, cgroups, Docker, K8s basics |

---

## Resources

- 📄 [Unit 3 PDF](/resources/cloud-computing/Unit%203%20-%20Cloud%20Virtualization%20Technology.pdf)
- 🔗 [Related: Cloud Architecture](/cloud-computing/unit-2)
- 🔗 [Related: Programming Models](/cloud-computing/unit-4)

---

## Practice Questions

1. Compare Type 1 and Type 2 hypervisors. Why are Type 1 preferred for production clouds?

2. Explain memory ballooning and KSM. How do they enable memory overcommit?

3. What is VXLAN? Explain the frame format and why it's needed over VLAN.

4. Compare containers vs VMs. When would you use each?

5. Explain Linux namespaces and cgroups - how do they provide container isolation?

6. What is nested virtualization? What are the hardware requirements?