# Unit 5: Advanced Database Models

**Course:** Advanced Database  
**Priority:** Medium  
**Source:** `Unit5_AdvancedDatabaseModels.pptx`

---

## Overview

This unit covers specialized database models for specific application domains: temporal, spatial, multimedia, mobile, XML/JSON, and NoSQL.

---

## 1. Temporal Databases

### Time Dimensions
| Dimension | Description |
|-----------|-------------|
| **Valid Time** | When fact was true in reality |
| **Transaction Time** | When fact was stored in DB |
| **Bitemporal** | Both valid and transaction time |

### Temporal Data Model
```sql
-- Valid time table
CREATE TABLE Employee (
    emp_id INT,
    name VARCHAR(100),
    dept VARCHAR(50),
    salary DECIMAL(10,2),
    valid_from DATE,
    valid_to DATE,
    PRIMARY KEY (emp_id, valid_from)
);

-- Query: Salary as of 2023-01-01
SELECT * FROM Employee
WHERE emp_id = 101
  AND valid_from <= '2023-01-01'
  AND valid_to > '2023-01-01';
```

### Operations
- **Timeslice** - State at time t
- **Temporal Join** - Join on overlapping time intervals
- **Temporal Aggregation** - Avg salary over time

---

## 2. Spatial Databases

### Spatial Data Types
| Type | Description | Example |
|------|-------------|---------|
| **Point** | Single coordinate | GPS location |
| **LineString** | Connected points | Road, river |
| **Polygon** | Closed LineString | Country boundary, building |
| **MultiPoint/Line/Polygon** | Collections | Multiple locations |

### Spatial Indexes
| Index | Structure | Best For |
|-------|-----------|----------|
| **R-Tree** | Hierarchical MBRs | General spatial |
| **R*-Tree** | Optimized R-Tree | Better overlap |
| **Quad-Tree** | Space decomposition | Point data |
| **KD-Tree** | k-dimensional split | Low-dim points |

### Spatial Queries (PostGIS Example)
```sql
-- Points within 10km
SELECT name FROM cities
WHERE ST_DWithin(geom, ST_MakePoint(85.3, 27.7)::geography, 10000);

-- Polygons containing point
SELECT country FROM countries
WHERE ST_Contains(geom, ST_MakePoint(85.3, 27.7));

-- Intersection
SELECT a.name, b.name
FROM roads a, rivers b
WHERE ST_Intersects(a.geom, b.geom);
```

### Spatial Join
```sql
SELECT c.name, r.name
FROM cities c, rivers r
WHERE ST_Distance(c.geom, r.geom) < 5000;
```

---

## 3. Multimedia Databases

### Challenges
| Challenge | Description |
|-----------|-------------|
| **Large Size** | GBs per object |
| **Complex Structure** | Frames, samples, metadata |
| **Content-Based Retrieval** | Search by color, texture, shape |
| **Real-Time Delivery** | Streaming, QoS |

### Feature Extraction
| Media | Features |
|-------|----------|
| **Image** | Color histogram, texture, shape, SIFT/SURF |
| **Audio** | MFCC, spectral features, pitch |
| **Video** | Key frames, motion vectors, scene changes |

### Indexing
- **Multidimensional Index** - R-Tree on feature vectors
- **Locality-Sensitive Hashing (LSH)** - Approximate nearest neighbor
- **Deep Learning Embeddings** - CNN features + vector DB

---

## 4. Mobile Databases

### Characteristics
- **Disconnected Operation** - Work offline, sync later
- **Limited Resources** - Battery, bandwidth, storage
- **Location Awareness** - GPS-based queries
- **Mobility** - Handoff between cells

### Data Management
| Approach | Description |
|----------|-------------|
| **Hoarding** | Pre-fetch data before disconnect |
| **Caching** | Local cache with invalidation |
| **Synchronization** | Sync on reconnect (conflict resolution) |

### Conflict Resolution
- **Last Writer Wins** - Timestamp-based
- **Application-Specific** - Custom merge logic
- **User Intervention** - Manual resolution

---

## 5. XML/JSON Databases

### XML Database
```xml
<!-- Document -->
<employee id="101">
    <name>John Doe</name>
    <dept>CS</dept>
    <projects>
        <project id="P1">AI Research</project>
        <project id="P2">ML Course</project>
    </projects>
</employee>
```

**XPath Query:**
```text
//employee[dept='CS']/projects/project/@id
```

**XQuery:**
```text
for $e in //employee
where $e/dept = 'CS'
return $e/name
```

### JSON Database (PostgreSQL JSONB)
```sql
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    data JSONB
);

INSERT INTO employees (data) VALUES 
('{"name": "John", "dept": "CS", "skills": ["Python", "ML"]}');

-- Query
SELECT data->>'name' FROM employees 
WHERE data->>'dept' = 'CS' 
  AND data->'skills' ? 'Python';

-- Index
CREATE INDEX idx_skills ON employees USING GIN ((data->'skills'));
```

### Native XML/JSON DBs
- **XML:** BaseX, eXist-db, MarkLogic
- **JSON:** MongoDB, CouchDB, Redis JSON

---

## 6. NoSQL Databases

### CAP Theorem
```
    Consistency
       /\
      /  \
     /    \
Availability ---- Partition Tolerance
```
**Pick 2 of 3** - In practice: CP or AP (network partitions inevitable)

### NoSQL Categories

| Type | Data Model | Examples | Use Case |
|------|------------|----------|----------|
| **Key-Value** | `key → value` | Redis, DynamoDB, Riak | Caching, sessions |
| **Document** | JSON/BSON docs | MongoDB, CouchDB | Content mgmt, catalogs |
| **Column-Family** | Sparse tables | Cassandra, HBase | Time series, analytics |
| **Graph** | Nodes + edges | Neo4j, JanusGraph | Social, recommendations |

### MongoDB (Document)
```javascript
// Insert
db.employees.insertOne({
    name: "John",
    dept: "CS",
    skills: ["Python", "ML"],
    projects: [{id: "P1", name: "AI"}]
});

// Query
db.employees.find({dept: "CS", skills: "Python"});

// Aggregation
db.employees.aggregate([
    {$match: {dept: "CS"}},
    {$group: {_id: "$dept", avg_salary: {$avg: "$salary"}}}
]);
```

### Cassandra (Column-Family)
```text
CREATE TABLE employee_by_dept (
    dept TEXT,
    emp_id UUID,
    name TEXT,
    salary DECIMAL,
    PRIMARY KEY (dept, emp_id)
) WITH CLUSTERING ORDER BY (emp_id ASC);

SELECT * FROM employee_by_dept WHERE dept = 'CS';
```

### Redis (Key-Value)
```text
SET employee:101 '{"name":"John","dept":"CS"}'
GET employee:101

# Hash
HSET employee:101 name "John" dept "CS"
HGETALL employee:101

# Pub/Sub for real-time
PUBLISH notifications "New employee added"
```

---

## NewSQL (Distributed SQL)

| System | Architecture | Features |
|--------|--------------|----------|
| **Google Spanner** | Global Paxos | Strong consistency, SQL |
| **CockroachDB** | Raft | PostgreSQL compatible |
| **TiDB** | Raft | HTAP (Hybrid Transactional/Analytical) |
| **YugabyteDB** | Raft | Geo-distributed |

---

## Exam Focus

| Topic | Weight | Key Points |
|-------|--------|------------|
| Temporal DB | Medium | Time dimensions, timeslice query |
| Spatial DB | High | Data types, R-Tree, PostGIS queries |
| Multimedia | Low | Feature extraction, indexing concepts |
| Mobile DB | Low | Disconnected operation, sync |
| XML/JSON | High | XPath/XQuery, JSONB in PostgreSQL |
| NoSQL Types | Very High | 4 categories, CAP theorem, examples |
| NewSQL | Low | Distributed SQL systems |

---

## Resources

- 📄 [Unit 5 PPTX](/resources/advanced-db/Unit5_AdvancedDatabaseModels.pptx)
- 🔗 [Related: Lab Sheets](/advanced-db/lab)

---

## Practice Questions

1. Explain valid time vs transaction time. Design a bitemporal schema for employee salary history.

2. Write a PostGIS query to find all restaurants within 1km of a hotel.

3. Compare MongoDB vs Cassandra for a social media feed. Which would you choose?

4. What does CAP theorem imply for a globally distributed e-commerce system?

5. Write a MongoDB aggregation to find top 5 skills by frequency in CS department.