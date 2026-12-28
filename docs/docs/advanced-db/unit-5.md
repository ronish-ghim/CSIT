# Unit 5: Advanced Database Models, Systems and Applications

**CSC475 · 8 hours** · [Unit 5 lecture slides](/resources/advanced-db/Unit5_AdvancedDatabaseModels.pptx) · [Practical handout](/resources/advanced-db/Pratical%20Lab%20Sheet%20on%20ADBMS.pdf) · [Syllabus coverage](/syllabus#csc475-advanced-database)

The earlier units covered how a DBMS represents, queries and distributes data. This unit asks what changes when the database must react to an event, preserve a fact's history, search a map or a media collection, infer a new fact, or rank documents. Each model below starts with the question it is designed to answer.

## Active databases and triggers

An **active database** reacts automatically to declared events. A SQL **trigger** implements this behavior for supported events such as INSERT, UPDATE, or DELETE.

- An **event–condition–action (ECA) rule** describes when the database reacts and what it does.
  - **Event:** The change or occurrence that activates the rule.
  - **Condition:** The test that decides whether the action should run.
  - **Action:** The operation the system performs when the condition is satisfied.

In an inventory example, inserting a sale is the event, a positive quantity is a condition, and deducting stock is the action.

| Dimension | Variants and consequences |
|---|---|
| Timing | BEFORE can validate or change a row. AFTER can record or propagate a completed statement's change. INSTEAD OF can translate operations on a view where supported. |
| Granularity | Row triggers run for each affected row. Statement triggers run once for the statement, subject to product rules. |
| Row images | NEW contains the new row for INSERT or UPDATE. OLD contains the previous row for UPDATE or DELETE. |
| Coupling | Immediate rules execute with the triggering work. Deferred rules may execute later in the transaction. Asynchronous rules execute separately when the platform supports them. |

### When and how often a rule runs

The event tells the DBMS when to consider the rule. The condition decides whether to take the action. When no condition is declared, every matching event can trigger the action, subject to timing and granularity.

- **Before, after, or instead of.** A BEFORE rule can reject an invalid change. An AFTER rule can maintain a summary. An INSTEAD OF rule can translate an update on a view into changes to its base tables.
- **Once per row or once per statement.** If one UPDATE gives five employees a raise, an applicable row trigger can run five times. A statement trigger can handle the update once, for example to write one audit entry for the whole operation.
- **Immediate, deferred, or detached consideration.** An immediate rule evaluates its condition during the triggering work. A deferred rule checks at a later point, such as the end of the transaction where supported. A detached rule is handled in a separate transaction. A detached notification can be appropriate after a change is committed, while a stock constraint needs to affect the original sale.

Disabling a rule leaves its definition available to enable again. Dropping it removes the definition. Some platforms support named rule groups or explicit invocation. The commands and available timing options depend on the DBMS.

### Worked PostgreSQL example: prevent overselling

Product stores the quantity available. Sale stores a purchase referencing one Product. The quantity constraint rejects invalid sale sizes. The trigger handles the stock check and deduction together: the UPDATE must find a product with enough stock, or the function raises an error and the sale fails.


```sql
CREATE TABLE product (
    product_id integer PRIMARY KEY,
    available integer NOT NULL CHECK (available >= 0)
);
CREATE TABLE sale (
    sale_id integer PRIMARY KEY,
    product_id integer NOT NULL REFERENCES product(product_id),
    quantity integer NOT NULL CHECK (quantity > 0)
);

CREATE FUNCTION deduct_stock() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    UPDATE product
       SET available = available - NEW.quantity
     WHERE product_id = NEW.product_id
       AND available >= NEW.quantity;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Insufficient stock for product %', NEW.product_id;
    END IF;
    RETURN NEW;
END;
$$;

CREATE TRIGGER deduct_stock_after_sale
AFTER INSERT ON sale
FOR EACH ROW EXECUTE FUNCTION deduct_stock();
```

Try these operations in order after creating the tables and trigger. Run the failing insert as its own statement, outside an explicit transaction, so you can inspect the prior committed sale afterward.

```sql
INSERT INTO product (product_id, available) VALUES (7, 8);
INSERT INTO sale (sale_id, product_id, quantity) VALUES (1, 7, 3);
SELECT available FROM product WHERE product_id = 7; -- 5

INSERT INTO sale (sale_id, product_id, quantity) VALUES (2, 7, 6); -- error
```

After the first sale, five units remain. The second sale is rolled back. The conditional UPDATE makes the check and decrement one operation on the product row. A design permitting sale edits or deletion needs compensating logic or immutable sales plus reversal records.

Use declarative constraints when they directly express an invariant. Triggers are appropriate for dependent actions such as audit entries, derived summaries and view updates. Think about firing order, repeated or recursive activation, termination, transactional rollback, bulk updates, rule enablement, and testability.

### Worked trigger cases: maintain a department total

The lecture's department salary example illustrates how a single derived value reacts to different row events. Assume every employee has one department and a non-null salary.

| Event | Adjustment |
|---|---|
| INSERT | Add NEW.salary to the new department's total. |
| DELETE | Subtract OLD.salary from the old department's total. |
| UPDATE within one department | Apply NEW.salary minus OLD.salary to that department. |
| UPDATE that moves an employee | Subtract OLD.salary from the old department and add NEW.salary to the new department. |

If a department total starts at 100,000 and one salary changes from 40,000 to 45,000, the total becomes 105,000. A later move subtracts the full 45,000 from the old department. Use the same transaction when the total must reflect committed employee rows exactly. Test updates, transfers, deletion and rollback.

## Temporal databases

- A **temporal database** manages time-dependent facts.
  - **Valid time:** When the fact holds in the modeled world.
  - **Transaction time:** When the database considers a version current, usually maintained by the system.

A **bitemporal** record has both. An event records a point in time, an interval records a period, and a time series records observations ordered by time.

### Time dimensions and changes to versions

The slides also distinguish **decision time**, when a person or process made the decision. An organization may approve a raise on January 25 (decision time), make it effective February 1 (valid time), and enter it on February 15 (transaction time). A **unitemporal** design tracks one axis. A **bitemporal** design tracks two, commonly valid and transaction time. A **tritemporal** design tracks all three when the decision date matters separately.

A versioned table represents changes by opening and closing intervals. An insert starts the first version. A change closes the old version at the new version's start and adds a row for the new state. A logical deletion closes the current interval so future dates no longer match, while historical dates can still retrieve it. Some models represent an open end with a special value. The example below uses NULL as an explicit open-end convention, and its query checks for that case.

### Worked example: the same date, two answers

Suppose a raise takes effect February 1, 2026, but is recorded on February 15. The first row keeps what the database believed before the correction. The next two rows record the corrected salary history.

| Employee | Salary | Valid period | Recorded period |
|---|---:|---|---|
| 101 | 50,000 | Jan 1 onward | Jan 1 to Feb 15 |
| 101 | 50,000 | Jan 1 to Feb 1 | Feb 15 onward |
| 101 | 55,000 | Feb 1 onward | Feb 15 onward |

Each interval is half-open: [start, end) includes its start and excludes its end. An open-ended interval is stored with a NULL end in this example. Thus, the two recorded periods meet at February 15, and the corrected valid periods meet at February 1 without overlapping.

```sql
CREATE TABLE salary_history (
    emp_id integer NOT NULL,
    salary integer NOT NULL,
    valid_start date NOT NULL,
    valid_end date,
    recorded_start date NOT NULL,
    recorded_end date
);

INSERT INTO salary_history VALUES
    (101, 50000, '2026-01-01', NULL,         '2026-01-01', '2026-02-15'),
    (101, 50000, '2026-01-01', '2026-02-01', '2026-02-15', NULL),
    (101, 55000, '2026-02-01', NULL,         '2026-02-15', NULL);

SELECT salary
FROM salary_history
WHERE emp_id = 101
  AND valid_start <= DATE '2026-02-10'
  AND (valid_end IS NULL OR DATE '2026-02-10' < valid_end)
  AND recorded_start <= DATE '2026-02-20'
  AND (recorded_end IS NULL OR DATE '2026-02-20' < recorded_end);
```

The first two predicates about dates ask, "Which salary was effective on February 10?" The recorded-time predicates ask, "What did the database believe about that date on February 20?" The result is 55,000. Change both recorded-time comparisons to February 10 and the result is 50,000 because the correction had not yet been recorded.

A **timeslice** returns facts at a chosen instant. A **temporal join** matches keys and overlapping intervals and typically returns the intersection period. For finite half-open intervals A and B, overlap requires both conditions:

$$
A_{\text{start}}<B_{\text{end}}
\quad\text{and}\quad
B_{\text{start}}<A_{\text{end}}
$$

The intersection has the later start and the earlier end. For example, [1, 5) and [3, 7) intersect on [3, 5). **Coalescing** merges adjacent or overlapping intervals whose non-temporal values are identical.

Temporal aggregation can weight quantities by duration. Attribute versioning stores a sequence of timestamped values for a changing property such as salary. A relational design can instead store one row per version. Enforce valid period order and any business rule against overlapping versions, and distinguish open-ended validity from missing timestamps.

## Spatial databases

- A **spatial database** stores objects in a coordinate space and supports spatial predicates and indexes.
  - **Vector representation:** Models objects as points, lines, or polygons.
  - **Raster representation:** Stores values in cells, as in satellite imagery.

- A **coordinate reference system (CRS)** establishes what coordinates and units mean.
- An **SRID** identifies a spatial reference system in products such as PostGIS.

Geometry uses the coordinate system's units. Geography in PostGIS models longitude and latitude on the earth and expresses ST_DWithin distance in metres.

| Query | Example |
|---|---|
| Range | Find restaurants within 1 km of a hotel |
| Point-in-polygon | Determine a parcel's municipality |
| Nearest neighbor | Find the closest hospital |
| Spatial join | Return pairs of roads and rivers that intersect |

- An **R-tree** organizes objects by minimum bounding rectangles.
  - **Mechanism:** Group bounding rectangles hierarchically to narrow the search.
  - **Exact check:** A box match identifies a candidate, so the actual geometry may still need testing.
  - **R*-tree variant:** Uses improved splits and reinsertion to reduce overlap.
- A **quadtree** partitions two-dimensional space into quadrants.
- A **k-d tree** splits space recursively along coordinate axes, which is useful for suitable point data.

In PostGIS, a GiST index supports commonly used spatial predicates. The snippets below assume that the named tables and coordinate columns already exist. The first finds restaurants within 1,000 metres of hotel 7. The second pairs districts and sites when a district covers a site, including its boundary. The third returns road and river pairs that intersect.

```sql
-- restaurants.location and hotels.location are geography(Point, 4326).
CREATE INDEX restaurants_location_idx ON restaurants USING gist (location);
SELECT r.name
FROM restaurants r JOIN hotels h ON h.hotel_id = 7
WHERE ST_DWithin(r.location, h.location, 1000);

-- district.geom and site.geom are geometry with matching SRIDs.
SELECT d.name, s.name
FROM district d JOIN site s ON ST_Covers(d.geom, s.geom);

SELECT a.name, b.name
FROM roads a JOIN rivers b ON ST_Intersects(a.geom, b.geom);
```

ST_Covers includes an object lying on the boundary, while ST_Contains has stricter interior semantics. For raw longitude and latitude points use ST_SetSRID(ST_MakePoint(longitude, latitude), 4326) before casting to geography. Setting the SRID labels coordinates; ST_Transform converts values from one CRS to another. Use compatible SRIDs and units.

## Multimedia databases

A **multimedia database** manages media objects and associated descriptive, structural and technical metadata. Content includes formatted text, graphics, images, audio, video and animation. A hospital image archive can filter by modality and date, retrieve scans of similar appearance, and stream a large result without loading the whole object into memory.

Media can reside in large objects or external object storage referenced by metadata, depending on consistency and delivery needs.

- **Metadata-based retrieval** searches named attributes, such as the date or creator of an image.
- **Content-based retrieval** extracts descriptions of the media and compares them by similarity.
  - **Images:** Color histograms summarize distributions. Texture and local features such as SIFT describe visual structure.
  - **Audio:** MFCC and pitch features characterize the signal.
  - **Video:** Key frames, motion, or scene boundaries capture useful structure.
  - **Learned representations:** Embeddings describe media as vectors.

A search engine compares those vectors with Euclidean distance or cosine similarity. Locality-sensitive hashing and approximate nearest-neighbor indexes trade exactness for scalability. Multidimensional tree indexes can degrade when high-dimensional distances are weakly discriminating. High similarity can still miss semantic intent; this difference is termed the **semantic gap**.

The lecture also mentions object recognition, semantic tags and image captions. Suppose a catalog contains a beach photo. A color histogram may retrieve images with similar blue and yellow regions, including irrelevant ones. An object recognizer can suggest tags such as “beach” or “boat,” while captioning produces a searchable sentence. The catalog can combine these cues with verified metadata, like date and photographer. Suggested tags and captions can be wrong, so preserve their source and review important labels.

A typical content-based retrieval pipeline has three stages.

1. **Ingest:** Store the object and metadata, extract features, and index the descriptors.
2. **Search:** Extract a descriptor from the query and rank candidate objects by similarity.
3. **Deliver:** Return ranked results and stream the selected media as needed.

Data management issues include encoding and compression, transcoding, ownership and retention, synchronizing audio with video, latency and throughput for playback, and relevance assessment.

## Deductive databases

- A **deductive database** stores facts and rules and derives relations through logical inference.
- The **extensional database (EDB)** contains stored facts.
- The **intensional database (IDB)** contains rule-defined predicates.

- **Datalog** expresses relations and inference rules as predicates.
  - **Head:** The fact the rule derives, to the left of :-.
  - **Body:** The conditions that must all hold, to the right of :-.
  - **Safety:** In a safe positive rule, every head variable appears in a positive body predicate. This ties the derived values to facts or earlier results.

```text
parent(asha, bina).
parent(bina, chandra).
parent(chandra, dipa).

ancestor(X,Y) :- parent(X,Y).
ancestor(X,Y) :- parent(X,Z), ancestor(Z,Y).
```

The base rule first yields (asha,bina), (bina,chandra), and (chandra,dipa). One recursive pass adds (asha,chandra) and (bina,dipa). The next adds (asha,dipa). Evaluation reaches a **least fixed point** when no new facts appear. **Bottom-up** evaluation derives facts from rules and extensional data. **Top-down** evaluation starts from a query such as ancestor(asha,Y) and works toward the supporting facts.

Memoization or tabling helps avoid repeating or cycling through the same goal. A **semi-naive** bottom-up evaluation uses newly derived tuples to avoid rederiving all earlier combinations each round. With negation, stratification gives a well-defined evaluation order when a predicate is not recursively dependent on its negation.

```sql
CREATE TABLE parent (parent_id text, child_id text);
INSERT INTO parent VALUES ('asha', 'bina'), ('bina', 'chandra'), ('chandra', 'dipa');

WITH RECURSIVE ancestor(person, descendant) AS (
    SELECT parent_id, child_id FROM parent
    UNION
    SELECT a.person, p.child_id
    FROM ancestor a JOIN parent p ON p.parent_id = a.descendant
)
SELECT descendant FROM ancestor WHERE person = 'asha';
```

The SQL anchor starts with the same parent facts. Its recursive step extends a known ancestry path by one parent link. It returns bina, chandra and dipa for asha, in no guaranteed order. Use UNION here to eliminate duplicate pairs and reach a fixed point even if a finite input contains cycles. Cycles can still create self-ancestor results and should be rejected where the real-world domain forbids them.

## Information retrieval and web search

**Information retrieval (IR)** finds and often ranks documents by relevance to an information need. SQL filters use explicit predicates. IR also has to handle variation in wording, context, relevance, and incomplete queries.

- An **inverted index** maps a term to its postings list.
  - **Contents:** The list can store document IDs, frequencies, and positions.
  - **Purpose:** Frequencies help ranking, while positions let the engine check whether words occur together in a phrase.

| Document | Terms |
|---|---|
| D1 | distributed database query |
| D2 | database query query |
| D3 | spatial map |

In the postings below, the number after a document ID is the term frequency.

| Term | Postings with frequencies |
|---|---|
| database | D1:1, D2:1 |
| query | D1:1, D2:2 |

The Boolean query database AND query intersects the document IDs and returns D1 and D2. A **phrase query** also checks positions. In D1 the phrase "database query" starts at position 2, and in D2 it starts at position 1. The reverse phrase "query database" matches neither document because no occurrence of query is followed immediately by database. To rank documents instead, one common score is **TF-IDF**. Here tf is a word's frequency within one document, df is the number of documents containing the word, and N is the total number of indexed documents.

$$
\operatorname{TF\!-\!IDF}=\operatorname{tf}\times\ln\!\left(\frac{N}{\operatorname{df}}\right)
$$

Here N = 3 and the term query has df = 2. Its raw frequency is 1 in D1 and 2 in D2, so its scores are about 0.405 and 0.811 before normalization. Cosine similarity compares document or query vectors relative to their lengths. **BM25** also adjusts for document length and reduces the extra credit from repeated occurrences of a term. Tokenization, normalization, stemming, and stop-word handling influence what the index matches.

**Precision** measures how many retrieved results are relevant. **Recall** measures how many of all relevant documents were retrieved. With 10 retrieved results, 6 relevant results among them, and 8 relevant documents overall:

$$
P=\frac{6}{10}=0.60,\qquad R=\frac{6}{8}=0.75
$$

$$
F_1=\frac{2PR}{P+R}\approx0.667
$$

Precision at k evaluates only the first k ranked results.

A **web search engine** discovers URLs with a crawler, applies crawl policies, fetches and parses pages, canonicalizes duplicates, builds distributed indexes and ranks results. A crawl frontier schedules candidate URLs. Link analysis such as PageRank estimates link-based importance, while relevance signals can include text match, location or freshness.

Web scale, rapidly changing content, multilingual pages, near duplicates, low-quality or adversarial content and uneven link coverage complicate retrieval. Search cannot return a page its accessible indexes have never encountered.

## Supplementary models

**Mobile databases** support clients with intermittent connectivity, variable bandwidth and limited power. Hoarding preloads expected data, caching keeps recent copies, and synchronization uploads offline changes. Use version numbers and idempotent operation IDs for reconnects. Last-writer-wins can drop a meaningful update; domain-specific merge or manual review is appropriate for conflicts such as editing the same booking.

Location-awareness supports spatial lookups while mobility causes session handoff.

**XML** stores ordered elements and attributes in a tree. XPath selects nodes such as //employee[dept='CS']/projects/project/@id. XQuery can select and transform XML. For the employee element below, the XPath returns project ID P1, and the XQuery returns the name element for Mira. Native XML systems include BaseX and eXist-db. **JSON** models objects, arrays and scalar values. PostgreSQL JSONB supports key/value filters and GIN indexes, while MongoDB and CouchDB use document-oriented storage.

```xml
<employee id="101">
  <name>Mira</name>
  <dept>CS</dept>
  <projects><project id="P1">AI Research</project></projects>
</employee>
```

```text
for $e in //employee
where $e/dept = 'CS'
return $e/name
```

```sql
CREATE TABLE employee_document (id integer PRIMARY KEY, data jsonb NOT NULL);
CREATE INDEX employee_document_skills_idx
ON employee_document USING gin ((data -> 'skills'));

INSERT INTO employee_document VALUES
    (101, '{"name":"Mira","dept":"CS","skills":["Python","SQL"]}');

SELECT data ->> 'name'
FROM employee_document
WHERE data ->> 'dept' = 'CS' AND (data -> 'skills') ? 'Python';
```

The PostgreSQL query returns Mira because the document has department CS and the skills array contains Python.

**Distributed SQL** systems offer SQL access and coordination over distributed storage. Spanner, CockroachDB, TiDB and YugabyteDB differ in architecture, replication protocols, SQL compatibility and workload focus. See [Unit 4](/advanced-db/unit-4) for CAP, NoSQL families and sharded query patterns.

As a supplementary NoSQL exercise, use MongoDB aggregation with a department match, an unwind of skills, grouping by skill, sorting by count and a limit of five.

## Exam practice

- **Short answer:** Define ECA, valid time, spatial range query, inverted index and least fixed point. Give a concrete example of each.
- **Long answer:** Compare trigger timing and granularity, then write a trigger that adjusts stock and trace successful and failed inserts.
- **Problem:** Write an as-of query selecting both valid and recorded periods. Explain how revising a February fact in March affects both time dimensions.
- **Problem:** Add parent(dipa, ema) to the Datalog example and trace the derivation of ancestor(asha, ema).
- **Applied:** Design metadata and visual similarity queries for a photo collection and explain why relevance and exact field equality differ.
- **Numerical:** A search returns 12 pages including 9 relevant ones, of 15 relevant overall. Precision is 0.75 and recall is 0.60. Describe one ranking change that can improve precision at the top five without changing full-list recall.

[Database System Concepts companion material on XML and IR](https://www.db-book.com/slides-dir/) · [Introduction to Information Retrieval](https://nlp.stanford.edu/IR-book/) · [Advanced Database labs](/advanced-db/lab).

## Past-year and model-set questions

Questions are grouped by topic. The labels identify their original paper and question number. Repeated prompts share one answer, and parts spanning different units appear under their respective topics. Select a question to reveal its answer.

### Active databases and triggers

**2082 Q3 (trigger part) · 2081 Q10 · 2080 Q11 · 2079 Q11 (trigger part)**

::: details Explain active databases, trigger uses and how to apply a trigger.

An **active database** automatically reacts to specified events. A **trigger** registers an event, timing and action, and can include a condition. In the event–condition–action model, an INSERT, UPDATE or DELETE is an event, a test of row values is a condition, and an audit insert or corrective action is the response. Triggers can audit changes, enforce rules involving multiple fields or maintain derived data. They add write overhead and can create ordering or recursion issues. Prefer a declarative constraint when it directly expresses the rule.

This PostgreSQL example writes an audit record only when an updated Salary changes. Assume Employee has emp_id and salary, and SalaryAudit has corresponding emp_id, old_salary and new_salary columns.

```sql
CREATE FUNCTION audit_salary() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO SalaryAudit (emp_id, old_salary, new_salary)
  VALUES (NEW.emp_id, OLD.salary, NEW.salary);
  RETURN NEW;
END;
$$;

CREATE TRIGGER salary_changed
AFTER UPDATE OF salary ON Employee
FOR EACH ROW
WHEN (OLD.salary IS DISTINCT FROM NEW.salary)
EXECUTE FUNCTION audit_salary();
```

**Trace the event, condition and action.** Updating an Employee salary from 40,000 to 45,000 fires the row-level trigger after the update. OLD provides 40,000, NEW provides 45,000, and IS DISTINCT FROM evaluates to true, so the function logs both values for that employee. An update assigning the same value fails the condition and creates no audit row. If the transaction rolls back, the audit insert rolls back with it. A BEFORE trigger is useful when a rule needs to validate or modify an incoming row. An AFTER trigger is appropriate here because the action records the completed row modification within the transaction.

:::

### Spatial databases and analysis

**2082 Q3 (spatial part) · 2081 Q11 · 2079 Q11 (spatial part)**

::: details Define spatial databases, distinguish them from conventional scalar data storage, and explain common analyses.

A **spatial database** represents locations and shapes such as points, lines and polygons. It adds spatial types, coordinate reference systems, geometric predicates and specialized indexes. Scalar columns can record coordinates, while spatial types and operations express questions about shapes directly and can use spatial indexes to narrow candidates.

| Analysis | Example |
|---|---|
| Containment | Find schools inside a ward polygon. |
| Intersection or overlay | Identify roads crossing a flood zone, or compute the segments inside it. |
| Distance and nearest neighbor | Find the nearest hospitals or those within a specified distance. |
| Buffering | Build a 500-meter zone around a river. |
| Network analysis | Find a shortest route along connected roads using distance or travel time. |

For distance queries, choose a suitable coordinate reference system or a geodetic operation so the units and distance model match the task.

**Worked spatial query.** Store schools as points and flood zones as polygons with a common coordinate reference system. In PostGIS, test whether each point intersects the flood polygon, including a point on its boundary.

```sql
SELECT DISTINCT s.school_id
FROM School AS s
JOIN FloodZone AS f
  ON ST_Intersects(s.geom, f.geom);
```

A spatial index can narrow the candidate pairs using bounding boxes, after which the predicate checks the actual geometries. DISTINCT returns each school once when several zones overlap. If the business rule excludes boundary points, choose a containment predicate with the required boundary semantics.

:::

### Deductive databases

**2082 Q3 (deductive part) · 2079 Q12(b)**

::: details What is a deductive database? Explain facts, rules and inference.

A **deductive database** stores facts and derives additional facts by applying logical rules. In Datalog, the rule head is inferred when its body is satisfied. Consider a route database.

```prolog
edge(a, b).
edge(b, c).
reachable(X, Y) :- edge(X, Y).
reachable(X, Z) :- reachable(X, Y), edge(Y, Z).
```

Recursive inference is useful for reachability, hierarchy traversal and dependency analysis.

**Inference trace.** The stored edge facts form the extensional database. The reachable predicate is intensional because its facts are derived from rules.

1. Apply the base rule to obtain reachable(a,b) and reachable(b,c).
2. Apply the recursive rule with $X=a$, $Y=b$, $Z=c$ to obtain reachable(a,c).
3. Apply the rules again. No new reachable pairs appear, so the result is at a fixed point.

The rules express the same query even if additional edges are inserted. There is no need to store every reachable pair manually.

:::

### Temporal databases and time dimensions

**Model Set Q11**

::: details Why use a temporal database? Explain its time dimensions.

A **temporal database** records time associated with facts so users can recover history, ask what applied on a date or audit what the system knew at the time. **Valid time** is when a fact holds in the modeled world. **Transaction time** is when a version is recorded as current in the database. A **bitemporal** database tracks both.

Suppose a salary raise applies from April 1 but payroll records it on April 10. The raise's valid time begins April 1, while its transaction time begins April 10. A query asking for the corrected salary applicable April 5 returns the raise. A query asking what the database reported on April 5 uses the earlier recorded version. Half-open intervals, such as $[t_{\mathrm{start}},t_{\mathrm{end}})$, allow successive versions to share an endpoint without overlap.

| Question | What to examine | Result in the raise example |
|---|---|---|
| What salary is now believed to apply on April 5? | Valid time on April 5, as recorded currently | The raised salary |
| What did the system report on April 5? | The versions visible at transaction time April 5 | The earlier salary |
| When was the change actually recorded? | The start of transaction time for the raise record | April 10 |

A valid-time database supports effective-date queries and a transaction-time database supports reconstruction of recorded history. Tracking both lets the database preserve the distinction when corrections are entered retroactively.

:::

### Multimedia databases

**Model Set Q10 · 2081 Q12(b)**

::: details Explain multimedia databases and their applications.

A **multimedia database** manages media such as images, audio, video and animation along with metadata or derived descriptors. It can store content as large objects or maintain references to external storage. Metadata supports searches by fields such as date, title or author. Feature descriptors or embeddings can support similarity searches, while large audio and video objects can require streaming and substantial storage.

Applications include retrieving medical images by patient and study, searching broadcast archives by metadata and transcripts, cataloging digital-library images, and serving recorded lectures. For example, an archive query can filter videos by date and search their transcripts for “relational algebra.”

**Example design.** A lecture archive records the video ID, course, recording date, storage reference and transcript. Index the course and date fields for exact filters and the transcript for text search. A user can find database lectures containing “relational algebra” and play the matched recording. For image search, the system may rank similar images using extracted features. Media-rich workloads also require capacity planning, bandwidth for delivery and permissions for access to the content.

:::

### Information retrieval

**2080 Q12(b)**

::: details Write a short note on information retrieval.

**Information retrieval (IR)** finds documents relevant to a user's information need and often ranks results. An **inverted index** maps terms to postings lists containing document identifiers and possibly term frequencies or positions. For “query optimization,” the system can intersect term postings for Boolean AND, check adjacent positions for an exact phrase, or rank candidate documents with a method such as BM25.

**Precision** measures the fraction of retrieved documents that are relevant. **Recall** measures the fraction of all relevant documents that were retrieved.

$$
\mathrm{Precision}=\frac{|\mathrm{Relevant}\cap\mathrm{Retrieved}|}{|\mathrm{Retrieved}|},
\qquad
\mathrm{Recall}=\frac{|\mathrm{Relevant}\cap\mathrm{Retrieved}|}{|\mathrm{Relevant}|}
$$

**Worked evaluation.** If eight of the ten returned documents are relevant, there are two false positives. If the collection contains twenty relevant documents, twelve were missed.

$$
\mathrm{Precision}=\frac{8}{10}=80\%,\qquad
\mathrm{Recall}=\frac{8}{20}=40\%
$$

The result list is mostly relevant, but it finds fewer than half of all relevant documents. Expanding a query can improve recall, while phrase matching or filters may improve precision. Evaluate both measures using the same relevance judgments.

:::
