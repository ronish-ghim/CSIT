# Unit 3: Building DSS

**Course:** Decision Support System  
**Priority:** High  
**Source:** `Unit_3_Building_DSS.pdf`

---

## Overview

This unit covers the technical architecture and components for building DSS applications.

---

## Architecture

### DSS Architecture Layers
```
┌─────────────────────────────────────┐
│         Presentation Layer          │  ← User Interface
├─────────────────────────────────────┤
│         Application Layer           │  ← Business Logic, Models
├─────────────────────────────────────┤
│         Data Layer                  │  ← Database, Warehouse
├─────────────────────────────────────┤
│         Knowledge Layer             │  ← Rules, Cases, Ontologies
└─────────────────────────────────────┘
```

### Client-Server Architecture
- **Thin client** - Web-based, server-side processing
- **Thick client** - Local processing, offline capability
- **Mobile DSS** - Responsive, touch-optimized

### Cloud-Based DSS
- SaaS DSS platforms
- Scalable model execution
- Collaborative decision making

---

## Components

### 1. Data Management Subsystem
- **Database** - Operational data
- **Data Warehouse** - Historical, aggregated data
- **Data Marts** - Department-specific subsets
- **ETL Processes** - Extract, Transform, Load
- **OLAP** - Multidimensional analysis

### 2. Model Management Subsystem
- **Model Base** - Library of models
- **Model Base Management System (MBMS)**
- **Model Integration** - Coupling models
- **Solver/Execution Engine**

### 3. Knowledge Management Subsystem
- **Knowledge Base** - Rules, frames, cases
- **Inference Engine** - Forward/backward chaining
- **Knowledge Acquisition Tools**

### 4. User Interface Subsystem
- **Dialog Management** - Navigation, workflow
- **Presentation** - Charts, dashboards, reports
- **Interaction** - What-if, goal seek, sensitivity

---

## Development Tools & Technologies

| Category | Tools |
|----------|-------|
| **Languages** | Python, R, SQL, JavaScript |
| **Frameworks** | Django, Flask, Shiny, Streamlit |
| **Databases** | PostgreSQL, MongoDB, Snowflake |
| **Visualization** | D3.js, Chart.js, Plotly, Tableau |
| **Optimization** | PuLP, OR-Tools, GAMS |
| **Cloud** | AWS, Azure, GCP |

---

## Exam Focus

| Topic | Weight | Key Points |
|-------|--------|------------|
| DSS architecture layers | High | 4 layers, data flow |
| Component functions | High | Data, Model, Knowledge, UI |
| Client-server vs cloud | Medium | Trade-offs |
| MBMS role | Medium | Model storage, execution |

---

## Resources

- 📄 [Unit 3 PDF](../resources/pdfs#unit-3)

---

## Notes for Expansion

> Add your detailed notes here as you study.