# Unit 5: Cloud Security

**CSC481 · 6 hours** · [Course syllabus](/cloud-computing/syllabus)

---

## Overview

Cloud security addresses the unique challenges of protecting data, applications, and infrastructure in shared, multi-tenant environments.

---

## Assessing cloud risks

- A **threat** is a potential cause of harm.
- A **vulnerability** is a weakness that can be exposed.

A **risk** combines the likelihood and consequences of a scenario in the context of existing controls. **Residual risk** remains after treatment.

For example, an overly broad storage policy is a vulnerability. Unauthorized disclosure is a threat scenario. Its impact depends on the stored data, its exposure, and the effectiveness of monitoring and response. A **control** prevents, detects or corrects harm.

Classify risk against **confidentiality** (appropriate access), **integrity** (accuracy and protection from unauthorized change), and **availability** (timely access). Also consider auditability, accountability and recovery. Record the business owner, control owner, evidence and treatment for each high-priority risk. A provider’s responsibilities, certifications and controls inform the decision but do not make a customer’s workload compliant by themselves.

## SaaS security and the multi-tenant boundary

The SaaS provider generally operates the underlying software and infrastructure. The customer still controls tenant identities, federation, permissions, sharing and integrations, and needs to understand how deletion and retention work. Disable stale guest accounts, review externally shared links, and limit third-party OAuth permissions to needed scopes.

Ask vendors what customers can export, how tenant-specific restore works, how incidents are communicated, and which controls the audit scope includes. Within the SaaS application, the provider must enforce the tenant boundary on every data access path.

A **tenant** is an administratively distinct customer or organization that shares a service platform. Isolation spans the control plane, network, storage, databases, caches, queues, logs, backups and performance. A shared table can support safe separation if every access checks an authenticated tenant context and data paths enforce it consistently.

Layer tenant-aware authorization with database policies or tenant-scoped access, and include tenant identity in cache keys and asynchronous jobs. Dedicated schemas or databases can make auditing and restoration easier but increase management overhead. Capacity limits and quotas reduce **noisy neighbor** effects where one tenant’s workload degrades another’s experience.

**Worked case.** A university SaaS stores marks for multiple campuses. Derive the tenant and role from trusted authentication and directory membership. Authorize the teacher for the course and tenant before returning a mark. Use the same boundary for exports and background reports.

Create synthetic records for Campus A and B in a test environment and verify authorized same-campus reads, denied cross-campus reads, and audit entries for export operations. Check restoration without exposing records from other campuses.

## Monitoring, security design and response

**Security monitoring** collects, correlates and reviews evidence for policy violations and incidents. Collect control-plane logs for permission and configuration changes, identity events for sign-ins and role grants, network telemetry for unexpected connections, and workload events for application access or failures.

Store audit logs in centrally controlled storage with scoped writers and readers, appropriate retention, consistent timestamps, and alerts for logging gaps. A SIEM can correlate records across accounts and applications. Use metrics and traces to add context, and avoid putting secrets or excessive personal data into log records.

```mermaid
flowchart TD
    A["Identity, control-plane and workload events"] --> B["Central log collection"]
    B --> C["Correlate and alert"]
    C --> D["Triage and preserve evidence"]
    D --> E["Contain and restore"]
    E --> F["Review controls"]
```

A security architecture starts with data classification, connectivity and trust boundaries.

- Build separate identities for users and services, reduce privileges, and restrict sensitive services to needed connections.
- Use controlled deployment and image baselines, a secret store, and monitoring across development and production.
 Defense in depth layers independent controls.

Zero trust evaluates each request using identity, context and policy instead of granting blanket trust to a network location.

**Worked response.** A monitoring system observes a new high-privilege grant followed by unexpected bulk object reads. Confirm account, identity, timing and approved change records. Preserve relevant logs and establish which objects were accessed. Suspend the role or revoke credentials and isolate affected resources as appropriate.

Validate that normal access is restored through a clean identity, and review alerts and access policies against the observed failure. Handling evidence and notifications depends on the organization’s response plan and applicable obligations.

## Data, application and virtual machine security

Protect data from classification and creation through transfer, use, sharing, archival and disposal. **Envelope encryption** uses a data key for content and a managed wrapping key to protect the data key. Key policy, access logs, rotation, backups and deletion controls determine practical protection. TLS protects the transport channel when configured and authenticated appropriately.

A **hash** produces a digest, a **digital signature** lets a verifier check integrity and the signing identity associated with a trusted key, and a **certificate** binds a key to an identity under a trust arrangement. Encryption does not by itself enforce who may query an application and can coexist with overly permissive permissions.

Secure application delivery includes scoped workload identities, validated inputs, protected build credentials, review of dependencies, image scanning, trusted deployments and tested rollback. In a virtual machine, protect the guest OS and exposed services, management interfaces, snapshots, images and backups. A base image should contain approved software, no embedded credentials, and a clear patch and replacement schedule.

An IaaS customer patches its guest while the provider normally secures the hypervisor. For containers, isolate processes, restrict privileges, apply resource limits, and understand the shared-kernel boundary. For serverless, scope each function’s identity to its required actions and treat event payloads as untrusted input.

### Legal and contractual aspects

**Data residency** describes where copies are stored or processed. **Jurisdiction** concerns applicable legal authority, including factors beyond the selected region. Check rules and contract terms for backups, support access, subprocessors, lawful disclosures, retention and cross-border transfer. Contracts should address access to audit evidence, incident communication, availability commitments, recovery expectations and data return or deletion at termination.

An investigation may need reliable timestamps, integrity checks, authorized handling and a documented chain of custody for evidence. The applicable requirements depend on the data, parties and locations involved. A certification and an SLA address different questions from legal compliance.

Frameworks and obligations also serve different roles. ISO/IEC 27001 concerns an information security management system. SOC 2 is an attestation report about controls within a defined scope. PCI DSS applies in relevant cardholder-data environments. Statutes and regulations such as HIPAA and GDPR depend on applicability.

Governance translates applicable obligations and organizational policy into ownership, access rules, monitoring and evidence.

## Shared Responsibility Model

```mermaid
graph TB
    subgraph "Customer Responsibility"
        C1[Customer Data]
        C2[Identity & Access]
        C3[Applications]
        C4[OS/Network Config]
    end

    subgraph "Provider Responsibility"
        P1[Physical Security]
        P2[Network Infrastructure]
        P3[Hypervisor/Host OS]
        P4[Hardware/Compute/Storage]
    end

    subgraph "Varies by Service Model"
        S1[SaaS: Provider manages more]
        S2[PaaS: Shared OS/App]
        S3[IaaS: Customer manages more]
    end

    C1 & C2 & C3 & C4 -.-> S1 & S2 & S3
    P1 & P2 & P3 & P4 -.-> S1 & S2 & S3
```

### Responsibility by Model

| Layer | SaaS | PaaS | IaaS |
|-------|------|------|------|
| **Data** | Customer | Customer | Customer |
| **Identity** | Customer | Customer | Customer |
| **Application** | Provider | Customer | Customer |
| **Runtime/OS** | Provider | Provider | Customer |
| **Virtualization** | Provider | Provider | Provider |
| **Physical** | Provider | Provider | Provider |

---

## Cloud Security Threats (CSA Top Threats)

| # | Threat | Description |
|---|--------|-------------|
| 1 | **Data Breaches** | Unauthorized access to sensitive data |
| 2 | **Misconfiguration** | Open S3 buckets, exposed databases |
| 3 | **Insecure Interfaces/APIs** | Vulnerable APIs, weak authentication |
| 4 | **Account Hijacking** | Phishing, credential stuffing |
| 5 | **Malicious Insiders** | Admin abuse, data theft |
| 6 | **Advanced Persistent Threats** | Long-term targeted attacks |
| 7 | **Data Loss** | Accidental deletion, no backups |
| 8 | **Insufficient Due Diligence** | Vendor risk assessment gaps |
| 9 | **Abuse of Cloud Services** | Crypto mining, DDoS from cloud |
| 10 | **DoS/DDoS** | Service disruption |

---

## Identity & Access Management (IAM)

### Core Concepts

| Concept | Description |
|---------|-------------|
| **Identity** | User, group, role, service account |
| **Authentication** | Verify identity (MFA, SSO, certificates) |
| **Authorization** | What identity can do (RBAC, ABAC, PBAC) |
| **Audit** | Log all access attempts |

### AWS IAM example

This example shows an identity policy for a read-only workload role that retrieves objects under a teaching-materials prefix. The trust policy and role assignment are separate. This policy does not grant permission to list the bucket.

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::example-course-materials/lectures/*"
  }]
}
```

### Best Practices
- **Least Privilege** - Minimum permissions needed
- **MFA Everywhere** - Especially for root/admin
- **Role-Based** - Use roles, not user policies
- **Rotate Credentials** - Automatic rotation
- **Service Accounts** - For applications, not users
- **Condition Keys** - Time, IP, MFA, tags

---

## Data Protection

### Encryption

| State | Methods | Key Management |
|-------|---------|----------------|
| **At Rest** | AES-256, SSE-S3, SSE-KMS, SSE-C | KMS, CloudHSM, Customer-managed |
| **In Transit** | TLS 1.2/1.3, IPsec, SSH | Automatic |
| **In Use** | Confidential Computing (TEE/SGX/SEV) | Hardware-isolated |

### Key Management
The service encrypts data using a data encryption key. A KMS-managed wrapping key protects that data key. Store the wrapped data key with the encrypted data and authorize its unwrap only for the intended workload. Audit key use and decide how rotation or key loss affects restores.

### Tokenization
- Replace sensitive data with tokens
- Format-preserving for legacy systems
- Vault stores token↔original mapping

---

## Network Security

### Cloud Network Controls

| Control | AWS | Azure | GCP |
|---------|-----|-------|-----|
| **VPC/VNet** | VPC | Virtual Network | VPC |
| **Subnets** | Public/Private | Subnets | Subnets |
| **Firewall** | Security Groups + NACL | NSG | Firewall Rules |
| **NAT** | NAT Gateway | NAT Gateway | Cloud NAT |
| **Bastion** | Session Manager | Bastion | IAP |
| **Private Link** | PrivateLink | Private Link | Private Service Connect |

### Zero Trust Network
Use authenticated workload and user identities, request-specific authorization, least privilege, segmentation, and ongoing monitoring. Network location is one input to policy evaluation.

### DDoS Protection
| Layer | Protection |
|-------|------------|
| **L3/L4** | AWS Shield, Azure DDoS, Cloud Armor |
| **L7** | WAF, Rate limiting, Bot management |
| **DNS** | Route 53, Cloud DNS, Azure DNS |

---

## Application Security

### Secure Development Lifecycle
```
Plan → Code → Build → Test → Deploy → Operate
  │      │      │      │       │        │
  ▼      ▼      ▼      ▼       ▼        ▼
Threat  SAST   SCA    DAST   Config   Runtime
Model   Scan   Scan   Scan   Mgmt     Protection
```

### Container Security
| Layer | Controls |
|-------|----------|
| **Image** | Base image scan, sign/verify, minimal base (distroless) |
| **Registry** | Vulnerability scanning, policy enforcement |
| **Runtime** | Falco, Sysdig, admission controllers (OPA/Gatekeeper) |
| **Kubernetes** | RBAC, Network Policies, Pod Security Standards |

### Serverless Security
- **Function permissions** - Least privilege IAM roles
- **Dependencies** - Scan for vulnerabilities
- **Secrets** - Never in code, use Secrets Manager
- **VPC** - Deploy in VPC for network isolation
- **Concurrency limits** - Prevent runaway costs

---

## Compliance & Governance

### Common Frameworks
| Framework | Focus | Cloud Relevance |
|-----------|-------|-----------------|
| **ISO 27001** | ISMS | All providers certified |
| **SOC 2** | Security, Availability, Confidentiality | Audit reports available |
| **PCI DSS** | Payment data | Validated services only |
| **HIPAA** | Healthcare data | BAA required |
| **GDPR** | EU personal data | Data residency, DPA |
| **FedRAMP** | US Government | Authorized services |

### Cloud Governance
```mermaid
graph TB
    Policy[Policy Engine] --> Guardrails[Guardrails]
    Policy --> Budgets[Budgets/Quotas]
    Policy --> Tags[Tagging Strategy]

    Guardrails --> Prevent[Preventive Controls]
    Guardrails --> Detect[Detective Controls]

    Prevent --> SCP[Service Control Policies]
    Prevent --> IAM[IAM Boundaries]
    Detect --> Config[Config Rules]
    Detect --> CloudTrail[CloudTrail/Logs]
```

---

## Incident Response in Cloud

### Cloud-Specific Challenges
- **Ephemeral resources** - Evidence disappears
- **Shared responsibility** - Coordination with provider
- **Distributed logs** - Multiple sources
- **Jurisdiction** - Data location legal issues

### Response Framework
1. **Prepare** - Runbooks, contacts, tools
2. **Detect** - GuardDuty, Security Hub, SIEM
3. **Analyze** - Timeline, scope, impact
4. **Contain** - Revoke keys, isolate resources, snapshot
5. **Eradicate** - Remove malware, patch vulns
6. **Recover** - Restore from clean backups
7. **Post-Incident** - Lessons learned, update controls

---

## Exam preparation

- **Short answer:** Distinguish threat, vulnerability, risk and control. Define data residency, tenant isolation and noisy neighbor.
- **Long answer:** Design SaaS security for a university. Cover policy responsibilities, identity, data partitioning, audit logs, recovery and vendor assessment.
- **Scenario:** A stale administrator grants public sharing on a confidential tenant repository. Identify preventive, detective and corrective controls, then explain the evidence needed to scope the incident.
- **Design problem:** Compare VM, container and serverless security boundaries. Explain who patches each layer and which responsibilities the customer retains.

[Reading: NIST Guidelines on Security and Privacy in Public Cloud Computing](https://csrc.nist.gov/pubs/sp/800/144/final).

## Resources

- [Unit 5 PDF](/resources/cloud-computing/Unit%205%20-%20Cloud%20Security.pdf)
- [Related: Cloud Architecture](/cloud-computing/unit-2)
- [Related: Platforms](/cloud-computing/unit-6)

---

## Practice Questions

1. Explain the shared responsibility model for SaaS, PaaS, and IaaS.

2. Design an IAM policy for: Developers can read/write S3 objects in `dev-*` buckets only with MFA.

3. Compare Security Groups vs NACLs in AWS. When to use each?

4. What is Zero Trust? How does it differ from traditional perimeter security?

5. List the CSA Top 5 cloud threats and one mitigation for each.

6. How does incident response differ in cloud vs on-premise?