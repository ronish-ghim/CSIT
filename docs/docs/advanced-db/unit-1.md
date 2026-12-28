# Unit 1: Enhanced ER and Relational Models

**CSC475 · 8 hours** · [Unit 1 lecture slides](/resources/advanced-db/Unit1_EER.pptx) · [Syllabus coverage](/syllabus#csc475-advanced-database)

Start with the facts and rules that a database must represent. Then use ER or EER notation to draw those rules, convert the diagram to relations, and query the resulting tables. Storage and indexes come last because they change how the DBMS finds records, while the earlier steps determine what those records mean.

## ER modeling fundamentals

- The **entity–relationship (ER) model** describes the information and business rules of a domain before choosing tables or storage structures.
- An **entity** is an individually identifiable thing, such as student 101.
- An **entity type** describes the common attributes of entities of that kind.
- An **entity set** is the current collection of those entities.
- A **relationship type** describes an association among entity types, while a relationship instance is one actual association, such as student 101 enrolling in CSC475.

- An **attribute** describes a property. Its **domain** is the set of permitted values.
  - **Structure:** A simple attribute has no modeled subparts. A composite address can be split into street and city.
  - **Number of values:** Date of birth is single-valued. Telephone numbers can be multivalued.
  - **Source of the value:** Birth date is stored. Age can be derived from it so the value does not become stale.

- A **candidate key** is a minimal identifying set of attributes.
- A **primary key** is the candidate key chosen as the principal identifier.
- A **strong entity** has an identifying key of its own.
- A **weak entity** depends on an owner entity for identification. A **partial key** distinguishes a weak entity among records belonging to the same owner. An invoice line number can repeat across invoices. InvoiceID and LineNo together identify one line.

**Degree** counts participating roles in a relationship. A binary relationship has two roles, and a ternary relationship has three. A recursive relationship such as Employee supervises Employee uses role names to distinguish supervisor from subordinate. A ternary relationship such as Supplier supplies Part to Project records a fact about the triple.

Three binary relationships may preserve all pairwise associations yet lose which supplier supplied which part to which project.

**Cardinality** gives the maximum number of related instances, producing 1:1, 1:N and M:N relationships. **Participation** specifies the minimum. In Department employs Employee, a department may employ zero or more employees and each employee must have one department. Thus Department has participation (0,N), and Employee has (1,1).

**Worked weak entity example.** Invoice 201 and Invoice 202 can each have LineNo 1. An InvoiceLine must participate in exactly one identifying relationship to its Invoice, while one invoice can identify several lines. In the relational design, (InvoiceID, LineNo) identifies the line and InvoiceID references the owner. A deletion policy must handle dependent lines, for example by rejecting the deletion or cascading it where permitted.

In Chen notation, rectangles represent entity types, diamonds relationships, ovals attributes, and double rectangles and diamonds weak entities and their identifying relationships. Underlining marks a key. Double ovals mark multivalued attributes, dashed ovals derived attributes, and double lines total participation.

## Subclasses, superclasses and inheritance

- The **Enhanced ER model (EER)** adds semantic constructs for types, inheritance, and complex constraints.
- A **subclass** is a subset of a **superclass**.

A Faculty member with employee ID 17 is the same entity as Employee 17. Faculty inherits the employee identifier, attributes and applicable relationship participation and may add rank, research area, and a Teaches relationship.

**Specialization** is top-down refinement. Dividing Employee into Faculty, Staff and Admin by job role is an example.

**Generalization** is bottom-up abstraction. Car, Truck and Motorcycle can be generalized into Vehicle when they use a common vehicle identifier and share properties such as registration year. Both produce an IS-A hierarchy. A hierarchy permits one direct superclass per subclass. A lattice permits multiple inheritance.

For example, TeachingAssistant can inherit from Student and Employee and must meet both memberships.

| Constraint | Meaning | Example |
|---|---|---|
| Disjoint | At most one subclass in this specialization | Salaried or Hourly under a single pay contract |
| Overlapping | Multiple memberships are permitted | A Person may be both Student and Employee |
| Total | At least one subclass membership is required | Every payment uses a supported payment subtype |
| Partial | Zero memberships are allowed | Only some employees are Managers |

The two constraints work independently. Read their combinations as membership counts for one superclass entity.

- **Disjoint and total:** exactly one.
- **Overlapping and total:** one or more.
- **Disjoint and partial:** zero or one.
- **Overlapping and partial:** zero or more.

In common EER notation, use a circle marked d or o with a double or single superclass line for total or partial coverage. A **predicate-defined** subclass follows a condition such as JobType = Faculty. A **user-defined** subclass requires membership to be recorded explicitly. The same superclass can have separate classifications by job type and by pay type.

### Worked specialization: job type and pay type

The lecture classifies Employee in two independent ways. If employee 17 has JobType = Engineer and PayType = Salaried, they belong to Engineer under the job classification and SalariedEmployee under the pay classification. Each classification may be disjoint without preventing membership in both classifications. Engineer adds EngType, and SalariedEmployee adds Salary. Manager can participate in Manages even when all employees participate in Works.

When every job subtype is defined by a predicate on the same field, such as JobType, the specialization is **attribute-defined**. JobType is the defining attribute. Coverage can be partial if a technical writer has no job subtype, independently of whether every employee needs a pay subtype.

### Inserting and deleting subtype memberships

- **Insert into a subclass.** The same entity must belong to the superclass. For a predicate-defined subclass, its attributes must also satisfy the membership rule.
- **Insert into a superclass.** Total coverage requires at least one subclass membership. Disjoint, total coverage requires exactly one membership in the specialization.
- **Delete from a superclass.** Remove all corresponding subclass memberships. Deleting just one subclass membership can keep the superclass entity if the remaining memberships satisfy the constraints.

For example, an employee changing from Hourly to Salaried under a disjoint, total specialization must still be in exactly one subtype when the change is complete. Treat both membership changes as one transaction.

### Worked EER specialization: hospital

A hospital records all people as Person. Some are Patient, Doctor or Nurse, and a doctor can also be a patient. Mark the Person specialization overlapping and partial. Every Doctor is exactly one of Resident and Consultant for this example, so mark that separate specialization disjoint and total. Use PersonID as the inherited identifier in every subtype.

Admissions need a separate association because a patient can be admitted repeatedly.

```mermaid
flowchart TD
    P["Person"] --- O["o: partial"]
    O --- A["Patient"]
    O --- D["Doctor"]
    O --- N["Nurse"]
    D === T["d: total"]
    T --- R["Resident"]
    T --- C["Consultant"]
```

The diagram shows which person types may overlap and which doctor types are mandatory and disjoint. The [hospital mapping below](#hospital-example-from-diagram-to-tables) shows how those rules carry over to tables.

## Categories, aggregation and composition

- A **category**, or **union type**, is a subset of the union of multiple entity types.
  - **Membership:** An Owner may be a Person, Bank, or Company.
  - **Partial category:** Include only eligible entities that actually own property.
  - **Total category:** Include every entity in the union.

A shared subclass such as TeachingAssistant instead belongs to the intersection of its parent sets. A category whose sources have unrelated keys can use OwnerID plus references to the source entities.

If the design uses exactly one source per owner, enforce exactly one non-null source reference and use uniqueness constraints to keep a source from receiving duplicate owner records.

In the vehicle-registration example, Owner is a partial category of Person, Bank and Company. A company without a registered vehicle need not appear in Owner. A bank owner retains bank attributes, and a person owner retains person attributes. Owns can reference Owner as a single role even when the source entity types use different keys.

**EER aggregation** treats a relationship instance and its participants as a unit that can participate in a further relationship. A supervisor evaluates an employee's assignment to a particular project. Model the assignment first:

$$
\texttt{WorksOn(Employee, Project, Hours)}
$$

Then relate Evaluation to the assignment key:

$$
(\text{EmployeeID},\;\text{ProjectID}).
$$

Referencing Employee and Project separately would allow evaluation of pairs that have no assignment.

In **UML**, a class represents an entity type, an association represents a relationship, and an association class can represent a relationship with attributes. A hollow triangle points to a general superclass. A hollow diamond at the whole end denotes shared aggregation. A filled diamond denotes **composition**, a strong whole–part association with exclusive ownership at a time.

An invoice line is owned by its invoice. A cascading delete may implement this lifetime rule when retention requirements permit it. Read multiplicity at an association end as the number of instances at that end for one instance at the other end.

```mermaid
erDiagram
    EMPLOYEE ||--o{ ASSIGNMENT : undertakes
    PROJECT ||--o{ ASSIGNMENT : includes
    ASSIGNMENT ||--o{ EVALUATION : receives
    INVOICE ||--|{ LINE_ITEM : contains
```

The diagram is a crow’s-foot illustration. In a Chen-style exam answer, enclose WorksOn and its participants to show aggregation, and label the distinct notation used for subtype constraints.

## Relational model and mapping

A **relation schema** names a relation and describes its attributes and domains. A **relation instance** is a set of tuples under that schema. The theoretical model has no duplicate tuples or inherent row order. SQL query results can contain duplicates and require ORDER BY for guaranteed order. A **superkey** uniquely identifies a tuple.

A **foreign key** is a column or group of columns that references an identifying key, usually the primary key, in the same or another relation. The mapping table abbreviates primary key as PK and foreign key as FK.

- **Entity integrity** requires a non-null primary key.
- **Referential integrity** requires each applicable non-null foreign key to match a referenced key.

A declared UNIQUE constraint on nullable columns can have dialect-specific null behavior. SQL predicates involving NULL can evaluate to UNKNOWN, so use IS NULL to test it.

| ER construct | Relational mapping | Constraint to preserve |
|---|---|---|
| Strong entity | One table with its identifying key | PK and applicable alternate keys |
| Composite attribute | Store component columns | Domain constraints per component |
| Multivalued attribute | Separate table with owner FK and value | PK normally includes owner and value |
| Weak entity | Owner FK plus partial key | Combined PK and mandatory owner |
| 1:1 | FK on a suitable side, preferably with total participation | UNIQUE on FK and NOT NULL where mandatory |
| 1:N | FK and relationship attributes on the N side | NOT NULL for mandatory participation |
| M:N or ternary | Association table with participant FKs | Choose key from actual cardinality rules |
| Aggregated relationship | Reference the association table's key | Pair or tuple must already exist |

For example, consider these relations:

$$
\begin{gathered}
\texttt{Student(StudentID, Name)}\\
\texttt{Course(Code, Title)}\\
\text{and }\texttt{Enrollment(StudentID, Code, Term, Grade)}
\end{gathered}
$$

Use the following primary key in Enrollment so retakes in later terms are permitted:

$$
(\text{StudentID},\;\text{Code},\;\text{Term})
$$

The FKs refer to Student and Course. A dependent table that stores marks for a specific attempt should reference all three key columns.

### Mapping specialization

A subtype can keep common data in a superclass table, repeat inherited data in separate subtype tables, or store the entire specialization in one table. A **discriminator** is a column that records which subtype applies. Separate indicators are useful when more than one subtype can apply.


| Strategy | Applicability and example | Trade-off |
|---|---|---|
| Superclass and subclass tables | Employee(EID, Name), Faculty(EID, Rank), Staff(EID, Shift) | Works for all four constraint combinations. Shared data is stored once and subclass reads can require joins. |
| Subclass tables only | Faculty(EID, Name, Rank), Staff(EID, Name, Shift) | Requires total coverage. Disjointness gives the cleanest layout. Overlap duplicates inherited data and complicates updates and global identity. |
| One table with one discriminator | Employee(EID, Name, Kind, Rank, Shift, AccessLevel) | Suits disjoint sets. Allow a base-only case for partial coverage and use checks for subtype fields. |
| One table with multiple indicators | Person(PID, Name, IsStudent, IsEmployee, Major, Salary) | Represents overlap. For total coverage require at least one true indicator and constrain subtype-only fields. |

```sql
CREATE TABLE employee (
    emp_id integer PRIMARY KEY,
    name varchar(100) NOT NULL
);
CREATE TABLE faculty (
    emp_id integer PRIMARY KEY REFERENCES employee(emp_id) ON DELETE CASCADE,
    rank varchar(30) NOT NULL,
    research_area varchar(100)
);
SELECT e.name, f.rank
FROM employee AS e JOIN faculty AS f ON f.emp_id = e.emp_id;
```

The shared PK/FK prevents orphan faculty records. The FK alone permits a base employee with zero memberships and an employee in more than one subtype table. Disjointness and total coverage across multiple tables need an additional design such as coordinated deferred constraints, subtype discriminator constraints, or transactional enforcement.

### Worked comparison of the four mappings

Suppose employee 17 is salaried and employee 42 is hourly. Pay type is disjoint and total, so every employee must appear in exactly one pay subtype. Both share EmployeeID and Name.

| Mapping | Where employee 17 is stored | How to recover all employees |
|---|---|---|
| Superclass and subclass tables | Employee stores ID and Name. SalariedEmployee stores ID and Salary. | Read Employee for common fields. Join the matching pay table for pay details. |
| Subclass tables only | SalariedEmployee stores ID, Name and Salary. | Combine common fields from SalariedEmployee and HourlyEmployee. The total constraint is essential because an employee with no subtype would have nowhere to be stored. |
| One table with one discriminator | Employee stores ID and Name, pay type Salaried, and Salary. The hourly field is empty. | Read Employee directly. Use the discriminator and checks to identify the applicable pay field. |
| One table with multiple indicators | Employee stores ID and Name, IsSalaried true and IsHourly false, and Salary. | Read Employee directly. Enforce exactly one true flag for this pay example. For overlapping subtypes, independent flags can both be true. |

The shared-key design preserves one Employee record even across multiple classifications. A discriminator applies to one specialization. A single pay-type field does not also encode whether someone is an engineer or manager.

### Hospital example: from diagram to tables

Map the four types to relations:

$$
\begin{gathered}
\texttt{Person(PersonID, Name)}\\
\texttt{Patient(PersonID, BloodGroup)}\\
\texttt{Doctor(PersonID, LicenseNo)}\\
\text{and }\texttt{Nurse(PersonID, Grade)}
\end{gathered}
$$

In these relations, Patient, Doctor and Nurse each use PersonID as both their primary key and a foreign key to Person. Resident and Consultant are one level lower. Each uses PersonID as a primary key and a foreign key to Doctor. Enforce one doctor subtype per doctor with an appropriate discriminator or coordinated constraint. An Admission table can use AdmissionID as its primary key and include foreign keys to Patient and Ward, together with admission and discharge timestamps. This lets the same patient have several separate admissions.

The example uses the superclass-and-subclass table strategy. The shared keys preserve identity across levels. The extra membership constraint ensures each Doctor has exactly one of the lower-level subtypes.

## Advanced SQL

The enrollment mapping above defined Student, Course and Enrollment. The next query uses Enrollment to rank the students within one course and term.

A **view** is a named query used to express a reusable relation or expose selected columns. A **common table expression (CTE)** names a query expression within one statement. A recursive CTE uses an anchor and recursive step to express hierarchies. When traversing arbitrary graphs, handle cycles explicitly.

A **window function** computes over related rows while retaining one result row per input row. GROUP BY instead collapses rows into groups. A **trigger** invokes a database action in response to an event. See [Unit 5](/advanced-db/unit-5) for timing and execution semantics.

```sql
-- Relations used here: enrollment(student_id, code, term, grade)
WITH results AS (
    SELECT student_id, grade
    FROM enrollment
    WHERE code = 'CSC475' AND term = '2083-Spring'
)
SELECT student_id, grade, DENSE_RANK() OVER (ORDER BY grade DESC) AS place
FROM results
WHERE grade IS NOT NULL
ORDER BY place, student_id;
```

For grades 90, 90 and 85, DENSE_RANK returns 1, 1 and 2. RANK returns 1, 1 and 3. A correlated EXISTS subquery evaluates whether at least one matching row exists.

For example, in a query whose outer table is Student aliased as s, the predicate EXISTS (SELECT 1 FROM enrollment e WHERE e.student_id = s.student_id) keeps a student if the inner query finds any matching enrollment.

A LEFT JOIN keeps every row from its left input. When a student has no matching enrollment, columns from Enrollment are NULL. To keep all students while looking up enrollments for CSC475, put the course filter in ON. Moving it to WHERE removes rows with no matching enrollment because the comparison with NULL does not pass the filter.

## File organization, hashing and indexing

The SQL statement describes the results the user needs. The DBMS still has to find the underlying records. A **page** or **block** is a unit of storage and buffer transfer. A record locator commonly identifies a page and a slot. **File organization** determines placement of base records.

An **index** is an auxiliary access structure that maps search-key values to records, blocks or qualifying entries. An index search key need not be unique.

| Organization | Method | Strength | Limitation |
|---|---|---|---|
| Heap | New records go where space is available | Cheap inserts and efficient full scans | Equality lookup usually scans without an index |
| Sorted file | Records are physically ordered by a field | Ordered scans and range lookup | Maintaining order makes arbitrary inserts expensive |
| Hashed file | A hash function computes a target bucket | Fast expected equality access | Scattered range values and overflow under collisions or skew |

- **Internal hashing** assigns entries to memory slots.
  - **Collision handling:** Open addressing probes other slots. Chaining keeps collided entries together in a chain.
- **External hashing** assigns records to disk buckets made of pages.
  - **Overflow:** A bucket that fills can use overflow pages.

Consider the hash function:

$$
h(k)=k\bmod 4
$$

Keys 5 and 9 both map to bucket 1. This is a hash collision. The bucket can store multiple records, and an overflow page or another collision-handling scheme is needed when capacity is exhausted. Static hashing uses a fixed bucket count.

Extendible hashing uses a directory and local/global depths to split buckets. Linear hashing expands incrementally through a split pointer. Database hashing here concerns physical lookup.

Textbooks distinguish indexes by whether the search field determines the order of the base file:

- **Primary index:** Uses the ordered key of a sorted file.
  - **Coverage:** Can be sparse, for example with one boundary entry per page.
- **Clustering index:** Uses an ordering field that is not a key.
  - **Coverage:** Often has one entry per distinct value of that field.
- **Secondary index:** Uses a non-ordering field.
  - **Coverage:** Must provide dense coverage, possibly through lists of record locators.

- **Dense index:** Provides an entry or equivalent record coverage for every search-key value.
- **Sparse index:** Stores selected boundary entries and scans from the relevant boundary to find a record.
- **Multilevel index:** Indexes lower levels so a lookup can narrow the search in stages.
- **B+ tree:** Keeps all root-to-leaf paths at the same depth.
  - **Navigation:** Internal nodes guide the search. Linked leaves hold data entries.
  - **Maintenance:** Splits and merges preserve the tree's balance.

A B+ tree supports equality and range queries. Each additional index consumes space and adds write maintenance.

**Worked calculation.** A sorted file has 10,000 records and holds 100 per page, giving 100 data pages. A sparse primary index with one entry per page needs 100 entries. A dense unique index needs 10,000 entries. For a search key between two sparse boundary entries, follow the preceding boundary and search its page.

An unindexed heap equality search on a unique key requires up to 100 page reads. Index page reads and any data fetch must both be counted in a cost comparison.

## Exam practice

- **Short answer:** Define a weak entity and distinguish partial key from foreign key. In InvoiceLine(InvoiceID, LineNo), LineNo is partial and InvoiceID is the FK.
- **Long answer:** Model Person as Patient, Doctor and Nurse in a hospital. Allow staff to receive treatment, specify optional or mandatory coverage, then constrain Doctor subtypes Resident and Consultant. Mark two independent constraint sets. Convert your model using the four mapping strategies and explain applicability.
- **Problem:** A supplier can ship the same part to multiple projects on different dates. Propose a relation for shipments. If repeated shipments may share the date, use ShipmentID or a sequence in addition to the triple and date.
- **Conceptual:** Compare a Person/Company Owner category with a StudentEmployee shared subclass. Write the former as a subset of a union and the latter as a subset of an intersection.
- **Storage problem:** Compare hash and B+ tree indexes for membership lookup and monthly date ranges. Explain the role of overflow and linked leaves.

Further reading: Elmasri and Navathe, *Fundamentals of Database Systems*, chapters on conceptual design and indexing. [Database System Concepts companion material, chapters 5–7 and 13–14](https://www.db-book.com/slides-dir/). Continue to [Unit 2](/advanced-db/unit-2) or [lab practice](/advanced-db/lab).

## Past-year and model-set questions

Questions are grouped by topic. The labels identify their original paper and question number. Repeated prompts share one answer, and parts spanning different units appear under their respective topics. Select a question to reveal its answer.

### EER, specialization and generalization

**Model Set Q1, Q4 · 2080 Q1, Q5 · 2079 Q5**

::: details What does EER add to ER modeling? Compare specialization and generalization, and explain aggregation.

The **enhanced entity–relationship model** extends entities, attributes and relationships with subtype hierarchies, inheritance, subtype membership constraints, categories and aggregation. A **category** is a subset of a union of entity types. For example, an Owner may be a Person or a Company.

| Process | Direction | Example |
|---|---|---|
| Specialization | Top-down, from a general type to particular subtypes | Divide Employee into Engineer and Technician. |
| Generalization | Bottom-up, from multiple types to a common supertype | Combine shared properties of Car and Truck in Vehicle. |

**Aggregation** represents a relationship and its participants as a higher-level unit that can participate in another relationship. Suppose Employee works on Project and a Manager monitors a specific assignment. Aggregate Employee–WorksOn–Project and relate Manager to that combination. In relations, an Assignment table with key (EmployeeID, ProjectID) can be referenced by Monitoring.

**What the extensions represent.** A subtype inherits its supertype's identifier and shared properties and can add its own attributes or relationships. Membership constraints specify whether subtypes may overlap and whether every supertype instance must be classified. An Owner category can draw members from Person and Company even when the two entity types have different attributes and keys.

**Worked aggregation.** Suppose employee E7 works on projects P2 and P8. Manager M4 monitors only E7's assignment to P2. Model the monitored object as the assignment identified by $(E7,P2)$. A relationship from Manager to Employee alone would leave the project ambiguous. Store the monitoring association as $\mathrm{Monitoring}(M4,E7,P2)$ with a composite foreign key to Assignment.

:::

### Supertype, subtype and membership constraints

**2082 Q7–Q9 · 2081 Q4**

::: details Explain supertypes and subtypes and distinguish the constraints on specialization and generalization.

A **supertype** defines shared attributes and relationships. A **subtype** is a subset whose members inherit those properties and retain the same identity. Engineer inherits EmployeeID and Name from Employee and may add EngineeringGrade.

| Dimension | Options | Meaning |
|---|---|---|
| Disjointness | Disjoint or overlapping | An entity belongs to at most one subtype if disjoint and may belong to several if overlapping. |
| Completeness | Total or partial | Every supertype entity belongs to at least one subtype if total. Partial allows entities in none. |

These dimensions are independent. An item may be required to be either a Book or a Journal, giving total and disjoint membership. A library member may be a student, staff member, both or neither, giving partial and overlapping membership. Common EER notation uses **d** and **o** for disjointness and overlap, and double and single lines for total and partial completeness.

To apply the two constraints, first count the subtypes an instance can belong to, then check whether zero memberships is allowed. A **total, disjoint** hierarchy requires exactly one membership. A **total, overlapping** hierarchy requires at least one and allows several. For example, if every contributor must be an Author, a Reviewer or both, someone who does both is valid. A contributor in neither subtype is invalid. In a **partial, disjoint** hierarchy, zero or one membership is allowed.

:::

### Library EER design and relational mapping

**2082 Q11 · 2079 Q1**

::: details Design a library EER model with disjoint and overlapping hierarchies and mandatory participation. Map it to relations.

Generalize Book and Journal into LibraryItem, sharing ItemID and Title. Every item is exactly one of Book or Journal. Specialize Member into StudentMember and StaffMember, permitting both or neither. Each Loan must reference exactly one Member and one LibraryItem. Each member or item can occur in many loans.

```mermaid
flowchart TD
    I["LibraryItem"] --> D["Total and disjoint"]
    D --> B["Book"]
    D --> J["Journal"]
    M["Member"] --> O["Partial and overlapping"]
    O --> S["StudentMember"]
    O --> T["StaffMember"]
    I -->|one item per loan| L["Loan"]
    M -->|one member per loan| L
```

| Relation | Primary key | Attributes and references |
|---|---|---|
| LibraryItem | ItemID | Title |
| Book | ItemID | ItemID → LibraryItem, ISBN |
| Journal | ItemID | ItemID → LibraryItem, ISSN |
| Member | MemberID | Name |
| StudentMember | MemberID | MemberID → Member, StudentNumber |
| StaffMember | MemberID | MemberID → Member, StaffNumber |
| Loan | LoanID | MemberID → Member, ItemID → LibraryItem, IssuedOn, DueOn |

Each subtype uses its supertype key as both primary and foreign key. The one-to-many loan relationships put foreign keys on Loan, the many side. Both must be non-null to enforce mandatory Loan participation. The Book and Journal foreign keys enforce parent existence. Add a transaction-level constraint or encode the rule in the schema so that each item occurs in exactly one subtype.

**Test the mapping with sample rows.** Insert item 10 into LibraryItem and Book, member 21 into Member and both member subtype tables, and a Loan that refers to item 10 and member 21. The member's dual role is valid because that hierarchy overlaps. Putting item 10 in Journal as well would violate disjointness. Removing its only Book row would violate total specialization. A Loan with a missing member or item violates mandatory participation, which the non-null foreign keys enforce.

:::

### Primary file organization and hashing

**2081 Q5 · 2080 Q4**

::: details Define primary file organization and explain why hashing helps.

**Primary file organization** determines how records themselves occupy pages. A heap places rows without key order, a sorted file orders by a key, and a hashed file maps keys to buckets. A **hash function** computes a bucket from a key. With $h(k)=k\bmod 10$, both 27 and 37 go to bucket 7. To find key 27, read that bucket and compare actual keys to handle the collision. Overflow pages or bucket splitting can handle growth. Hashing reduces page reads for equality searches when keys are well distributed. Range queries benefit little because adjacent keys may occupy different buckets.

**Worked bucket lookup.** Suppose bucket 7 holds keys 27 and 37. To insert 47, compute $h(47)=7$ and place the record in that bucket if space remains. Otherwise, a static hashed file can add an overflow page. A later lookup for 47 visits bucket 7 and follows its overflow chain if needed. Long overflow chains reduce the advantage of hashing. In extendible or linear hashing, bucket splits help adapt to growth.

:::

### Indexing and multilevel indexes

**Model Set Q12(a) · 2079 Q4**

::: details What is an index, and how does a multilevel index work?

An **index** stores search-key entries that locate matching rows or pages. An ordered OrderDate index can seek to the beginning of a date range and scan the matching keys. Indexes require space and maintenance during writes. A **multilevel index** places an index over pages of the level below it. With 1,000 leaf pages and an ideal fan-out of 100, about ten parent pages and one root suffice. Search follows a root-to-parent-to-leaf path before any separate data-page fetch. A B+ tree maintains balanced levels and links leaves for range scans.

**Example of upper-level entries.** A first-level index spans 1,000 leaf pages. With up to 100 child pointers per internal page, one level above the leaves needs 10 pages, and the next needs one root.

$$
\left\lceil\frac{1000}{100}\right\rceil=10,
\qquad
\left\lceil\frac{10}{100}\right\rceil=1
$$

At each level the separators narrow the search-key range. For a date range, seek to the first qualifying leaf and follow leaf links while keys are in range. This avoids revisiting the root for every matching row.

:::
