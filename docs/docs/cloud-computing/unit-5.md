# Unit 5: Cloud Security

**Course:** Cloud Computing  
**Priority:** Very High  
**Source:** `Unit 5 - Cloud Security.pdf`

---

## Overview

Cloud security addresses the unique challenges of protecting data, applications, and infrastructure in shared, multi-tenant environments.

---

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

### AWS IAM Example
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:PutObject"
      ],
      "Resource": "arn:aws:s3:::my-bucket/*",
      "Condition": {
        "Bool": { "aws:MultiFactorAuthPresent": "true" }
      }
    }
  ]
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
```
┌─────────────────────────────────────────┐
│         Key Hierarchy                   │
├─────────────────────────────────────────┤
│  Root Key (Offline, HSM)                │
│       │                                 │
│  Master Keys (Per Service/Region)       │
│       │                                 │
│  Data Encryption Keys (Per Object)      │
│       │                                 │
│  Encrypted Data                         │
└─────────────────────────────────────────┘
```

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
```
Traditional: Trusted Internal Network
Zero Trust:  No Trusted Network
             
Zero Trust Principles:
├── Verify Identity (Always)
├── Device Health (Compliance)
├── Least Privilege Access
├── Micro-segmentation
└── Continuous Monitoring
```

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

## Exam Focus

| Topic | Weight | Key Points |
|-------|--------|------------|
| Shared Responsibility | Very High | By service model (SaaS/PaaS/IaaS) |
| IAM | Very High | Least privilege, MFA, roles, policies |
| Encryption | High | At rest/transit/use, key hierarchy |
| Network Security | High | VPC, SG/NACL, Zero Trust, DDoS |
| Compliance | Medium | Frameworks, certifications, data residency |
| Incident Response | Medium | Cloud-specific challenges, steps |
| Container/Serverless Security | High | Image scanning, runtime, function perms |

---

## Resources

- 📄 [Unit 5 PDF](/resources/cloud-computing/Unit%205%20-%20Cloud%20Security.pdf)
- 🔗 [Related: Cloud Architecture](/cloud-computing/unit-2)
- 🔗 [Related: Platforms](/cloud-computing/unit-6)

---

## Practice Questions

1. Explain the shared responsibility model for SaaS, PaaS, and IaaS.

2. Design an IAM policy for: Developers can read/write S3 objects in `dev-*` buckets only with MFA.

3. Compare Security Groups vs NACLs in AWS. When to use each?

4. What is Zero Trust? How does it differ from traditional perimeter security?

5. List the CSA Top 5 cloud threats and one mitigation for each.

6. How does incident response differ in cloud vs on-premise?