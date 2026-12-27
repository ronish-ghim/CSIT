# Unit 3: Cloud Virtualization Technology

**CSC481 · 10 hours** · [Course syllabus](/cloud-computing/syllabus)

---

## Overview

Virtualization is the foundation of cloud computing - enabling resource pooling, multi-tenancy, and elasticity.

---

## Types and implementation levels

**Virtualization** presents logical resources independently of the physical resources that implement them. A **host** supplies physical or operating-system resources, a **guest** runs in the virtual environment, and a **hypervisor** allocates and isolates virtual machines. Virtualization improves consolidation, provisioning and hardware independence. A cloud adds service interfaces, automation, management and metering.

A virtualized machine room does not automatically provide all of those features.

Type describes **what** is virtualized. Server virtualization presents virtual computers. Storage virtualization pools disks or arrays into logical volumes. Network virtualization provides logical switches, routers and networks over common links. Desktop virtualization delivers centrally hosted desktops to remote users. Application virtualization isolates or packages an application’s dependencies without supplying a full guest OS.

A centrally streamed desktop might use both application and server virtualization underneath.

| Implementation level | Mechanism | Example and cost |
|---|---|---|
| Instruction set architecture | Interpret or translate guest instructions into host instructions | Emulate software for another CPU family. Translation can add overhead. |
| Hardware abstraction | Provide virtual CPU, memory, devices and interrupts to guest kernels | KVM, Xen, ESXi, Hyper-V and other machine virtualization systems. Each guest carries an OS. |
| Operating system | Isolate processes and resource usage while sharing the host kernel | Linux containers. Guest binaries must work with the exposed kernel interface. |
| Library or API | Reimplement or intercept calls expected by software | A compatibility layer exposes an API on a different host. Coverage can be incomplete. |
| Application runtime | Execute an intermediate representation within a managed runtime | JVM bytecode execution. The abstraction covers the application rather than the entire machine. |

### Full, para and hardware-assisted virtualization

**Full virtualization** presents a sufficiently complete virtual machine for an unmodified guest OS. Historically, software techniques such as binary translation and trap-and-emulate dealt with instructions requiring special handling. Hardware-assisted virtualization uses CPU facilities such as Intel VT-x or AMD-V to run much guest code directly while sending configured exits to the hypervisor.

These facilities are compatible with full virtualization. **Paravirtualization** makes the guest, or a guest driver, aware of a hypervisor interface. Hypercalls or shared queues avoid some emulation overhead. A modern hardware-assisted VM can use paravirtualized I/O such as virtio and still run an ordinary distribution.

A **Type 1 hypervisor** controls hardware virtualization directly. Some architectures include a privileged host management OS or partition, as with Hyper-V and KVM-based systems.

A **Type 2 hypervisor** runs as a hosted application, using a general-purpose host OS for much of its management and I/O. Hypervisor type, CPU assistance and guest awareness are separate comparison axes. VM products also differ in management, snapshots, virtual networking, migration and backup integration.

## Infrastructure and migration

A virtualization platform needs supported CPU features, memory headroom, storage with sufficient throughput and predictable latency, redundant networking where required, monitoring, images, an identity system, and a management plane. Plan failure capacity so a cluster can absorb a host outage. Include the hypervisor and management workloads in the budget.

CPU overcommit can be reasonable when VM peaks occur at different times. Memory reclaim through ballooning or swapping can increase latency abruptly when too many guests become active together. Device passthrough can improve performance but complicate migration and resource sharing.

**Live migration** moves a running VM between compatible hosts with limited interruption. In pre-copy, pages transfer while the guest runs. Dirty pages are recopied, then the VM pauses briefly while remaining state and CPU context move. The destination resumes it and the network updates forwarding. High write rates can prevent pre-copy from converging quickly.

Non-shared disks require a storage migration or replication mechanism, and a local passthrough device may block migration. Cold migration instead shuts down the guest before moving it. Migration supports maintenance and balancing. Backup and replication address distinct recovery requirements.

### Worked capacity problem

Three hosts each have 16 physical cores and 64 GiB RAM. Reserve 4 GiB per host for the platform. Each VM needs 2 vCPUs and 8 GiB. Without CPU overcommit, each host supports at most 8 VMs by CPU. The RAM limit per host is lower:

$$
\left\lfloor\frac{60}{8}\right\rfloor=7
$$

Normal capacity is 21 VMs.

With one host reserved for failure tolerance, the safe placement capacity is 14 VMs. If requests use irregular memory sizes, fragmentation can reduce the practical total even when aggregate memory appears sufficient. Check placement and the largest individual VM as well as the sum.

## Load balancing

**Load balancing** distributes work among eligible targets. Request balancing routes client traffic among healthy application instances. Host balancing places or moves VMs among physical servers. An autoscaler adjusts the number of instances independently of the selection policy.

A load balancer can operate at the transport layer using connections or at the application layer using HTTP attributes such as paths. Health checks remove failed targets from new traffic. Connection draining gives existing work a chance to finish.

| Policy | Best fit | Limitation |
|---|---|---|
| Round robin | Similar servers and short requests of similar cost | Assigns turns regardless of current work |
| Weighted round robin | Different target capacities | Requires representative weights |
| Least connections or outstanding requests | Uneven request lengths | Count can misrepresent actual processing demand |
| Hash-based affinity | Requests benefit from stable cache locality | Hot keys and target membership changes can create imbalance |

**Worked routing.** A service has three identical targets that each safely handle 120 requests per second. At 240 requests per second, an even healthy split is 80 per target. Losing one pushes survivors to 120 each. A peak of 300 exceeds the degraded capacity of 240.

Add a target, shed or queue work where suitable, or lower the service’s designed peak. Store sessions outside replaceable workers if clients must continue across target failure.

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
| **Type 2 (Hosted)** | Workstation, VirtualBox, Parallels | Additional host OS path | Development and testing |

---

## CPU Virtualization

### Techniques

| Technique | Description | Performance |
|-----------|-------------|-------------|
| **Full Virtualization** | Unmodified guest OS with a virtual hardware interface | Depends on workload and implementation |
| **Paravirtualization** | Hypercalls or guest-aware drivers | Can reduce device emulation overhead |
| **Hardware-Assisted** | Intel VT-x, AMD-V | Near-native |

### Intel VT-x / AMD-V
- **VMX/SVM mode** - New CPU execution mode
- **VMCS/VMCB** - VM Control Structure/Block
- **EPT/RVI** - Extended Page Tables / Rapid Virtualization Indexing (nested paging)

### CPU Scheduling
- **vCPU** - Virtual CPU presented to guest
- **pCPU** - Physical CPU core/thread
- **Overcommit** - vCPUs > pCPUs (safe ratios depend on workload measurements)
- **Scheduler** - Credit scheduler (Xen), CFS (KVM)

---

## Memory Virtualization

### Techniques

| Technique | Description |
|-----------|-------------|
| **Shadow Page Tables** | Hypervisor maintains shadow of guest page tables |
| **Nested Paging (EPT/RVI)** | Hardware walks both guest & host page tables |
| **Memory Ballooning** | Reclaim memory from VMs via balloon driver |
| **Page Sharing (KSM)** | Deduplicate identical pages across VMs |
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

## Exam preparation

- **Short answer:** Define virtual machine, hypercall, ballooning and live migration. State a purpose for each.
- **Long answer:** Compare the five implementation levels, then distinguish full, para and hardware-assisted virtualization. Discuss why a modern VM can combine the latter two techniques.
- **Design:** Plan a virtualization lab that survives one host failure. Specify CPU, memory, storage, networking, placement, monitoring, and how to verify failover.
- **Problem:** A system has two 150-request-per-second targets and needs to serve 220 after one target fails. Show why normal capacity is insufficient evidence and propose a feasible target count. With three equal targets, degraded capacity is 300.

[Related lab exercises](/cloud-computing/lab).

## Resources

- [Unit 3 PDF](/resources/cloud-computing/Unit%203%20-%20Cloud%20Virtualization%20Technology.pdf)
- [Related: Cloud Architecture](/cloud-computing/unit-2)
- [Related: Programming Models](/cloud-computing/unit-4)

---

## Practice Questions

1. Compare Type 1 and Type 2 hypervisors. Why are Type 1 preferred for production clouds?

2. Explain memory ballooning and KSM. How do they enable memory overcommit?

3. What is VXLAN? Explain the frame format and why it's needed over VLAN.

4. Compare containers vs VMs. When would you use each?

5. Explain Linux namespaces and cgroups - how do they provide container isolation?

6. What is nested virtualization? What are the hardware requirements?