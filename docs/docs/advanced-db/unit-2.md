# Unit 2: Object and Object-Relational Databases

**CSC475 · 10 hours** · [Unit 2 lecture slides](/resources/advanced-db/Unit2_Object%20and%20Object%20Relational%20Databases.pptx) · [Syllabus coverage](/syllabus#csc475-advanced-database)

Unit 1 mapped entities and relationships to tables and keys. Here, the university enrollment example shows how to model the same domain as objects and references, declare them in ODL, and query them in OQL. The final section returns to SQL to show how tables can hold complex values.

## Object database concepts

An **object-oriented DBMS (OODBMS)** persists objects and their relationships using an object data model.

### Object identity

An object has **identity**, **state** (attribute values and links), and **behavior** (operations in its interface).

- An **object identifier (OID)** is a stable, system-managed logical identity independent of current values and physical storage address.
- An **application key** identifies an object by a value meaningful to the application, such as a student ID. It can coexist with the OID.
- An **object reference** points to a particular object by its identity. Several objects can reference the same shared object.

Two objects can have the same name and address yet have different OIDs. Even after an object's address changes, references to its OID still target the same object.

### Object equality

The lecture uses **identical states (deep equality)** and **equal states (shallow equality)** to compare object state. Both comparisons differ from asking whether two references identify the very same object.

| Comparison | What is checked |
|---|---|
| Object identity | The OID of the outer object itself |
| Identical states (deep equality in the slides) | The state structure, atomic values and corresponding referenced OIDs agree |
| Equal states (shallow equality in the slides) | The state structure and atomic values agree, but corresponding referenced objects may have different OIDs |

**Worked example.** Address A and Address B are distinct objects with identical field values. Person P and Person Q both reference Address A. Person R references Address B. Assume all other state fields of the three people agree.

- **P and Q** have different outer OIDs but identical states. Their address fields point to the same OID.
- **P and R** have equal states by value. The address fields lead to the same values through different address OIDs, so their states are not identical under the lecture's definition.
- Two references to P have **object identity equality**. They identify the same object even if its address later changes.

Some programming libraries use “deep equality” for recursive content comparison without comparing identity. In an exam, apply the definition given in the course. If a state comparison traverses a cyclic graph, track pairs already compared so the traversal terminates.

### Object structure

The slides express an object abstractly as:

$$
(i,\; c,\; v)
$$

- **i** — object identifier
- **c**: type constructor, which determines the shape of the state, such as a tuple or collection
- **v** — object state

**Atomic values**, such as integers and strings, are the simplest components of a complex value. The other structures organize values in different ways:

- A **tuple** or **struct** groups named fields.
- A **set** is unordered and has unique members. A **bag** allows duplicates.
- **Lists and arrays** are ordered. Arrays are commonly indexed and bounded by their declaration.
- A **dictionary** associates keys with values.

An object can contain an address value and separately reference a shared Department object. A reference preserves sharing, whereas copying a value gives the containing object its own value.

### Worked object structure: a department and its locations

The lecture shows that a complex state can contain references to simpler objects. In this small version, i1 to i5 are OIDs.

```text
(i1, atom, "Research")
(i2, atom, "Kathmandu")
(i3, atom, "Pokhara")
(i4, set, {i2, i3})
(i5, tuple, <Name: i1, Locations: i4>)
```

Start at department i5. Name refers to i1, giving Research. Locations refers to set i4. Following the two members of i4 gives Kathmandu and Pokhara. This is the lecture's abstract reference-based representation. An ODMG schema can also store literal values such as strings directly as attributes.

### Object behavior and inheritance

- **Encapsulation** bundles state with behavior and exposes an interface such as withdraw(amount).
- **Information hiding** keeps storage and implementation details private.
- A **method signature** specifies the name, parameter types and return type. The implementation defines the body.
- **Abstraction** exposes meaningful operations and hides lower-level representation decisions.

The lecture distinguishes **visible attributes**, which a user can read through the query interface, from **hidden attributes**, which users access through operations. For example, an application might query Account.number directly and change its hidden balance through withdraw(amount). The method can check funds before updating the state. Other operations can create or delete objects, return values, or perform calculations.

**Inheritance** allows a subtype to reuse or extend a supertype's definitions. A polymorphic call such as media.duration() can dispatch to the implementation for Audio or Video.

- **Overloading** selects among signatures. **Overriding** supplies a subtype implementation for an inherited signature.
- **Multiple inheritance** requires rules for conflicting names or implementation choices.
- **Selective inheritance** means inheriting selected features where the model permits it.

**Worked inheritance example.** In the lecture, Employee and Student inherit public fields and operations from Person. Employee can add a salary operation, while Student can add an enrollment operation. An EngineeringManager inheriting from Manager and Engineer can face a conflict if both supertypes expose salary with different implementations. The model must select an implementation, require an explicit choice, or reject the ambiguous declaration. Selective inheritance can exclude a feature where the modeling language supports it.

The lecture illustrates overloading with the same plus operator adding integers, adding floating-point numbers, or combining sets in a language that defines those overloads. The operand types determine which operation applies. Overriding instead changes an inherited operation for a subtype, as in the Audio and Video duration example.

### Persistence

**Object persistence** means an object remains stored in the database after the program that created it ends. A **transient object** exists only in the running program. If the program creates a Course object in memory and never makes it persistent, another program cannot retrieve that object after the first program ends.

#### Persistence by naming

- **Persistence by naming** makes an object persistent by giving it a **unique persistent name** in the database.
  - **Mechanism:** The program binds an application-chosen name to the object. For example, it can bind CourseCatalog to a Catalog object, then commit the transaction.
  - **Purpose:** The named object is a **root**, a database entry point. A later session can look up CourseCatalog and follow its references.
  - **Name and identity:** The name is an application-chosen lookup label. The database manages the object's identity through its **OID**.
  - **Limitation:** Giving every course, professor, and enrollment its own name is impractical in a large database.

#### Persistence by reachability

- **Persistence by reachability** can make a transient object persistent by linking it to an already persistent object.
  - **Object graph:** Objects form the nodes. Their references form the links.
  - **Mechanism:** B is reachable from A if one or more references lead from A to B.
  - **Transitive persistence:** A direct link can reach a Course, and following another link can reach its Professor.
  - **Purpose:** A few named roots can provide access to many objects. Individual reachable objects can be retrieved without their own persistent names.

```mermaid
flowchart TD
    A["CourseCatalog: named persistent root"] --> B["Course: directly reachable"]
    B --> C["Professor: indirectly reachable"]
```

1. Create a Catalog, a Course, and a Professor. Each starts as a transient object in this example.
2. Give the Catalog the persistent name CourseCatalog. Store a reference to the Course in the Catalog and a reference to the Professor in the Course.
3. Commit. Under the reachability mechanism, the Course is persistent through the direct link, and the Professor is persistent through the two-link path.
4. In another session, look up CourseCatalog and follow the same links to retrieve the Course and Professor. Neither needs its own persistent name.

The lecture also gives a collection example. Name a persistent set or bag N, then add objects of class C to it. N is the named root, and its members become reachable through the collection. This is how one name can give a program access to many persistent objects.

| Mechanism | How the object becomes persistent | How a later program finds it |
|---|---|---|
| Naming | Bind a unique persistent name to the object | Look up the name directly |
| Reachability | Link the object, directly or indirectly, to a persistent object | Retrieve a known root and follow the references |

The exact naming and persistence APIs depend on the database and language binding. Durable object stores also use transactions, concurrency control and recovery.

## ODMG object model and ODL

The **Object Data Management Group (ODMG)** defined a historical portability standard with four parts.

- **Object model:** Defines objects with identities, literals with values, types, relationships and collections.
- **ODL:** Declares a vendor-independent object schema.
- **OQL:** Queries object instances and collections.
- **Language bindings:** Map object definitions and database operations to host languages such as C++, Smalltalk and Java.

### Reading an ODL declaration

- A **class** defines the structure and operations shared by its instances.
- An **extent** is a named collection of persistent instances. Student is a class and Students is the extent.
- A declared **key** identifies instances by value. The student ID is an application key, while the OID supplies object identity.
- An **attribute** stores a value. A **relationship** holds a reference or collection of references. Its **inverse** names the other end of the association.

### Conceptual design worked example

A university tracks students, courses and their many-to-many enrollments. Decide whether the link needs information of its own. When it carries term and grade, model Enrollment as an object and link it to both Student and Course. That design permits multiple attempts across terms. A simple many-to-many link is suitable when membership alone is sufficient.

```text
class Student (extent Students key student_id) {
    attribute long student_id;
    attribute string name;
    attribute string major;
    relationship set<Enrollment> attempts inverse Enrollment::student;
};

class Course (extent Courses key code) {
    attribute string code;
    attribute string title;
    relationship set<Enrollment> attempts inverse Enrollment::course;
};

class Enrollment (extent Enrollments key attempt_id) {
    attribute long attempt_id;
    attribute string term;
    attribute float grade;
    relationship Student student inverse Student::attempts;
    relationship Course course inverse Course::attempts;
};
```

Read the two ends of each relationship together. An Enrollment holds one Student reference and one Course reference. A Student's attempts set holds all attempts by that student, and a Course's attempts set holds all attempts for that course. The same attempt object appears in both sets. Each attempt needs a student and a course in this design. How the database enforces that requirement depends on the implementation.

### Sample data for the OQL examples

Assume these are all the attempts in the database. Names and majors come from the referenced Student objects. Course codes and titles come from the referenced Course objects. The table shows them alongside each attempt so you can trace the queries by hand.

| Attempt | Student ID | Name | Major | Course code | Course title | Term | Grade |
|---:|---:|---|---|---|---|---|---:|
| 1 | 101 | Mira | CSIT | CSC475 | Advanced Database | 2082-Spring | 82 |
| 2 | 101 | Mira | CSIT | CSC475 | Advanced Database | 2083-Spring | 90 |
| 3 | 102 | Arun | BIT | CSC475 | Advanced Database | 2083-Spring | 80 |
| 4 | 102 | Arun | BIT | CSC481 | Cloud Computing | 2083-Spring | 72 |

## OQL

**OQL (Object Query Language)** is a declarative language for retrieving objects, values and collections. These examples use ODMG-style OQL. Start with the Enrollments extent or follow a reference from an object already in the query.

### Filter attempts and follow a reference

Find students with a grade of at least 80 in CSC475. Iterator a visits one Enrollment at a time. The path a.course.code follows the Course reference and reads the course code. The path a.student.name follows the Student reference and reads the name.

```text
select distinct a.student.name
from a in Enrollments
where a.course.code = "CSC475" and a.grade >= 80
```

Attempts 1, 2 and 3 qualify. DISTINCT collapses Mira's repeated name, so the result contains Mira and Arun in no specified order. Two different students with the same name would also collapse. Select student IDs or Student objects when you want to preserve identity.

### Iterate over a collection and return named fields

Use iterator s for each student and iterator a for the members of that student's s.attempts set. A struct groups the named fields to return for each matching attempt.

```text
select struct(student: s.name, course: a.course.title, grade: a.grade)
from s in Students, a in s.attempts
where s.major = "CSIT"
```

This returns two structs for Mira and Advanced Database, one with grade 82 and one with grade 90. The lecture's employee/project example uses the same pattern: iterate from an employee through the works_on set to get project names. The inverse of Employee.works_on is Project.team.

### Aggregate a collection and then aggregate by group

Select the grades for CSC475 and pass that collection to avg.

```text
avg(select a.grade from a in Enrollments
    where a.course.code = "CSC475")
```

The result is 84. Each attempt contributes once, so Mira contributes two grades. To produce one average per student, group by student first.

To compute an average for each major, name the grouping field major. Within each group, partition holds the contributing bindings. The expression x.a.grade reads the grade from the Enrollment bound to a in entry x.

```text
select struct(major: major,
              average_grade: avg(select x.a.grade from x in partition))
from a in Enrollments
group by major: a.student.major
```

The result gives CSIT an average of 86 and BIT an average of 76. With no course filter, Arun's Cloud Computing attempt contributes to BIT's average. An OQL expression can also invoke an exposed method where the DBMS supports it.

### Extension: find professors teaching a large offering

The original schema describes enrollments without professors or class sections. Add Professor and Offering for this exercise. A Course is the catalog entry. An Offering is a particular section in one term, so instructors and class sizes can vary across offerings. In a fuller design, Enrollment points to Offering, which points to Course. For this query, the extension supplies two paths:

- The Professors extent contains Professor objects with a name and a teaches set of Offering references.
- Each Offering has a term and a students set containing one reference per enrolled student. The set can be derived from the offering's Enrollment objects.

```text
select p.name
from p in Professors
where exists o in p.teaches :
    o.term = "2083-Spring" and count(o.students) > 50
```

A professor with one offering of 51 students in the selected term qualifies. A professor with two 30-student offerings in that term does not qualify because the test applies to each offering separately.

## ODMG language bindings

- A **language binding** lets application code use database sessions, transactions, persistent objects, and collections.
  - **C++ binding:** Uses database-aware references and collection classes.
  - **Java and Smalltalk bindings:** Expose corresponding interfaces through their own object models.
  - **Implementation:** Concrete APIs vary by product.

For the original schema, a program opens a database session and a write transaction, retrieves persistent Student 101 and Course CSC475, and creates a new Enrollment. It supplies the term and grade, sets both references, makes the Enrollment persistent through the binding, and commits. A later session can query Enrollments and follow the saved Course reference to read the title.

ODL declares the schema, OQL expresses retrieval, and the binding lets the application manage transactions and updates. Direct object access can reduce **object-relational impedance mismatch**, the work of translating between an object graph and table rows. Tool availability and portability vary, and repeatedly following individual references can add lookup cost.

## Object extensions to SQL

An **object-relational DBMS (ORDBMS)** keeps SQL tables and queries while adding support for complex types and operations. For the enrollment example, SQL can still store student IDs and course codes as foreign keys while using a structured column for a student address. **SQL3** was the development name associated with SQL:1999. Later SQL editions and products differ in their support. Important concepts include user-defined types, typed tables, references, inheritance, collections and methods.

A **distinct type** separates a domain's type identity from its representation, such as MoneyAmount based on a decimal. A **structured type** has named fields and may declare operations in products supporting type methods.

- An **abstract data type (ADT)** defines permitted values and operations through an interface, with implementation details hidden.
- A **typed table** takes columns from a structured type.

A **REF** value refers to an object row in systems that support reference types. A foreign key stores a value matching a referenced key. An embedded address instead stores its fields within the containing row. A subtype can extend a supertype and a typed subtable can represent its instances through standard-style UNDER syntax. PostgreSQL table inheritance with INHERITS is a separate product feature with different constraint behavior.

Table inheritance can support querying parent and child rows together, but uniqueness across all inherited tables may require separate design.

### PostgreSQL example: composite values and arrays

The person row stores one structured address and an array of skills. The first query tests array membership and reads the city. The second returns one row per skill.

```sql
CREATE TYPE address_t AS (street text, city text, postal_code text);
CREATE TABLE person (
    person_id integer PRIMARY KEY,
    name text NOT NULL,
    address address_t,
    skills text[] NOT NULL DEFAULT '{}'
);
INSERT INTO person VALUES
    (101, 'Maya', ROW('College Road', 'Kathmandu', '44600'), ARRAY['SQL','Java']);
SELECT name, (address).city FROM person WHERE 'SQL' = ANY(skills);
SELECT p.name, skill
FROM person AS p CROSS JOIN LATERAL unnest(p.skills) AS s(skill);
```

The first query returns Maya and Kathmandu. The second returns one Maya row for SQL and one for Java. The array preserves element order and allows duplicates, while ORDER BY controls result ordering. Unnest expands the elements into rows. A JSONB field offers flexible nested values and can be queried with operators such as -> and ->>; see [Unit 5](/advanced-db/unit-5). Use an association table for independently managed members that need strong referential constraints.

A stored BLOB or CLOB can hold large binary or character data, while structured types expose searchable components. Products vary in how large values are stored, streamed and indexed.

### Oracle example: nested tables

This separate Oracle example stores a collection of projects in each department row. Each element is a structured project value with an ID and title.

```sql
CREATE TYPE project_t AS OBJECT (project_id NUMBER, title VARCHAR2(100));
/
CREATE TYPE project_list_t AS TABLE OF project_t;
/
CREATE TABLE department (
    dept_id NUMBER PRIMARY KEY,
    projects project_list_t
) NESTED TABLE projects STORE AS department_projects;

INSERT INTO department VALUES
    (1, project_list_t(project_t(8, 'Digital Library')));
SELECT p.project_id, p.title
FROM department d, TABLE(d.projects) p;
```

The TABLE expression expands the collection, so the query returns project ID 8 and title Digital Library. Oracle stores the collection in department_projects. SQL standards and products also distinguish ordered arrays and unordered multisets. Nested collections are convenient for aggregate objects but can make independent updates, constraints and portability harder.

| Dimension | Relational | Object-relational | Object-oriented |
|---|---|---|---|
| Core representation | Relations and keys | Relations with complex SQL types | Persistent objects and references |
| Navigation | Joins over declared keys | Joins, collection operators and supported references | Traversal via object paths plus object queries |
| Reuse | Relations, views and functions | Structured types and product-specific inheritance | Class inheritance and polymorphism |
| Fitting workload | Shared structured business data | Existing SQL systems with complex values, e.g. spatial records | Identity-rich object graphs such as CAD assemblies |
| Trade-off | Mapping object graphs takes work | Type features vary across SQL engines | Ecosystem and query portability vary across products |

## Connect the two models

In an object database, an Enrollment follows references to its Student and Course. In a SQL design, Enrollment can store a student ID and course code as foreign keys, with term and grade in the same row. Both designs preserve separate attempts. Use an embedded value for details that belong to one record, like an address. Use a relationship or association table when linked objects have independent identities or when the link itself carries data such as a grade.

## Exam practice

- **Short answer:** Define OID, extent and inverse relationship. Explain why a name can change while a reference survives.
- **Long answer:** Explain the four ODMG components. Show how ODL declares classes, OQL navigates their relationships, and a Java or C++ binding persists and retrieves objects.
- **Worked design:** To find professors teaching at least one course with more than 50 students, iterate Professors and filter with an existential test over p.teaches using count(c.students) > 50. With term-specific offerings, count distinct students per offering and term.
- **Applied comparison:** Convert the university schema to an ORDBMS using a composite contact value and an Enrollment table. Discuss which data belongs in a nested collection and which needs independent identity.
- **Conceptual:** Compare a REF, a foreign key and an embedded value for a department associated with many employees.

Further reading: Elmasri and Navathe, *Fundamentals of Database Systems*, object and object-relational chapter. [Database System Concepts companion material, chapters 8 and 29](https://www.db-book.com/slides-dir/). [Lab exercises](/advanced-db/lab). For the SQL examples, see [PostgreSQL value expressions](https://www.postgresql.org/docs/current/sql-expressions.html) and [Oracle collection data types](https://docs.oracle.com/en/database/oracle/oracle-database/21/adobj/collection-data-types.html).

## Past-year and model-set questions

Questions are grouped by topic. The labels identify their original paper and question number. Repeated prompts share one answer, and parts spanning different units appear under their respective topics. Select a question to reveal its answer.

### Object identity, type constructors and OODBMS benefits

**Model Set Q5 · 2081 Q1 · 2079 Q2 (object database part)**

::: details Explain object database concepts, type constructors, object identity and benefits.

An OODBMS stores objects with **identity**, **state** and **behavior**. An **OID** identifies an object independently of its current values and physical location. Two people with the same name and address can have different OIDs, and updating one address does not change the corresponding person's identity.

$$
(i,\ c,\ v)
$$

Here $i$ is the identifier, $c$ is the type constructor and $v$ is the state. Constructors determine value structure. Atomic values form leaves. Tuples group named fields, sets contain unique unordered members, bags allow duplicates, lists and arrays are ordered, and dictionaries map keys to values. A Person can contain an address tuple and reference a shared Department object.

**Encapsulation** exposes operations such as withdraw while hiding internal representation. **Inheritance** shares definitions between types. **Polymorphism** lets an operation dispatch to a subtype implementation. **Persistence** lets objects survive application termination. The model handles complex structures, preserves sharing and reduces conversion between application objects and storage. Tooling and portability vary by implementation.

**How the features work together.** An Employee can hold a reference to a Department shared by several employees. All references reach the same department after its name changes. A Manager subtype can inherit the employee interface and override a bonus calculation. An application can call the same operation on Employee and Manager objects and get the implementation for the actual type. These features are useful for objects with complex state, shared links and specialized behavior, such as engineering assemblies and their components.

:::

### ODMG, ODL and schema diagrams

**2081 Q6 · 2080 Q6 · 2079 Q6 (ODMG part) · 2082 Q10**

::: details Explain the ODMG model and the role and graphical representation of ODL.

The **Object Data Management Group** specification defines an object model, ODL, OQL and language bindings. Objects have identity, while literals are values. A type can declare attributes, relationships and operations. An **extent** is a named collection of instances of a type when declared. A key specifies unique properties within an extent and coexists with object identity.

**Object Definition Language (ODL)** declares the schema. In a diagram, named type nodes identify classes or interfaces, labeled attributes and operations describe their properties and behavior, and relationship connections identify roles and multiplicity. A collection-valued role such as Department.staff has a many end. Inverse roles describe both directions of the same association. An inheritance connection identifies subtype and supertype. For example, connect Department.staff to Employee.department as inverse roles and show Manager inheriting Employee.

**Example ODL schema.** Declare an extent and application key for Employee, and define inverse associations for the Department relationship. The declarations specify schema structure. The implementation of any operation is defined separately.

```text
class Department {
    attribute string name;
    relationship set<Employee> staff inverse Employee::department;
};

class Employee (extent Employees key employeeNo) {
    attribute long employeeNo;
    relationship Department department inverse Department::staff;
};
```

In the diagram, connect the Department and Employee type boxes. Label the Employee end staff with multiplicity many and the Department end department with multiplicity one for a design in which each employee belongs to one department. Show an inheritance link from Manager to Employee if Manager is introduced as a subtype.

:::

### OQL

**Model Set Q6 · 2079 Q6 (OQL part)**

::: details Explain Object Query Language with an example.

**OQL** is ODMG's declarative query language. It supports SQL-like clauses as well as object references, path expressions and collections. Suppose Employees is an extent and each Employee has a department reference.

```sql
SELECT DISTINCT e.name
FROM Employees e
WHERE e.department.name = "Computing"
```

The path follows the department reference and reads its name. The result contains distinct names of Computing employees. Selecting e instead returns the matching objects.

**Trace the query.** If employee objects Mira and Arun refer to Computing and Finance respectively, the extent first supplies both objects. The WHERE expression navigates from each employee to that employee's department. Only Mira satisfies the condition, and the SELECT clause yields her name. DISTINCT matters if several qualifying employee objects share a name. Their OIDs remain distinct even when the projected names match.

:::

### Persistence by naming and reachability

**2082 Q12**

::: details How can an object be made persistent through naming and reachability?

- **Naming.** Use the database's binding operation to assign an object a unique persistent name. It becomes a durable entry point an application can retrieve after restart. Naming every object individually is impractical.
- **Reachability.** Follow references from persistent roots and persist reachable objects. If UniversityCatalog names a Catalog that points to a Course that points to a Professor, all three can persist. The Course and Professor need no separate names.

An unrelated transient object stays in application memory until it is explicitly persisted or becomes reachable from a persistent root, depending on the system's rules.

**Mechanism and effect.** Naming establishes a durable database entry point. Reachability determines which other objects must survive to preserve links from that entry point. If two catalog courses reference the same professor, persistence by reachability preserves the single shared professor object. An application can retrieve the catalog by name and follow either reference to it. A temporary draft course with no path from a persistent root remains transient under reachability unless explicitly persisted.

:::

### Object-oriented and object-relational models

**2080 Q2 · 2079 Q2 (object-relational part)**

::: details Compare the models and explain object features added to SQL.

| Aspect | Object-oriented DBMS | Object-relational DBMS |
|---|---|---|
| Storage model | Persistent objects and extents | SQL tables and rows with extended types |
| Links | OIDs and navigable references | Keys and joins, plus typed references where supported |
| Behavior | Methods and inheritance as core object features | Types, routines and object features extend the relational model |

The **object-relational model** retains relational tables and SQL while extending the kinds of values and operations available. SQL object features include structured user-defined types, collections such as arrays, typed tables and REF values, and type inheritance and methods where implemented. For example, Address can group Street and City inside one Customer column while Customer remains queryable in SQL.

**SQL application.** Consider a Customer table with a structured Address column and a collection of contact numbers. A query can return the customer's row and access a particular address field where supported. Typed table and REF facilities can express links to typed rows. Ordinary keys, joins and set-oriented queries remain available. An object-oriented design instead represents the customer and related entities as persistent application objects and can traverse references directly. Compare the two using the need for relational reporting, integration with existing tables, and representation of complex linked objects.

:::
