# 🍃 Complete MongoDB Learning Roadmap: Beginner to Advanced

> A structured 60-day curriculum that takes you from "What is a database?" to designing, building, optimizing, securing and managing **production-grade MongoDB systems** with Node.js, Express.js, TypeScript and Mongoose.

---

## Introduction

This guide is written from the viewpoint of a senior MongoDB engineer mentoring a complete beginner. Every topic follows the same teaching pattern:

1. **WHY**: the problem the concept solves.
2. **WHAT**: the definition in simple English.
3. **HOW**: syntax and line-by-line examples.
4. **PITFALLS**: common mistakes and fixes.
5. **PRACTICE**: exercises and interview questions.
6. **IN COMPANIES**: how real teams use it.

**Convention used throughout:**

| Label                                     | Meaning                                   |
| ----------------------------------------- | ----------------------------------------- |
| 🐚 `javascript` block marked `// mongosh` | MongoDB Shell command (runs in `mongosh`) |
| 🟩 `typescript` block marked `// Node.js` | Application code (runs in Node.js)        |
| 💻 `bash` block                           | Terminal command                          |

---

## Learning Objectives

- [ ] Understand database fundamentals from scratch
- [ ] Master MongoDB architecture and internals
- [ ] Use `mongosh` and MongoDB Compass confidently
- [ ] Write CRUD queries and use all major operators
- [ ] Design schemas and model data for scale
- [ ] Master aggregation pipelines
- [ ] Use indexes and read query plans to optimize performance
- [ ] Work with MongoDB Atlas (cloud)
- [ ] Integrate MongoDB with Node.js, Express.js and TypeScript
- [ ] Use Mongoose from beginner to advanced
- [ ] Understand security, backup, replication and sharding
- [ ] Build production-ready applications
- [ ] Prepare for MongoDB and backend interviews

---

## Table of Contents

1. [How to Use This Guide](#how-to-use-this-guide)
2. [Roadmap Overview](#roadmap-overview)
3. [Phase 1: Database Fundamentals](#phase-1-database-fundamentals)
4. [Phase 2: Installation and Setup](#phase-2-installation-and-setup)
5. [Phase 3: CRUD Operations](#phase-3-crud-operations)
6. [Phase 4: Query Operators](#phase-4-query-operators)
7. [Phase 5: Schema Design and Data Modeling](#phase-5-schema-design-and-data-modeling)
8. [Phase 6: Aggregation Framework](#phase-6-aggregation-framework)
9. [Phase 7: Indexing and Performance](#phase-7-indexing-and-performance)
10. [Phase 8: Advanced Concepts](#phase-8-advanced-concepts)
11. [Phase 9: Security and Administration](#phase-9-security-and-administration)
12. [Phase 10: MongoDB Atlas and Cloud](#phase-10-mongodb-atlas-and-cloud)
13. [Phase 11: Node.js, Express.js, TypeScript](#phase-11-mongodb-with-nodejs-expressjs-and-typescript)
14. [Phase 12: Real-World Projects](#phase-12-real-world-projects)
15. [Phase 13: Interview Preparation](#phase-13-interview-preparation)
16. [60-Day Learning Plan](#60-day-learning-plan)
17. [Practice Resources](#practice-resources)
18. [Cheat Sheet](#mongodb-commands-cheat-sheet)
19. [Progress Tracker](#progress-tracker)

---

## How to Use This Guide

- Study **one topic at a time**, in order. Do not skip fundamentals.
- Type every example yourself. Do not copy-paste.
- Finish the **Exercises** before reading the next section.
- Keep a `notes/` folder with your own queries.
- Tick the checkboxes in [Progress Tracker](#progress-tracker).
- Spend about 2-3 hours daily: ~1h reading, ~1.5h hands-on, ~15 min revision.

**Prerequisites:** basic JavaScript (variables, functions, objects, arrays, async/await). TypeScript basics are taught as needed.

---

## Roadmap Overview

| Level           | Days  | Phases      | Outcome                                                               |
| --------------- | ----- | ----------- | --------------------------------------------------------------------- |
| 🟢 Beginner     | 1-20  | 1-5         | Comfortable with CRUD, operators, basic schema design                 |
| 🟡 Intermediate | 21-40 | 6-7, 11     | Aggregations, indexing, Node.js + Mongoose apps                       |
| 🔴 Advanced     | 41-60 | 8-10, 12-13 | Replication, sharding, security, Atlas, capstone projects, interviews |

```
Fundamentals → Setup → CRUD → Operators → Schema Design
      → Aggregation → Indexing → Node.js/Mongoose
            → Advanced Concepts → Security/Admin → Atlas
                  → Projects → Interview Prep
```

---

# Phase 1: Database Fundamentals

## 1.1 What is a database?

**Why:** Applications must remember things (users, orders, messages) after they close. Memory (RAM) is wiped; files are hard to search and share. A **database** is an organized, durable store of data that can be queried quickly and safely by many users at once.

## 1.2 What is a DBMS?

A **Database Management System** is the software that stores, retrieves, secures and manages a database. MongoDB, PostgreSQL, MySQL and Redis are DBMSs.

A DBMS handles: storage, querying, concurrency (many users), security, backup and recovery.

## 1.3 SQL vs NoSQL

| Aspect         | SQL (Relational)                 | NoSQL                                        |
| -------------- | -------------------------------- | -------------------------------------------- |
| Data model     | Tables with rows and columns     | Documents, key-value, graph, column families |
| Schema         | Fixed, defined up front          | Flexible / dynamic                           |
| Relationships  | Foreign keys + JOINs             | Embedding or references                      |
| Scaling        | Mostly vertical (bigger machine) | Horizontal (more machines)                   |
| Query language | SQL                              | Database specific (MongoDB uses MQL)         |
| Examples       | PostgreSQL, MySQL                | MongoDB, Redis, Cassandra, Neo4j             |

## 1.4 Relational vs Non-relational

| Relational                          | Non-relational (MongoDB)                          |
| ----------------------------------- | ------------------------------------------------- |
| Data split across normalized tables | Data grouped in one document when used together   |
| Joins at query time                 | Pre-joined by embedding, or `$lookup` when needed |
| Schema migrations required          | Schema evolves with application                   |

## 1.5 What is MongoDB?

MongoDB is an open-source, **document-oriented NoSQL database**. It stores data as flexible JSON-like documents (stored as BSON).

## 1.6 Why use MongoDB?

- Data maps naturally to objects in code (JSON in, JSON out).
- Flexible schema allows fast iteration.
- Built-in horizontal scaling (sharding) and high availability (replica sets).
- Rich query language, aggregation framework and indexing.

## 1.7 Core terminology

| SQL term    | MongoDB term          |
| ----------- | --------------------- |
| Database    | Database              |
| Table       | **Collection**        |
| Row         | **Document**          |
| Column      | **Field**             |
| Primary key | `_id` (auto-created)  |
| JOIN        | `$lookup` / embedding |

```javascript
// mongosh: one document in a "users" collection
{
  _id: ObjectId("665f1c2e8a1b2c3d4e5f6a7b"),
  name: "Asha Patel",
  email: "asha@example.com",
  age: 28,
  address: { city: "Surat", state: "Gujarat" },
  skills: ["Node.js", "MongoDB"]
}
```

## 1.8 MongoDB architecture (simplified)

```
Client App / mongosh / Compass
        │  (MongoDB Wire Protocol, driver)
        ▼
     mongod  ── Query Engine ── Storage Engine (WiredTiger)
        │                              │
   Replica Set (primary + secondaries) │
        │                              ▼
   Sharded Cluster: mongos router → config servers → shards      Disk (data files, journal)
```

- **`mongod`**: the database server process.
- **WiredTiger**: default storage engine (compression, document-level concurrency, journaling).
- **Replica set**: copies of data for high availability.
- **Sharded cluster**: data split across servers for scale.

## 1.9 BSON vs JSON

|        | JSON                                         | BSON                                                                     |
| ------ | -------------------------------------------- | ------------------------------------------------------------------------ |
| Format | Text                                         | Binary                                                                   |
| Types  | string, number, boolean, null, array, object | Adds `Date`, `ObjectId`, `Int32`, `Int64`, `Decimal128`, `BinData`, etc. |
| Speed  | Slower to parse                              | Faster to traverse                                                       |
| Use    | APIs, config                                 | Storage + wire format in MongoDB                                         |

## 1.10 Use cases, advantages, limitations

| ✅ Great for                           | ⚠️ Think twice for                                                                   |
| -------------------------------------- | ------------------------------------------------------------------------------------ |
| Content management, catalogs           | Heavy multi-table joins and complex reporting                                        |
| Real-time analytics, IoT / time-series | Strict relational constraints across many entities                                   |
| Mobile and web backends                | Financial ledgers needing complex cross-entity transactions (possible, but costlier) |
| User profiles, personalization         | Data that is naturally tabular and stable                                            |

**Advantages:** flexible schema, horizontal scale, developer friendly, rich aggregation.
**Limitations:** 16 MB document limit, joins are less natural, no enforced foreign keys, schema discipline must come from you.

## 🧪 Phase 1 Exercises

1. Draw a "student" as a table row and as a MongoDB document.
2. List 3 apps you use and decide: SQL or MongoDB? Justify.
3. Write 5 differences between BSON and JSON from memory.

## 🎤 Phase 1 Interview Questions

| Question              | Short answer                                                      |
| --------------------- | ----------------------------------------------------------------- |
| What is MongoDB?      | A document-oriented NoSQL database storing BSON documents.        |
| What is a collection? | A group of documents, similar to a table, without a fixed schema. |
| Why BSON?             | Binary, faster, supports extra types like `Date` and `ObjectId`.  |
| Max document size?    | 16 MB.                                                            |
| What is `_id`?        | Mandatory unique primary key; defaults to an `ObjectId`.          |

---

# Phase 2: Installation and Setup

**Why:** You need a running database and tools to talk to it before anything else.

## 2.1 The three tools

| Tool                                | Purpose                                               |
| ----------------------------------- | ----------------------------------------------------- |
| MongoDB Community Server (`mongod`) | The database itself                                   |
| `mongosh`                           | Command-line shell (JavaScript-based)                 |
| MongoDB Compass                     | GUI to browse data, build queries, view explain plans |

## 2.2 Windows setup

1. Download **MongoDB Community Server** (MSI) from the official download page.
2. Choose **Complete**, tick **Install MongoDB as a Service**, and tick **Install MongoDB Compass**.
3. Download and install **mongosh** (MSI/ZIP).
4. Add to `PATH`: `C:\Program Files\MongoDB\Server\<version>\bin` and the mongosh folder (System Properties → Environment Variables → Path).
5. Verify:

```bash
mongod --version
mongosh --version
```

Start/stop the service (Admin PowerShell):

```bash
net start MongoDB
net stop MongoDB
```

## 2.3 Ubuntu / Linux setup

Follow the official install guide for your exact Ubuntu version (repository details change per release), then:

```bash
sudo systemctl start mongod
sudo systemctl enable mongod      # start at boot
sudo systemctl status mongod
sudo systemctl stop mongod
sudo systemctl restart mongod
```

Default paths: data `/var/lib/mongodb`, logs `/var/log/mongodb/mongod.log`, config `/etc/mongod.conf`.

## 2.4 Connect with mongosh

```bash
mongosh                                   # connects to mongodb://127.0.0.1:27017
mongosh "mongodb://localhost:27017/shop"  # connect directly to a database
```

```javascript
// mongosh
show dbs            // list databases
use shop            // switch (creates lazily on first insert)
db                  // current database
show collections
db.help()
exit
```

## 2.5 Environment variables

Keep secrets out of code. Create `.env`:

```bash
MONGODB_URI=mongodb://127.0.0.1:27017/shop
PORT=5000
```

Never commit `.env`; add it to `.gitignore`.

## 2.6 MongoDB Atlas (cloud)

1. Create an account at the Atlas website.
2. **Create a cluster** → choose the free **M0** tier, a cloud provider and the region nearest to you.
3. **Database Access** → _Add New Database User_ (username + strong password, role `readWriteAnyDatabase` for learning, narrower in production).
4. **Network Access** → _Add IP Address_ (your current IP; avoid `0.0.0.0/0` in production).
5. **Connect** → _Drivers_ → copy the SRV string:

```bash
mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/shop?retryWrites=true&w=majority
```

```typescript
// Node.js: connect to Atlas
import { MongoClient } from "mongodb";
const client = new MongoClient(process.env.MONGODB_URI!);
await client.connect();
console.log("Connected to Atlas");
```

**Common mistakes**

| Problem                       | Fix                                                        |
| ----------------------------- | ---------------------------------------------------------- |
| `ECONNREFUSED 27017`          | `mongod` not running; start the service                    |
| Atlas `Authentication failed` | Wrong user/password, or special characters not URL-encoded |
| Atlas timeout                 | Your IP is not in Network Access                           |
| `mongosh` not found           | Add it to `PATH`                                           |

## 🧪 Phase 2 Exercises

1. Install server, `mongosh`, Compass; connect with both.
2. Create database `learn`, insert one document, find it in Compass.
3. Create an Atlas M0 cluster and connect from `mongosh` using the SRV string.

## 🎤 Phase 2 Interview Questions

- What is the default MongoDB port? (27017)
- Difference between `mongod` and `mongosh`? (server vs client shell)
- What is `mongodb+srv://`? (DNS seed-list connection string for Atlas/replica sets)
- Why restrict Atlas IP access? (reduce attack surface)

---

# Phase 3: CRUD Operations

**Why:** CRUD (Create, Read, Update, Delete) is 80% of everyday database work. Sample data used below:

```javascript
// mongosh
use shop
db.products.insertMany([
  { name: "Laptop",  price: 55000, category: "electronics", stock: 12, tags: ["work","portable"] },
  { name: "Phone",   price: 25000, category: "electronics", stock: 40, tags: ["mobile"] },
  { name: "Desk",    price: 8000,  category: "furniture",   stock: 5,  tags: ["office"] },
  { name: "Chair",   price: 4500,  category: "furniture",   stock: 0,  tags: ["office","ergonomic"] }
])
```

## 3.1 Create databases and collections

```javascript
// mongosh
use shop                          // databases are created when first data is stored
db.createCollection("customers")  // explicit creation (optional)
db.createCollection("logs", { capped: true, size: 1048576 })
db.getCollectionNames()
```

## 3.2 Insert

```javascript
// mongosh
db.customers.insertOne({ name: "Asha", email: "asha@example.com", age: 28 });
db.customers.insertMany(
  [
    { name: "Ravi", email: "ravi@example.com", age: 34 },
    { name: "Meera", email: "meera@example.com", age: 22 },
  ],
  { ordered: false },
); // continue inserting even if one fails
```

_Line by line:_ `insertOne` takes one document and returns `insertedId`. `insertMany` takes an array; `ordered:false` keeps going after an error.

## 3.3 Find and query filters

```javascript
// mongosh
db.products.find(); // all
db.products.find({ category: "furniture" }); // equality filter
db.products.findOne({ name: "Phone" }); // first match
db.products.find({ category: "electronics", price: { $lt: 30000 } }); // AND by default
db.products.find().pretty();
```

## 3.4 Projection (choose fields)

```javascript
// mongosh
db.products.find({}, { name: 1, price: 1, _id: 0 }); // include only name, price
db.products.find({}, { tags: 0 }); // exclude tags
```

⚠️ Do not mix include (1) and exclude (0) except for `_id`.

## 3.5 Sort, limit, skip, count, distinct

```javascript
// mongosh
db.products.find().sort({ price: -1 }); // -1 desc, 1 asc
db.products.find().sort({ price: -1 }).limit(2); // top 2 expensive
db.products.find().skip(2).limit(2); // page 2 with page size 2
db.products.countDocuments({ category: "furniture" });
db.products.estimatedDocumentCount(); // fast, whole collection
db.products.distinct("category");
```

Order of execution is always: **filter → sort → skip → limit**, regardless of how you chain.

## 3.6 Update

```javascript
// mongosh
db.products.updateOne({ name: "Phone" }, { $set: { price: 23999 } });
db.products.updateMany({ category: "furniture" }, { $inc: { stock: 10 } });
db.products.replaceOne(
  { name: "Desk" },
  { name: "Desk", price: 9000, category: "furniture", stock: 8 },
);
```

| Method                 | Behaviour                                          |
| ---------------------- | -------------------------------------------------- |
| `updateOne/updateMany` | Modify specific fields using operators (`$set`...) |
| `replaceOne`           | Replaces the **whole** document (except `_id`)     |

⚠️ **Mistake:** `updateOne(filter, { price: 1 })` throws; update documents need operators like `$set`.

## 3.7 Upsert

```javascript
// mongosh: update if exists, insert if not
db.products.updateOne(
  { name: "Monitor" },
  {
    $set: { price: 12000, category: "electronics" },
    $setOnInsert: { createdAt: new Date() },
  },
  { upsert: true },
);
```

## 3.8 Delete

```javascript
// mongosh
db.products.deleteOne({ name: "Chair" });
db.products.deleteMany({ stock: 0 });
db.logs.drop(); // drop a collection
db.dropDatabase(); // drop current database (careful!)
```

⚠️ `deleteMany({})` deletes **everything**. Always run the filter with `find()` first.

## 3.9 Bulk write

```javascript
// mongosh
db.products.bulkWrite(
  [
    {
      insertOne: {
        document: {
          name: "Mouse",
          price: 700,
          category: "electronics",
          stock: 100,
        },
      },
    },
    {
      updateOne: {
        filter: { name: "Laptop" },
        update: { $inc: { stock: -1 } },
      },
    },
    { deleteOne: { filter: { name: "Desk" } } },
  ],
  { ordered: true },
);
```

Bulk operations cut network round trips, which matters a lot in imports and sync jobs.

## 🧪 Phase 3 Exercises

1. Create a `students` collection with 10 documents (name, age, course, marks array).
2. Find students older than 20 in course "CS", showing only name and course.
3. Increase marks of all "CS" students by 5.
4. Upsert a student by email.
5. Paginate students: page 3, 4 per page, sorted by name.
6. Delete students with age < 18 (preview with `find` first).

## 🎤 Phase 3 Interview Questions

| Question                                      | Answer                                                             |
| --------------------------------------------- | ------------------------------------------------------------------ |
| `find` vs `findOne`?                          | `find` returns a cursor; `findOne` returns one document or `null`. |
| `updateOne` vs `replaceOne`?                  | Partial update with operators vs full replacement.                 |
| What does `upsert` do?                        | Inserts when no document matches.                                  |
| `countDocuments` vs `estimatedDocumentCount`? | Accurate filtered count vs fast metadata count.                    |
| Why `ordered:false` in bulk?                  | Continues after errors, can be faster.                             |

---

# Phase 4: Query Operators

**Why:** Real questions are rarely "equals". Operators let you express ranges, conditions, array logic and in-place modifications.

## 4.1 Comparison

| Operator       | Meaning            | Example                                         |
| -------------- | ------------------ | ----------------------------------------------- |
| `$eq`          | equals             | `{ price: { $eq: 8000 } }`                      |
| `$ne`          | not equal          | `{ category: { $ne: "furniture" } }`            |
| `$gt` / `$gte` | greater (or equal) | `{ price: { $gte: 10000 } }`                    |
| `$lt` / `$lte` | less (or equal)    | `{ stock: { $lte: 5 } }`                        |
| `$in`          | in list            | `{ category: { $in: ["electronics","toys"] } }` |
| `$nin`         | not in list        | `{ category: { $nin: ["toys"] } }`              |

```javascript
// mongosh: products between 5,000 and 30,000
db.products.find({ price: { $gte: 5000, $lte: 30000 } });
```

## 4.2 Logical

```javascript
// mongosh
db.products.find({ $and: [{ price: { $gt: 5000 } }, { stock: { $gt: 0 } }] });
db.products.find({
  $or: [{ category: "furniture" }, { price: { $lt: 10000 } }],
});
db.products.find({ price: { $not: { $gt: 10000 } } }); // negates an operator
db.products.find({ $nor: [{ stock: 0 }, { category: "toys" }] }); // none must match
```

## 4.3 Element

```javascript
// mongosh
db.customers.find({ phone: { $exists: true } }); // field present
db.customers.find({ age: { $type: "int" } }); // BSON type check
db.customers.find({ age: { $type: "number" } }); // alias for numeric types
```

## 4.4 Evaluation

```javascript
// mongosh
db.customers.find({ name: { $regex: /^a/i } }); // names starting with a/A
db.products.find({ $expr: { $gt: ["$stock", "$minStock"] } }); // compare two fields

db.createCollection("employees", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "salary"],
      properties: {
        name: { bsonType: "string" },
        salary: { bsonType: "number", minimum: 0 },
      },
    },
  },
});
```

⚠️ Unanchored/case-insensitive regex cannot use indexes efficiently. Prefer anchored `^prefix` or a text index.

## 4.5 Array query operators

```javascript
// mongosh
db.products.find({ tags: "office" }); // array contains value
db.products.find({ tags: { $all: ["office", "ergonomic"] } }); // contains all
db.products.find({ tags: { $size: 2 } }); // exact length

db.orders.find({ items: { $elemMatch: { sku: "A1", qty: { $gte: 2 } } } });
// $elemMatch: ONE array element must satisfy ALL conditions
```

## 4.6 Update operators

| Operator        | Purpose                  | Example                                 |
| --------------- | ------------------------ | --------------------------------------- |
| `$set`          | set/add field            | `{ $set: { status: "paid" } }`          |
| `$unset`        | remove field             | `{ $unset: { temp: "" } }`              |
| `$inc`          | add number               | `{ $inc: { stock: -1 } }`               |
| `$mul`          | multiply                 | `{ $mul: { price: 1.1 } }`              |
| `$rename`       | rename field             | `{ $rename: { qty: "quantity" } }`      |
| `$min` / `$max` | set only if lower/higher | `{ $max: { highScore: 90 } }`           |
| `$currentDate`  | set current date         | `{ $currentDate: { updatedAt: true } }` |

## 4.7 Array update operators

```javascript
// mongosh
db.products.updateOne({ name: "Laptop" }, { $push: { tags: "gaming" } });
db.products.updateOne({ name: "Laptop" }, { $addToSet: { tags: "work" } }); // no duplicates
db.products.updateOne(
  { name: "Laptop" },
  { $push: { tags: { $each: ["a", "b"] } } },
);
db.products.updateOne({ name: "Laptop" }, { $pull: { tags: "a" } }); // remove matches
db.products.updateOne({ name: "Laptop" }, { $pop: { tags: 1 } }); // 1 = last, -1 = first
```

## 🧪 Phase 4 Exercises

1. Find products priced 1,000-20,000 that are in stock and tagged "office".
2. Find orders where one item has `qty >= 3` and `price > 500` (use `$elemMatch`).
3. Add a tag only if absent; remove another tag.
4. Increase all electronics prices by 10% using `$mul`.
5. Find customers whose email ends with `@gmail.com`.

## 🎤 Phase 4 Interview Questions

| Question                | Answer                                                                  |
| ----------------------- | ----------------------------------------------------------------------- |
| `$in` vs `$or`?         | `$in` is shorthand for OR on one field; clearer and optimizer-friendly. |
| `$push` vs `$addToSet`? | `$addToSet` avoids duplicates.                                          |
| Why `$elemMatch`?       | Ensures multiple conditions apply to the same array element.            |
| What is `$expr` for?    | Use aggregation expressions in queries, e.g. field-to-field comparison. |

---

# Phase 5: Schema Design and Data Modeling

**Why:** In MongoDB, _how you shape documents decides performance and cost._ The golden rule: **design for how your application reads and writes data, not for how data "looks" on paper.**

## 5.1 Document structure and BSON types

| Type                   | Example                         | Notes                                  |
| ---------------------- | ------------------------------- | -------------------------------------- |
| String                 | `"Asha"`                        | UTF-8                                  |
| Int32 / Int64 / Double | `NumberInt(5)`, `NumberLong(9)` | Default shell number is double         |
| **Decimal128**         | `NumberDecimal("19.99")`        | Use for money                          |
| Boolean                | `true`                          |                                        |
| **Date**               | `new Date()`                    | Stored in UTC                          |
| **ObjectId**           | `ObjectId()`                    | 12 bytes: timestamp + random + counter |
| Array / Object         | `[1,2]` / `{a:1}`               |                                        |
| Null, Binary, Regex    |                                 |                                        |

**ObjectId:** auto-generated, roughly time-ordered, globally unique without coordination. `ObjectId("...").getTimestamp()` returns creation time.

**Timestamps:** store `createdAt` and `updatedAt` as `Date` (Mongoose does this with `{ timestamps: true }`).

## 5.2 Embedded vs referenced

```javascript
// mongosh: EMBEDDED, one read gets everything
{ _id: 1, name: "Asha", addresses: [ { city: "Surat" }, { city: "Pune" } ] }

// mongosh: REFERENCED, store the other document's _id
{ _id: 100, userId: 1, total: 5000 }
```

| Choose **Embedding** when             | Choose **Referencing** when   |
| ------------------------------------- | ----------------------------- |
| Data is read together                 | Data is read independently    |
| "Contains" relationship               | Child grows without bound     |
| Child belongs to one parent           | Many-to-many or shared data   |
| Atomic single-document updates needed | Document would approach 16 MB |

## 5.3 Relationship patterns

| Relationship          | Example              | Recommended                                            |
| --------------------- | -------------------- | ------------------------------------------------------ |
| **One-to-one**        | User ↔ Profile       | Embed (or reference if profile is large/rare)          |
| **One-to-few**        | User ↔ Addresses     | Embed array                                            |
| **One-to-many**       | Customer ↔ Orders    | Reference (`order.customerId`)                         |
| **One-to-squillions** | Server ↔ Log entries | Reference from child, or time-series collection        |
| **Many-to-many**      | Students ↔ Courses   | Array of IDs on one/both sides, or junction collection |

```javascript
// mongosh: many-to-many with ID arrays
db.courses.insertOne({ _id: "c1", title: "MongoDB", studentIds: ["s1", "s2"] });
db.students.insertOne({ _id: "s1", name: "Ravi", courseIds: ["c1"] });
```

## 5.4 Normalization vs denormalization

|                  | Normalized         | Denormalized                        |
| ---------------- | ------------------ | ----------------------------------- |
| Duplicates data  | No                 | Yes (intentionally)                 |
| Read speed       | More queries/joins | Fewer queries                       |
| Write complexity | Simple             | Must update copies                  |
| Use when         | Data changes often | Data is read much more than written |

**Real example:** in an order, copy `productName` and `priceAtPurchase` into the order item. Prices change later but invoices must not.

```javascript
// mongosh: order with snapshot of product data
{
  _id: ObjectId(),
  customerId: ObjectId("..."),
  items: [ { productId: ObjectId("..."), name: "Laptop", price: NumberDecimal("55000"), qty: 1 } ],
  total: NumberDecimal("55000"),
  status: "paid",
  createdAt: new Date()
}
```

## 5.5 Schema validation

```javascript
// mongosh
db.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["email", "createdAt"],
      properties: {
        email: { bsonType: "string", pattern: "^.+@.+$" },
        role: { enum: ["user", "admin"] },
        createdAt: { bsonType: "date" },
      },
    },
  },
  validationLevel: "strict",
  validationAction: "error",
});
```

## 5.6 Example designs

| Domain        | Collections                | Key decisions                                                       |
| ------------- | -------------------------- | ------------------------------------------------------------------- |
| **Users**     | `users`                    | Embed `addresses`; unique index on `email`                          |
| **Products**  | `products`, `categories`   | Embed `attributes` object; reference `categoryId`                   |
| **Orders**    | `orders`                   | Embed `items` snapshot; reference `customerId`                      |
| **Payments**  | `payments`                 | Separate collection; reference `orderId`; store `gatewayRef` unique |
| **Employees** | `employees`, `departments` | Reference `departmentId`; optional `managerId`                      |

## 5.7 Designing scalable schemas

- Avoid **unbounded arrays** (comments, logs); use a separate collection.
- Use the **Bucket pattern** for time/IoT data (group readings per hour).
- Use the **Subset pattern** (embed only latest 5 reviews; keep the rest elsewhere).
- Use the **Computed pattern** (store pre-calculated `totalReviews`, `avgRating`).
- Use the **Extended Reference pattern** (copy `customerName` into order for listing screens).
- Keep hot data small; working set should fit in RAM.

## 5.8 Common schema mistakes

| Mistake                        | Problem                   | Fix                                 |
| ------------------------------ | ------------------------- | ----------------------------------- |
| Designing like SQL tables      | Too many `$lookup`s       | Embed what is read together         |
| Unbounded arrays               | 16 MB limit, slow updates | Reference from child side           |
| Storing money as double        | Rounding errors           | `Decimal128` or integer paise/cents |
| Dates as strings               | No range queries/sorting  | Use `Date`                          |
| Huge documents                 | Slow reads                | Split cold data                     |
| No indexes for access patterns | Collection scans          | Index query filters                 |

## 🧪 Phase 5 Exercises

1. Model a blog (users, posts, comments, tags); justify embed vs reference.
2. Model an e-commerce order including price snapshots.
3. Add `$jsonSchema` validation to a `products` collection and try to violate it.
4. Convert a 3-table SQL school schema into 2 MongoDB collections.

## 🎤 Phase 5 Interview Questions

| Question                          | Answer                                               |
| --------------------------------- | ---------------------------------------------------- |
| Embed or reference?               | Depends on read pattern, growth and atomicity needs. |
| Why denormalize?                  | Faster reads at cost of write complexity.            |
| How do you model many-to-many?    | ID arrays or a junction collection.                  |
| What is the 16 MB limit's impact? | Avoid unbounded embedded arrays.                     |
| What is the Bucket pattern?       | Group many small measurements into one document.     |

---

# Phase 6: Aggregation Framework

**Why:** `find()` retrieves documents. **Aggregation transforms data**: group, calculate, join, reshape, report. It is MongoDB's equivalent of `GROUP BY`, `JOIN`, `HAVING` and more.

## 6.1 Pipeline architecture

```
collection → [ $match ] → [ $group ] → [ $sort ] → [ $project ] → result
                 each stage receives output of the previous stage
```

```javascript
// mongosh
db.orders.aggregate([ { $match: {...} }, { $group: {...} }, { $sort: {...} } ])
```

**Rule:** put `$match` and `$limit` as early as possible to reduce data, and so indexes can be used.

## 6.2 Sample data

```javascript
// mongosh
db.orders.insertMany([
  {
    customerId: 1,
    status: "paid",
    total: 5000,
    createdAt: ISODate("2026-01-10"),
    items: [
      { sku: "A", qty: 2, price: 1000 },
      { sku: "B", qty: 1, price: 3000 },
    ],
  },
  {
    customerId: 2,
    status: "paid",
    total: 1500,
    createdAt: ISODate("2026-01-22"),
    items: [{ sku: "A", qty: 1, price: 1500 }],
  },
  {
    customerId: 1,
    status: "cancelled",
    total: 700,
    createdAt: ISODate("2026-02-03"),
    items: [{ sku: "C", qty: 1, price: 700 }],
  },
  {
    customerId: 3,
    status: "paid",
    total: 9000,
    createdAt: ISODate("2026-02-14"),
    items: [{ sku: "B", qty: 3, price: 3000 }],
  },
]);
db.customers.insertMany([
  { _id: 1, name: "Asha" },
  { _id: 2, name: "Ravi" },
  { _id: 3, name: "Meera" },
]);
```

## 6.3 Core stages

| Stage                           | Purpose                                                                 | Example                                              |
| ------------------------------- | ----------------------------------------------------------------------- | ---------------------------------------------------- |
| `$match`                        | Filter                                                                  | `{ $match: { status: "paid" } }`                     |
| `$project`                      | Include/exclude/compute fields                                          | `{ $project: { total: 1, _id: 0 } }`                 |
| `$group`                        | Group + accumulate (`$sum $avg $min $max $push $addToSet $first $last`) | below                                                |
| `$sort`                         | Order                                                                   | `{ $sort: { total: -1 } }`                           |
| `$limit` / `$skip`              | Paging                                                                  | `{ $limit: 5 }`                                      |
| `$count`                        | Count docs to a named field                                             | `{ $count: "paidOrders" }`                           |
| `$unwind`                       | One output doc per array element                                        | `{ $unwind: "$items" }`                              |
| `$lookup`                       | Left outer join                                                         | below                                                |
| `$addFields` / `$set`           | Add/overwrite fields                                                    | `{ $set: { tax: { $multiply: ["$total", 0.18] } } }` |
| `$unset`                        | Remove fields                                                           | `{ $unset: ["internal"] }`                           |
| `$replaceRoot` / `$replaceWith` | Promote a sub-document to root                                          | `{ $replaceWith: "$address" }`                       |
| `$bucket`                       | Group into ranges                                                       | below                                                |
| `$facet`                        | Multiple pipelines at once                                              | below                                                |
| `$sortByCount`                  | Group by value + count + sort desc                                      | `{ $sortByCount: "$status" }`                        |

```javascript
// mongosh: total spent per customer (paid orders only)
db.orders.aggregate([
  { $match: { status: "paid" } }, // 1 keep paid orders
  {
    $group: {
      _id: "$customerId",
      spent: { $sum: "$total" },
      orders: { $sum: 1 },
    },
  }, // 2 group by customer
  { $sort: { spent: -1 } }, // 3 biggest first
]);
```

## 6.4 Joins with `$lookup`

```javascript
// mongosh
db.orders.aggregate([
  {
    $lookup: {
      from: "customers",
      localField: "customerId",
      foreignField: "_id",
      as: "customer",
    },
  },
  { $unwind: "$customer" },
  { $project: { total: 1, status: 1, customerName: "$customer.name" } },
]);
```

Line by line: `from` is the other collection; `localField` is the field in `orders`; `foreignField` is in `customers`; `as` is the output array. `$unwind` turns the 1-element array into an object.

## 6.5 Expression operators

```javascript
// mongosh
{ $project: {
    total: 1,
    size: { $cond: [ { $gte: ["$total", 5000] }, "large", "small" ] },   // if/else
    coupon: { $ifNull: ["$coupon", "NONE"] },                           // default for null/missing
    itemNames: { $map: { input: "$items", as: "i", in: "$$i.sku" } },    // transform array
    bigItems: { $filter: { input: "$items", as: "i", cond: { $gte: ["$$i.price", 2000] } } }, // subset
    units: { $reduce: { input: "$items", initialValue: 0, in: { $add: ["$$value", "$$this.qty"] } } } // fold
}}
```

## 6.6 Reports

**Monthly revenue**

```javascript
// mongosh
db.orders.aggregate([
  { $match: { status: "paid" } },
  {
    $group: {
      _id: { year: { $year: "$createdAt" }, month: { $month: "$createdAt" } },
      revenue: { $sum: "$total" },
      orders: { $sum: 1 },
      avgOrder: { $avg: "$total" },
    },
  },
  { $sort: { "_id.year": 1, "_id.month": 1 } },
]);
```

**Product analytics: top-selling SKUs**

```javascript
// mongosh
db.orders.aggregate([
  { $match: { status: "paid" } },
  { $unwind: "$items" },
  {
    $group: {
      _id: "$items.sku",
      unitsSold: { $sum: "$items.qty" },
      revenue: { $sum: { $multiply: ["$items.qty", "$items.price"] } },
    },
  },
  { $sort: { revenue: -1 } },
  { $limit: 5 },
]);
```

**User activity report**

```javascript
// mongosh
db.events.aggregate([
  { $match: { ts: { $gte: ISODate("2026-01-01") } } },
  {
    $group: {
      _id: {
        user: "$userId",
        day: { $dateToString: { format: "%Y-%m-%d", date: "$ts" } },
      },
      actions: { $sum: 1 },
    },
  },
  {
    $group: {
      _id: "$_id.user",
      activeDays: { $sum: 1 },
      totalActions: { $sum: "$actions" },
    },
  },
  { $sort: { totalActions: -1 } },
]);
```

**Buckets and facets**

```javascript
// mongosh
db.orders.aggregate([
  {
    $bucket: {
      groupBy: "$total",
      boundaries: [0, 1000, 5000, 10000],
      default: "10000+",
      output: { count: { $sum: 1 } },
    },
  },
]);

db.orders.aggregate([
  {
    $facet: {
      byStatus: [{ $sortByCount: "$status" }],
      topOrders: [{ $sort: { total: -1 } }, { $limit: 3 }],
      totals: [{ $group: { _id: null, sum: { $sum: "$total" } } }],
    },
  },
]);
```

**Pagination with aggregation**

```javascript
// mongosh: data + total count in one query
const page = 2,
  size = 10;
db.orders.aggregate([
  { $match: { status: "paid" } },
  { $sort: { createdAt: -1, _id: -1 } },
  {
    $facet: {
      data: [{ $skip: (page - 1) * size }, { $limit: size }],
      meta: [{ $count: "total" }],
    },
  },
]);
```

## 6.7 Common mistakes

| Mistake                                   | Fix                                           |
| ----------------------------------------- | --------------------------------------------- |
| `$match` late in pipeline                 | Move early so indexes work                    |
| `$unwind` on huge arrays before filtering | Filter first or use `$filter`                 |
| `$lookup` on unindexed `foreignField`     | Index the foreign field                       |
| Forgetting `$` prefix on field paths      | `"$total"`, not `"total"`, inside expressions |
| Big `$group` exceeds 100 MB memory        | Use `{ allowDiskUse: true }`                  |

## 🧪 Phase 6 Exercises

1. Average order value per month, only paid orders.
2. Top 3 customers with their names (`$lookup`).
3. Count orders by status using `$sortByCount`.
4. Use `$filter` to keep only items priced above 1,000 per order.
5. Build one `$facet` returning stats + latest 5 orders.

## 🎤 Phase 6 Interview Questions

| Question                    | Answer                                                                      |
| --------------------------- | --------------------------------------------------------------------------- |
| `$project` vs `$addFields`? | `$project` reshapes (can drop fields); `$addFields` keeps all and adds.     |
| `$lookup` equals which SQL? | LEFT OUTER JOIN.                                                            |
| `$group` `_id: null`?       | Aggregates the whole input into one document.                               |
| How to optimize pipelines?  | `$match`/`$limit` early, indexes, project only needed fields.               |
| `$facet` use?               | Run several sub-pipelines on the same input (dashboards, filters + counts). |

---

# Phase 7: Indexing and Performance Optimization

**Why:** Without an index MongoDB reads **every document** (collection scan). Indexes are sorted lookup structures (B-trees) that make queries fast, like a book's index. The trade-off: extra disk/RAM and slower writes.

## 7.1 Index types

| Index         | Command                                        | Use                               |
| ------------- | ---------------------------------------------- | --------------------------------- |
| Default `_id` | automatic, unique                              | Primary key lookups               |
| Single field  | `createIndex({ email: 1 })`                    | Filter/sort on one field          |
| Compound      | `createIndex({ status: 1, createdAt: -1 })`    | Multi-field filters + sort        |
| Multikey      | index on array field                           | Queries on array elements         |
| Text          | `createIndex({ title: "text", body: "text" })` | Keyword search                    |
| Geospatial    | `createIndex({ loc: "2dsphere" })`             | Near/within queries               |
| Unique        | `{ unique: true }`                             | Prevent duplicates                |
| Sparse        | `{ sparse: true }`                             | Only docs having the field        |
| Partial       | `{ partialFilterExpression: {...} }`           | Index a subset (smaller, cheaper) |
| TTL           | `{ expireAfterSeconds: 3600 }`                 | Auto-delete expired docs          |

```javascript
// mongosh
db.users.createIndex({ email: 1 }, { unique: true });
db.orders.createIndex({ customerId: 1, createdAt: -1 });
db.orders.createIndex(
  { status: 1 },
  { partialFilterExpression: { status: "pending" } },
);
db.sessions.createIndex({ createdAt: 1 }, { expireAfterSeconds: 3600 }); // TTL: delete after 1h
db.places.createIndex({ location: "2dsphere" });
db.places.find({
  location: {
    $near: {
      $geometry: { type: "Point", coordinates: [72.83, 21.17] },
      $maxDistance: 5000,
    },
  },
});
db.articles.createIndex({ title: "text", body: "text" });
db.articles.find({ $text: { $search: "mongodb indexing" } });
db.orders.getIndexes();
db.orders.dropIndex("customerId_1_createdAt_-1");
```

## 7.2 Index order and the ESR rule

For compound indexes, order fields as **E**quality → **S**ort → **R**ange.

```javascript
// mongosh: query: status == "paid", sort by createdAt desc, total > 1000
db.orders.createIndex({ status: 1, createdAt: -1, total: 1 });
//                      Equality   Sort           Range
```

**Prefix rule:** index `{a,b,c}` supports queries on `a`, `a+b`, `a+b+c`, but not `b` alone.

## 7.3 Query plans with `explain()`

```javascript
// mongosh
db.orders
  .find({ status: "paid" })
  .sort({ createdAt: -1 })
  .explain("executionStats");
```

| Look at                            | Healthy              | Unhealthy                           |
| ---------------------------------- | -------------------- | ----------------------------------- |
| `winningPlan.stage`                | `IXSCAN` → `FETCH`   | `COLLSCAN`                          |
| `totalDocsExamined` vs `nReturned` | roughly equal        | examined ≫ returned                 |
| `totalKeysExamined`                | close to `nReturned` | far higher                          |
| `SORT` stage in memory             | absent               | present (add sort-supporting index) |
| `executionTimeMillis`              | low                  | high                                |

| COLLSCAN                | IXSCAN             |
| ----------------------- | ------------------ |
| Reads all documents     | Walks index keys   |
| O(n)                    | O(log n)           |
| OK for tiny collections | Required for scale |

**Covered query:** all queried and returned fields are in the index → no document fetch (`totalDocsExamined: 0`).

```javascript
// mongosh
db.users.createIndex({ email: 1, name: 1 });
db.users.find({ email: "a@x.com" }, { _id: 0, email: 1, name: 1 }); // covered
```

## 7.4 Slow query analysis

```javascript
// mongosh
db.setProfilingLevel(1, { slowms: 100 }); // log ops slower than 100ms
db.system.profile.find().sort({ ts: -1 }).limit(5);
db.orders.stats(); // size and index sizes
db.orders.aggregate([{ $indexStats: {} }]); // find unused indexes
```

## 7.5 Optimization checklist

- Index every frequent filter and sort.
- Use compound indexes following ESR.
- Use projection to return only needed fields.
- Paginate with range queries (`_id > lastId`) instead of huge `skip`.
- Remove unused/duplicate indexes (each slows writes).
- Keep indexes small enough to fit in RAM.
- Use `hint()` only for diagnosis.

## 7.6 Mistakes

| Mistake                                      | Fix                                                 |
| -------------------------------------------- | --------------------------------------------------- |
| Index on every field                         | Index by query patterns                             |
| Low-cardinality single index (e.g., boolean) | Combine in compound or partial index                |
| Wrong compound order                         | Apply ESR                                           |
| Large `skip()` pagination                    | Keyset pagination                                   |
| Case-insensitive regex                       | Text index, collation or normalized lowercase field |

## 🧪 Phase 7 Exercises

1. Insert 100k documents (script with loop), time a query before and after indexing.
2. Read `explain("executionStats")` for three queries and describe each.
3. Create a covered query.
4. Create a TTL index and watch documents expire.
5. Implement keyset pagination.

## 🎤 Phase 7 Interview Questions

| Question                       | Answer                                                                   |
| ------------------------------ | ------------------------------------------------------------------------ |
| What is the ESR rule?          | Equality, Sort, Range ordering for compound indexes.                     |
| Why can too many indexes hurt? | Slower writes, more storage/RAM.                                         |
| What is a covered query?       | Answered from the index alone.                                           |
| Sparse vs partial index?       | Partial is more flexible (any filter); sparse only skips missing fields. |
| How do you find a slow query?  | Profiler, `explain`, Atlas Performance Advisor.                          |

---

# Phase 8: Advanced MongoDB Concepts

## 8.1 Transactions and ACID

**Why:** Some operations must succeed or fail together (transfer money: debit + credit). Single-document writes are already atomic; **multi-document transactions** extend that across documents/collections (requires replica set or sharded cluster).

| ACID        | Meaning                                 |
| ----------- | --------------------------------------- |
| Atomicity   | All or nothing                          |
| Consistency | Data stays valid                        |
| Isolation   | Concurrent transactions don't interfere |
| Durability  | Committed data survives crashes         |

```javascript
// mongosh
const session = db.getMongo().startSession();
session.startTransaction({
  readConcern: { level: "snapshot" },
  writeConcern: { w: "majority" },
});
try {
  const accounts = session.getDatabase("bank").accounts;
  accounts.updateOne({ _id: "A" }, { $inc: { balance: -100 } });
  accounts.updateOne({ _id: "B" }, { $inc: { balance: 100 } });
  session.commitTransaction();
} catch (e) {
  session.abortTransaction();
  throw e;
} finally {
  session.endSession();
}
```

Best practice: prefer schema designs that need single-document atomicity; keep transactions short.

## 8.2 Read concern, write concern, read preference

| Setting             | Values                                                                      | Meaning                                 |
| ------------------- | --------------------------------------------------------------------------- | --------------------------------------- |
| **Write concern**   | `w:1`, `w:"majority"`, `j:true`                                             | How many nodes must acknowledge a write |
| **Read concern**    | `local`, `majority`, `snapshot`                                             | Consistency level of data read          |
| **Read preference** | `primary`, `primaryPreferred`, `secondary`, `secondaryPreferred`, `nearest` | Which node serves reads                 |

Use `w:"majority"` for important data. Reading from secondaries may return slightly stale data.

## 8.3 Replica sets and failover

A **replica set** is a group of `mongod` nodes holding the same data: one **primary** (accepts writes) and **secondaries** (replicate via the oplog). If the primary dies, remaining nodes **elect** a new primary automatically (typically within seconds). Use an odd number of voting members (3 or 5).

```javascript
// mongosh
rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "mongo1:27017" },
    { _id: 1, host: "mongo2:27017" },
    { _id: 2, host: "mongo3:27017" },
  ],
});
rs.status();
```

## 8.4 Sharding

**Why:** One server has limits on storage and throughput. **Sharding** splits a collection across servers (shards).

| Component      | Role                           |
| -------------- | ------------------------------ |
| `mongos`       | Query router                   |
| Config servers | Cluster metadata               |
| Shards         | Hold data (each a replica set) |

```javascript
// mongosh (against mongos)
sh.enableSharding("shop");
sh.shardCollection("shop.orders", { customerId: "hashed" });
```

**Choosing a shard key:** high cardinality, even distribution, matches common query filters, avoid monotonically increasing keys (e.g., raw timestamp) unless hashed. Data is divided into **chunks** and the balancer moves chunks to even out shards.

| Hashed key         | Ranged key              |
| ------------------ | ----------------------- |
| Even distribution  | Efficient range queries |
| Poor range queries | Risk of hot spots       |

## 8.5 Change streams

React to data changes in real time (needs replica set).

```javascript
// mongosh
const cs = db.orders.watch([{ $match: { operationType: "insert" } }]);
while (cs.hasNext()) printjson(cs.next());
```

Used for notifications, cache invalidation, search sync, event-driven microservices.

## 8.6 Special collections

| Type        | Purpose                           | Example                                                                                              |
| ----------- | --------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Capped      | Fixed size, FIFO, insertion order | `createCollection("log",{capped:true,size:1e6,max:1000})`                                            |
| Time-series | Optimized storage for time data   | `createCollection("metrics",{timeseries:{timeField:"ts",metaField:"sensor",granularity:"minutes"}})` |
| GridFS      | Files above 16 MB, chunked        | `mongofiles` or driver `GridFSBucket`                                                                |
| TTL         | Auto-expiring documents           | see Phase 7                                                                                          |

## 🧪 Phase 8 Exercises

1. Run a 3-node local replica set (Docker or `mongod --replSet`) and kill the primary.
2. Implement a bank transfer with a transaction; force an error and verify rollback.
3. Create a time-series collection and insert sensor readings.
4. Watch a collection with a change stream while inserting.

## 🎤 Phase 8 Interview Questions

| Question                               | Answer                                          |
| -------------------------------------- | ----------------------------------------------- |
| Are single-document operations atomic? | Yes, always.                                    |
| Why odd number of replica members?     | Majority elections need a tie-breaker.          |
| Sharding vs replication?               | Scale vs availability/redundancy.               |
| What makes a good shard key?           | High cardinality, even writes, query-aligned.   |
| What is `w: "majority"`?               | Write acknowledged by majority of voting nodes. |

---

# Phase 9: Security and Administration

## 9.1 Authentication, authorization, RBAC

- **Authentication:** _who are you?_ (SCRAM passwords, x.509, LDAP, Atlas IAM).
- **Authorization:** _what may you do?_ Via **roles** (RBAC): built-in `read`, `readWrite`, `dbAdmin`, `userAdmin`, `clusterAdmin`, `root`, or custom roles.

```javascript
// mongosh
use admin
db.createUser({ user: "admin", pwd: passwordPrompt(), roles: [{ role: "root", db: "admin" }] })

use shop
db.createUser({ user: "appUser", pwd: passwordPrompt(), roles: [{ role: "readWrite", db: "shop" }] })

db.createRole({ role: "orderReader", privileges: [{ resource: { db:"shop", collection:"orders" }, actions:["find"] }], roles: [] })
```

Enable auth in `/etc/mongod.conf`:

```yaml
security:
  authorization: enabled
net:
  bindIp: 127.0.0.1 # never expose publicly without firewall + auth + TLS
```

Connect: `mongosh "mongodb://appUser@localhost:27017/shop"`.

## 9.2 Network security and TLS

- Bind only to private interfaces; firewall port 27017.
- Use VPC peering / private endpoints in cloud.
- Enable TLS (`net.tls.mode: requireTLS`) so data in transit is encrypted.
- Encrypt data at rest (Atlas default; Enterprise encrypted storage engine).

## 9.3 Security best practices checklist

- [ ] Authentication enabled; no default/empty passwords
- [ ] Least-privilege users per application
- [ ] No public IP exposure; IP allow-lists
- [ ] TLS everywhere
- [ ] Secrets in env/secret manager, never in Git
- [ ] Audit logging for sensitive systems
- [ ] Regular backups with tested restores
- [ ] Keep MongoDB and drivers updated
- [ ] Validate/sanitize input (prevent NoSQL injection such as `{ "$ne": null }` in login bodies)

```typescript
// Node.js: prevent operator injection
import mongoSanitize from "express-mongo-sanitize";
app.use(mongoSanitize());
```

## 9.4 Backup, restore, import, export

| Tool                          | Format   | Use                           |
| ----------------------------- | -------- | ----------------------------- |
| `mongodump` / `mongorestore`  | BSON     | Full-fidelity backups         |
| `mongoexport` / `mongoimport` | JSON/CSV | Data exchange, small datasets |

```bash
mongodump --uri="mongodb://localhost:27017" --db=shop --out=./backup
mongorestore --uri="mongodb://localhost:27017" --db=shop ./backup/shop
mongoexport --db=shop --collection=products --out=products.json
mongoimport --db=shop --collection=products --file=products.json --jsonArray
```

## 9.5 Monitoring and production management

- Commands: `db.serverStatus()`, `db.currentOp()`, `db.stats()`, `mongostat`, `mongotop`.
- Watch: connections, opcounters, replication lag, cache usage, slow queries, disk space.
- Production routine: scheduled backups, alerts, capacity planning, rolling upgrades, index reviews.

## 🧪 Phase 9 Exercises

1. Enable auth locally, create admin and app users, test denied operations.
2. Backup `shop`, drop it, restore it.
3. Export `products` to CSV and import into another collection.
4. Write a security checklist for your project.

## 🎤 Phase 9 Interview Questions

| Question                         | Answer                                                                 |
| -------------------------------- | ---------------------------------------------------------------------- |
| Authentication vs authorization? | Identity vs permissions.                                               |
| How to secure MongoDB?           | Auth, RBAC, TLS, firewall/IP allow-list, encryption at rest, auditing. |
| `mongodump` vs `mongoexport`?    | BSON full backup vs JSON/CSV export (loses some types).                |
| What is NoSQL injection?         | Passing operators via user input to alter queries.                     |

---

# Phase 10: MongoDB Atlas and Cloud

## 10.1 Architecture and configuration

Atlas is MongoDB's managed service on AWS, Azure and GCP. A **project** contains **clusters**; each cluster is a replica set (or sharded cluster) with automated provisioning, patching, backups and monitoring.

| Tier                      | Use                                              |
| ------------------------- | ------------------------------------------------ |
| M0 (free)                 | Learning                                         |
| M10+ dedicated            | Production (backups, scaling, advanced features) |
| Serverless / Flex options | Spiky workloads (check current offerings)        |

## 10.2 Access, networking, connection strings

| Area              | Practice                                                                     |
| ----------------- | ---------------------------------------------------------------------------- |
| Database Access   | Least-privilege users; rotate passwords                                      |
| Network Access    | IP allow-list, VPC peering, private endpoints                                |
| Connection string | `mongodb+srv://user:pass@cluster.mongodb.net/db?retryWrites=true&w=majority` |

URL-encode special characters in passwords (`@` → `%40`).

## 10.3 Monitoring, alerts, backups

- **Metrics** tab: operations, connections, memory, disk IOPS.
- **Performance Advisor** suggests indexes from slow queries.
- **Alerts:** CPU, replication lag, connections, disk, failed backups → email/Slack/PagerDuty.
- **Cloud Backups:** snapshots + point-in-time restore on paid tiers.

## 10.4 Atlas Search fundamentals

Full-text search (Lucene-based) integrated with aggregation.

```javascript
// mongosh
db.movies.aggregate([
  {
    $search: {
      index: "default",
      text: { query: "space adventure", path: ["title", "plot"], fuzzy: {} },
    },
  },
  { $limit: 10 },
  { $project: { title: 1, score: { $meta: "searchScore" } } },
]);
```

## 10.5 Migration and production deployment

- Migrate with **live migration** (Atlas), or `mongodump`/`mongorestore`, or Relational Migrator for SQL → MongoDB.
- Deployment checklist: dedicated tier, multi-region/zone replica set, private networking, backups with tested restore, alerts, separate dev/staging/prod projects, secrets manager, connection pooling configured, index review.

## 🧪 Phase 10 Exercises

1. Create a cluster, load the sample dataset, query `sample_mall`/`sample_mflix`.
2. Create a read-only user and verify it cannot write.
3. Build a search index and run `$search`.
4. Configure an alert for high connections.

## 🎤 Phase 10 Interview Questions

- What does Atlas manage for you? (provisioning, patching, backups, scaling, monitoring)
- How do you restrict access? (user roles, IP allow-list, private endpoints)
- `$search` vs `$text`? (Lucene relevance/fuzzy/facets vs basic text index)

---

# Phase 11: MongoDB with Node.js, Express.js and TypeScript

## 11.0 Project setup

```bash
mkdir mongo-app && cd mongo-app
npm init -y
npm i express mongodb mongoose dotenv zod
npm i -D typescript ts-node-dev @types/node @types/express
npx tsc --init
```

`tsconfig.json` essentials: `"target":"ES2022"`, `"module":"commonjs"`, `"strict":true`, `"outDir":"dist"`, `"rootDir":"src"`.

`package.json` scripts: `"dev":"ts-node-dev --respawn src/server.ts"`, `"build":"tsc"`, `"start":"node dist/server.js"`.

---

## A. Native MongoDB Driver

### Connection with pooling

```typescript
// Node.js: src/db/client.ts
import { MongoClient, Db } from "mongodb";

let client: MongoClient;
let db: Db;

export async function connectDB(): Promise<Db> {
  if (db) return db; // reuse: create ONE client per app
  client = new MongoClient(process.env.MONGODB_URI!, {
    maxPoolSize: 20, // max concurrent connections
    minPoolSize: 2,
    serverSelectionTimeoutMS: 5000,
  });
  await client.connect();
  db = client.db(); // database name from URI
  return db;
}
export const closeDB = () => client?.close();
```

_Why:_ Creating a client per request exhausts connections. The driver already pools internally.

### Typed repository pattern + CRUD

```typescript
// Node.js: src/repositories/product.repository.ts
import {
  Collection,
  ObjectId,
  Filter,
  OptionalUnlessRequiredId,
} from "mongodb";
import { connectDB } from "../db/client";

export interface Product {
  _id?: ObjectId;
  name: string;
  price: number;
  category: string;
  stock: number;
  createdAt: Date;
}

export class ProductRepository {
  private async col(): Promise<Collection<Product>> {
    return (await connectDB()).collection<Product>("products");
  }

  async create(data: Omit<Product, "_id" | "createdAt">) {
    const col = await this.col();
    const doc = { ...data, createdAt: new Date() };
    const res = await col.insertOne(doc as OptionalUnlessRequiredId<Product>);
    return { _id: res.insertedId, ...doc };
  }

  async findById(id: string) {
    if (!ObjectId.isValid(id)) return null;
    return (await this.col()).findOne({ _id: new ObjectId(id) });
  }

  async list(filter: Filter<Product> = {}, page = 1, limit = 20) {
    return (await this.col())
      .find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .toArray();
  }

  async update(id: string, patch: Partial<Product>) {
    return (await this.col()).findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: patch },
      { returnDocument: "after" },
    );
  }

  async remove(id: string) {
    const res = await (await this.col()).deleteOne({ _id: new ObjectId(id) });
    return res.deletedCount === 1;
  }
}
```

### Error handling

```typescript
// Node.js
import { MongoServerError } from "mongodb";
try {
  await repo.create(data);
} catch (e) {
  if (e instanceof MongoServerError && e.code === 11000)
    throw new Error("Duplicate key"); // unique index violation
  throw e;
}
```

### Transactions (driver)

```typescript
// Node.js
const session = client.startSession();
try {
  await session.withTransaction(async () => {
    await db
      .collection("accounts")
      .updateOne({ _id: "A" }, { $inc: { balance: -100 } }, { session });
    await db
      .collection("accounts")
      .updateOne({ _id: "B" }, { $inc: { balance: 100 } }, { session });
  });
} finally {
  await session.endSession();
}
```

`withTransaction` automatically retries transient errors. **Always pass `{ session }` to every operation.**

---

## B. Mongoose ODM

**What is Mongoose?** An Object Data Modeling library that adds schemas, validation, middleware, population and a friendly query API on top of the driver.

```typescript
// Node.js: src/db/mongoose.ts
import mongoose from "mongoose";
export async function connectMongoose() {
  mongoose.set("strictQuery", true);
  await mongoose.connect(process.env.MONGODB_URI!, { maxPoolSize: 20 });
  mongoose.connection.on("error", (e) => console.error("Mongo error", e));
}
```

### Schema, model, types, validation, defaults, virtuals, methods, hooks, indexes

```typescript
// Node.js: src/models/user.model.ts
import {
  Schema,
  model,
  Model,
  HydratedDocument,
  InferSchemaType,
} from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 2,
      maxlength: 60,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email"],
    },
    password: { type: String, required: true, minlength: 8, select: false }, // hidden by default
    role: { type: String, enum: ["user", "admin"], default: "user" },
    age: { type: Number, min: 0, max: 120 },
    isActive: { type: Boolean, default: true },
    tags: { type: [String], default: [] },
  },
  { timestamps: true, toJSON: { virtuals: true } },
);

// Virtual: not stored in DB
userSchema.virtual("isAdult").get(function () {
  return (this.age ?? 0) >= 18;
});

// Index
userSchema.index({ role: 1, createdAt: -1 });

// Middleware (hook): hash password before save
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Instance method
userSchema.methods.comparePassword = function (plain: string) {
  return bcrypt.compare(plain, this.password);
};

// Static method
userSchema.statics.findByEmail = function (email: string) {
  return this.findOne({ email: email.toLowerCase() }).select("+password");
};

export type IUser = InferSchemaType<typeof userSchema>;
export type UserDoc = HydratedDocument<IUser> & {
  comparePassword(p: string): Promise<boolean>;
};
interface UserModel extends Model<IUser> {
  findByEmail(email: string): Promise<UserDoc | null>;
}

export const User = model<IUser, UserModel>("User", userSchema);
```

### References and population

```typescript
// Node.js
const postSchema = new Schema(
  {
    title: { type: String, required: true },
    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    comments: [{ type: Schema.Types.ObjectId, ref: "Comment" }],
  },
  { timestamps: true },
);
export const Post = model("Post", postSchema);

const posts = await Post.find().populate("author", "name email").lean();
// populate performs a second query and substitutes the referenced documents
```

### Query methods

```typescript
// Node.js
await User.find({ role: "user", age: { $gte: 18 } })
  .select("name email") // projection
  .sort({ createdAt: -1 })
  .skip(0)
  .limit(10)
  .lean(); // plain objects: faster, no Mongoose overhead

await User.findByIdAndUpdate(
  id,
  { $set: { name: "New" } },
  { new: true, runValidators: true },
);
await User.countDocuments({ isActive: true });
await User.exists({ email });
```

⚠️ `update*` skips validators unless `runValidators: true`. `pre("save")` does **not** run on `updateOne`.

### Aggregation and transactions

```typescript
// Node.js
const report = await Order.aggregate([
  { $match: { status: "paid" } },
  { $group: { _id: "$customerId", spent: { $sum: "$total" } } },
  { $sort: { spent: -1 } },
]); // note: aggregate() does NOT cast types; convert ObjectIds yourself

const session = await mongoose.startSession();
await session.withTransaction(async () => {
  await Order.create(
    [
      {
        /* ... */
      },
    ],
    { session },
  );
  await Product.updateOne({ _id }, { $inc: { stock: -1 } }, { session });
});
session.endSession();
```

### Plugins and error handling

```typescript
// Node.js: reusable plugin
import { Schema } from "mongoose";
export function softDelete(schema: Schema) {
  schema.add({ deletedAt: { type: Date, default: null } });
  schema.pre(/^find/, function (next) {
    (this as any).where({ deletedAt: null });
    next();
  });
}
userSchema.plugin(softDelete);

// Central Express error handler
import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
export function errorHandler(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (err instanceof mongoose.Error.ValidationError)
    return res
      .status(400)
      .json({
        message: "Validation failed",
        errors: Object.values(err.errors).map((e) => e.message),
      });
  if (err.code === 11000)
    return res
      .status(409)
      .json({ message: "Duplicate value", fields: err.keyValue });
  if (err instanceof mongoose.Error.CastError)
    return res.status(400).json({ message: `Invalid ${err.path}` });
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
}
```

### Native Driver vs Mongoose

| Criterion         | Native Driver                                                | Mongoose                                                 |
| ----------------- | ------------------------------------------------------------ | -------------------------------------------------------- |
| Learning curve    | Lower-level                                                  | Higher-level, more concepts                              |
| Schema/validation | Manual or `$jsonSchema`                                      | Built in                                                 |
| Performance       | Slightly faster, less overhead                               | Small overhead (use `.lean()`)                           |
| Features          | Everything MongoDB offers                                    | Hooks, virtuals, populate, plugins                       |
| TypeScript        | Generic collection typing                                    | Inferred schema types                                    |
| Best for          | Microservices, performance-critical, data tools, max control | CRUD-heavy APIs, teams wanting structure and conventions |

**Rule of thumb:** use Mongoose for most Express business apps; use the native driver for lean services, migrations and pipelines.

## 🧪 Phase 11 Exercises

1. Build a driver-based Product repository with Express routes.
2. Build the same with Mongoose and compare code size.
3. Add `pre("save")` hashing and a `comparePassword` method.
4. Populate posts → authors → comments.
5. Implement a transactional "place order" that decrements stock.
6. Write the central error handler and test duplicate and validation errors.

## 🎤 Phase 11 Interview Questions (see also Phase 13)

| Question                     | Answer                                                                       |
| ---------------------------- | ---------------------------------------------------------------------------- |
| Why reuse one `MongoClient`? | It manages a connection pool; per-request clients leak connections.          |
| `lean()`?                    | Returns plain JS objects, skipping hydration, faster for read-only.          |
| `populate` vs `$lookup`?     | populate = multiple queries in Mongoose; `$lookup` = server-side join.       |
| `save` vs `updateOne` hooks? | `pre("save")` is document middleware; `updateOne` triggers query middleware. |

---

# Phase 12: Real-World Projects

## Standard project skeleton (reuse for every project)

```
project-name/
├── src/
│   ├── config/        # env, db connection
│   ├── models/        # Mongoose schemas
│   ├── controllers/   # request handlers
│   ├── services/      # business logic
│   ├── routes/        # Express routers
│   ├── middlewares/   # auth, validate, error
│   ├── validators/    # zod schemas
│   ├── utils/
│   ├── app.ts         # express app
│   └── server.ts      # bootstrap
├── tests/
├── .env.example
├── package.json
└── tsconfig.json
```

```typescript
// Node.js: src/app.ts (shared base)
import express from "express";
import helmet from "helmet";
import cors from "cors";
import mongoSanitize from "express-mongo-sanitize";
import { errorHandler } from "./middlewares/error";

export const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(mongoSanitize());
app.get("/health", (_req, res) => res.json({ ok: true }));
// app.use("/api/students", studentRoutes);
app.use(errorHandler);
```

```typescript
// Node.js: src/server.ts
import "dotenv/config";
import { app } from "./app";
import { connectMongoose } from "./db/mongoose";
(async () => {
  await connectMongoose();
  app.listen(process.env.PORT || 5000, () => console.log("API running"));
})();
```

Testing approach for every project: `npm i -D jest ts-jest supertest mongodb-memory-server @types/jest @types/supertest`, run `npx jest`, plus manual checks with Postman/Thunder Client.

---

## Project 1: Student Management System 🟢

**Requirements:** CRUD students, search by name, filter by course, pagination.
**Schema:**

```typescript
// Node.js
const studentSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    age: { type: Number, min: 5, max: 100 },
    course: { type: String, required: true, index: true },
    marks: [{ subject: String, score: { type: Number, min: 0, max: 100 } }],
  },
  { timestamps: true },
);
studentSchema.index({ name: "text" });
```

**Endpoints:** `POST /api/students`, `GET /api/students?course=CS&page=1&limit=10&q=asha`, `GET /api/students/:id`, `PUT /api/students/:id`, `DELETE /api/students/:id`.

```typescript
// Node.js: controller with validation and pagination
import { z } from "zod";
const createSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  age: z.number().int().min(5),
  course: z.string().min(1),
});

export const create = async (req, res, next) => {
  try {
    const data = createSchema.parse(req.body);
    res.status(201).json(await Student.create(data));
  } catch (e) {
    next(e);
  }
};
export const list = async (req, res, next) => {
  try {
    const page = Math.max(1, +req.query.page || 1),
      limit = Math.min(100, +req.query.limit || 10);
    const filter: any = {};
    if (req.query.course) filter.course = req.query.course;
    if (req.query.q) filter.$text = { $search: String(req.query.q) };
    const [data, total] = await Promise.all([
      Student.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Student.countDocuments(filter),
    ]);
    res.json({ data, page, limit, total, pages: Math.ceil(total / limit) });
  } catch (e) {
    next(e);
  }
};
```

**Indexes:** unique `email`, `course`, text `name`. **Test:** create → duplicate email returns 409 → invalid age returns 400 → pagination meta correct.

## Project 2: Employee Management API 🟢

- **Requirements:** employees, departments, managers, salary history, search.
- **Schema:** `Employee { name, email*, departmentId→Department, managerId→Employee, salary(Decimal128), joinedAt, status }`, `Department { name*, location }`.
- **Relationships:** employee → department (many-to-one reference); employee → manager (self-reference).
- **Endpoints:** `/api/employees` CRUD, `/api/employees/:id/reports` (direct reports), `/api/departments` CRUD, `/api/reports/salary-by-department` (aggregation).
- **Indexes:** unique `email`; `{ departmentId:1, status:1 }`; `{ managerId:1 }`.
- **Highlights:** `populate("departmentId")`, `$group` for average salary, validation that manager exists.

## Project 3: Product Inventory Management 🟢

- **Requirements:** products, SKUs, stock adjustments with history, low-stock alerts.
- **Schema:** `Product { sku*, name, price, stock, reorderLevel, category }`, `StockMovement { productId, delta, reason, createdAt, by }`.
- **Endpoints:** `/api/products` CRUD, `POST /api/products/:id/adjust`, `GET /api/products/low-stock`.
- **Key code:** atomic stock update prevents overselling.

```typescript
// Node.js
const updated = await Product.findOneAndUpdate(
  { _id: id, stock: { $gte: qty } }, // condition guarantees non-negative stock
  { $inc: { stock: -qty } },
  { new: true },
);
if (!updated) throw new Error("Insufficient stock");
```

- **Indexes:** unique `sku`; `{ category:1, price:1 }`; partial index for `stock < reorderLevel` queries via `$expr` aggregation or computed `isLowStock` flag.

## Project 4: E-commerce Backend 🟡

- **Requirements:** auth, catalog, cart, checkout (transaction), orders.
- **Collections:** `users`, `products`, `carts` (one per user, embedded items), `orders` (embedded item snapshot), `categories`.
- **Endpoints:** `/api/auth/*`, `/api/products?category=&minPrice=&maxPrice=&sort=&page=`, `/api/cart` (GET/POST/PATCH/DELETE), `POST /api/orders/checkout`, `GET /api/orders/me`.
- **Checkout:** one transaction: validate cart → decrement stock for each item (conditional `$inc`) → create order with price snapshots → clear cart.
- **Indexes:** `products {category:1, price:1}`, text `{name,description}`; `orders {userId:1, createdAt:-1}`; unique `carts.userId`.
- **Tests:** concurrent checkouts on last item; only one succeeds.

## Project 5: Blog Management System 🟡

- **Collections:** `users`, `posts { title, slug*, content, authorId, tags[], status, publishedAt, commentCount }`, `comments { postId, userId, body, createdAt }` (separate: unbounded).
- **Endpoints:** posts CRUD, `GET /api/posts?tag=&q=&page=`, `POST /api/posts/:id/comments`, `GET /api/posts/:id/comments?cursor=`.
- **Patterns:** computed `commentCount` via `$inc`; slug unique index; keyset pagination on comments.
- **Indexes:** unique `slug`; `{ status:1, publishedAt:-1 }`; `{ tags:1 }` (multikey); `comments {postId:1, _id:-1}`; text index on `title, content`.

## Project 6: Authentication System (JWT + bcrypt) 🟡

- **Requirements:** register, login, refresh tokens, logout, password reset.
- **Schema:** `User` (above) + `RefreshToken { userId, tokenHash, expiresAt (TTL), userAgent }`.
- **Endpoints:** `POST /api/auth/register|login|refresh|logout`, `GET /api/auth/me`.

```typescript
// Node.js: src/services/auth.service.ts
import jwt from "jsonwebtoken";
export async function login(email: string, password: string) {
  const user = await User.findByEmail(email); // selects password
  if (!user || !(await user.comparePassword(password)))
    throw new Error("Invalid credentials"); // same message for both
  const accessToken = jwt.sign(
    { sub: user.id, role: user.role },
    process.env.JWT_SECRET!,
    { expiresIn: "15m" },
  );
  const refreshToken = jwt.sign(
    { sub: user.id },
    process.env.JWT_REFRESH_SECRET!,
    { expiresIn: "7d" },
  );
  return { accessToken, refreshToken };
}

// src/middlewares/auth.ts
export const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Unauthorized" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET!);
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};
```

- **Indexes:** unique `users.email`; TTL on `refreshtokens.expiresAt` (`expireAfterSeconds: 0`).
- **Security:** bcrypt cost ≥ 12, short-lived access tokens, store only hashed refresh tokens, rate-limit login (`express-rate-limit`).

## Project 7: Role-Based Access Control System 🟡

- **Collections:** `users { roles:[ObjectId] }`, `roles { name*, permissions:[String] }` (e.g., `"order:read"`).
- **Endpoints:** `/api/roles` CRUD, `POST /api/users/:id/roles`, protected sample routes.

```typescript
// Node.js
export const authorize =
  (...needed: string[]) =>
  async (req, res, next) => {
    const user = await User.findById(req.user.sub)
      .populate<{ roles: { permissions: string[] }[] }>("roles")
      .lean();
    const have = new Set(user?.roles.flatMap((r) => r.permissions));
    needed.every((p) => have.has(p))
      ? next()
      : res.status(403).json({ message: "Forbidden" });
  };
app.delete(
  "/api/orders/:id",
  authenticate,
  authorize("order:delete"),
  deleteOrder,
);
```

- **Indexes:** unique `roles.name`; `users {roles:1}`. Cache permissions in the JWT or Redis for performance.

## Project 8: Order and Payment Management 🔴

- **Collections:** `orders`, `payments { orderId, amount(Decimal128), currency, status, gatewayRef*, idempotencyKey* }`, `refunds`.
- **Flow:** create order (`pending`) → create payment intent → webhook marks `paid` → order `confirmed`.
- **Endpoints:** `POST /api/orders`, `POST /api/payments/intent`, `POST /api/webhooks/payment` (verify signature), `POST /api/payments/:id/refund`.
- **Critical practices:** **idempotency** (unique `idempotencyKey` stops double charging), state machine validation (`pending→paid→refunded`), transactions for order+payment updates, store money as `Decimal128` or integer minor units, audit trail.
- **Indexes:** unique `gatewayRef`, unique `idempotencyKey`, `{ orderId:1 }`, `{ status:1, createdAt:-1 }`.

## Project 9: SaaS Multi-Tenant Database Architecture 🔴

| Strategy                            | Isolation | Cost    | Best for                     |
| ----------------------------------- | --------- | ------- | ---------------------------- |
| **Shared collections + `tenantId`** | Logical   | Lowest  | Many small tenants           |
| **Database per tenant**             | Strong    | Medium  | Mid-size, compliance needs   |
| **Cluster per tenant**              | Strongest | Highest | Enterprise/regulated tenants |

- **Implementation (shared collections):** every document has `tenantId`; **every** index starts with `tenantId`.

```typescript
// Node.js: Mongoose plugin that enforces tenant scoping
export function tenantScope(schema: Schema) {
  schema.add({
    tenantId: { type: Schema.Types.ObjectId, required: true, index: true },
  });
  schema.pre(/^(find|count|update|delete)/, function (next) {
    const tenantId = (this as any).getOptions().tenantId;
    if (!tenantId) return next(new Error("tenantId required"));
    (this as any).where({ tenantId });
    next();
  });
}
// usage: Invoice.find({}, null, { tenantId: req.tenantId })
```

- **Collections:** `tenants { name, plan, limits }`, `users {tenantId, ...}`, business collections all with `tenantId`.
- **Endpoints:** tenant resolved from subdomain or JWT claim → middleware sets `req.tenantId`.
- **Indexes:** `{ tenantId:1, email:1 }` unique; `{ tenantId:1, createdAt:-1 }`. Shard key for scale: `{ tenantId:1, _id:1 }` (or hashed).
- **Tests:** a user from tenant A can never read tenant B data (write explicit negative tests).

## Project 10: Advanced Analytics and Reporting API 🔴

- **Requirements:** dashboards for revenue, cohort retention, top products, funnel.
- **Collections:** `events` (time-series), `orders`, `dailyStats` (pre-aggregated).
- **Endpoints:** `GET /api/reports/revenue?from=&to=&groupBy=month`, `GET /api/reports/top-products`, `GET /api/reports/funnel`, `GET /api/reports/retention`.

```typescript
// Node.js
export const revenueByMonth = (from: Date, to: Date) =>
  Order.aggregate(
    [
      { $match: { status: "paid", createdAt: { $gte: from, $lt: to } } },
      {
        $group: {
          _id: { y: { $year: "$createdAt" }, m: { $month: "$createdAt" } },
          revenue: { $sum: "$total" },
          orders: { $sum: 1 },
        },
      },
      { $sort: { "_id.y": 1, "_id.m": 1 } },
    ],
    { allowDiskUse: true },
  );
```

- **Performance strategies:** compound indexes `{status:1, createdAt:-1}`; `$merge` into `dailyStats` via scheduled job; read from secondaries (`readPreference: "secondaryPreferred"`) for heavy reports; cache results (Redis, 5 min); time-series collection for events.
- **Tests:** seed known data and assert exact aggregation totals.

## 🧪 Phase 12 Checklist (each project)

- [ ] Requirements written
- [ ] Schema + relationships drawn
- [ ] Endpoints implemented with validation
- [ ] Central error handling
- [ ] Indexes created and verified with `explain`
- [ ] Tests written and passing
- [ ] README with run instructions

---

# Phase 13: Interview Preparation

## 13.1 Basic questions

| #   | Question                            | Answer                                                                                               |
| --- | ----------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 1   | What is MongoDB?                    | A document-oriented NoSQL database that stores BSON documents in collections.                        |
| 2   | Difference between SQL and MongoDB? | Tables/rows with fixed schema and joins vs collections/documents with flexible schema and embedding. |
| 3   | What is `_id`?                      | Unique primary key; auto `ObjectId` unless provided.                                                 |
| 4   | What is BSON?                       | Binary JSON with extra types (Date, ObjectId, Decimal128).                                           |
| 5   | How do you create an index?         | `db.col.createIndex({ field: 1 })`.                                                                  |
| 6   | What is a collection?               | A group of related documents.                                                                        |
| 7   | How to delete a database?           | `use db; db.dropDatabase()`.                                                                         |
| 8   | What is a replica set?              | Group of nodes holding the same data for high availability.                                          |

## 13.2 Intermediate questions

| Question                                           | Answer                                                                               |
| -------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Embedded vs referenced documents?                  | Embed for data read together and bounded; reference for large/shared/unbounded data. |
| What is `$lookup`?                                 | Left outer join in aggregation.                                                      |
| Explain `explain()`                                | Shows query plan and stats (stage, docs examined, time).                             |
| What is a compound index and its prefix rule?      | Multi-field index; usable for queries on leading fields.                             |
| What is a TTL index?                               | Index that deletes documents after a set time.                                       |
| What are write concerns?                           | Acknowledgement level of writes (`w:1`, `majority`).                                 |
| How does MongoDB ensure single-document atomicity? | All writes to one document are atomic.                                               |

## 13.3 Advanced questions

| Question                         | Answer                                                                                                                                  |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| How does election work?          | Secondaries call election when primary unreachable; majority votes elect a new primary; highest-priority, most up-to-date node favored. |
| How to choose a shard key?       | High cardinality, even distribution, query isolation, avoid monotonic keys.                                                             |
| What happens with a jumbo chunk? | Chunk can't be split/moved; fix with better shard key or refine key.                                                                    |
| Explain read concern `snapshot`  | Reads from a consistent snapshot within a transaction.                                                                                  |
| What is the oplog?               | Capped collection recording write operations used for replication.                                                                      |
| What is WiredTiger?              | Default storage engine: document-level concurrency, compression, MVCC.                                                                  |
| How do change streams work?      | Built on the oplog; resumable cursors via resume tokens.                                                                                |

## 13.4 Scenario-based questions

| Scenario                            | Strong answer                                                                                                           |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| "Orders page takes 8 seconds."      | `explain`, find COLLSCAN, add compound index with ESR, project fewer fields, keyset pagination.                         |
| "Comments array keeps growing."     | Move to a `comments` collection referencing `postId`; keep `commentCount`; subset pattern for latest comments.          |
| "Two users buy the last item."      | Conditional atomic update `{stock:{$gte:qty}}` with `$inc`, optionally in a transaction.                                |
| "Need multi-tenant SaaS."           | `tenantId` on every doc, leading every index, enforced via middleware/plugin; consider DB-per-tenant for large clients. |
| "Primary crashed at 2 AM."          | Replica set auto-failover; drivers retry writes (`retryWrites=true`); investigate logs, replication lag, resync.        |
| "Reporting slows production."       | Read from secondaries/analytics node, pre-aggregate with `$merge`, cache.                                               |
| "Store invoices with fixed prices." | Snapshot price in order items (denormalization).                                                                        |

## 13.5 Aggregation challenges

```javascript
// mongosh
// 1. Top 3 categories by revenue
db.orders.aggregate([
  { $unwind: "$items" },
  {
    $group: {
      _id: "$items.category",
      revenue: { $sum: { $multiply: ["$items.price", "$items.qty"] } },
    },
  },
  { $sort: { revenue: -1 } },
  { $limit: 3 },
]);

// 2. Customers with more than 2 paid orders
db.orders.aggregate([
  { $match: { status: "paid" } },
  { $group: { _id: "$customerId", n: { $sum: 1 } } },
  { $match: { n: { $gt: 2 } } },
]);

// 3. Running total per day using $setWindowFields
db.orders.aggregate([
  {
    $group: {
      _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
      daily: { $sum: "$total" },
    },
  },
  { $sort: { _id: 1 } },
  {
    $setWindowFields: {
      sortBy: { _id: 1 },
      output: {
        running: {
          $sum: "$daily",
          window: { documents: ["unbounded", "current"] },
        },
      },
    },
  },
]);

// 4. Find duplicate emails
db.users.aggregate([
  { $group: { _id: "$email", c: { $sum: 1 } } },
  { $match: { c: { $gt: 1 } } },
]);

// 5. Second highest salary per department
db.employees.aggregate([
  { $sort: { departmentId: 1, salary: -1 } },
  { $group: { _id: "$departmentId", salaries: { $push: "$salary" } } },
  { $project: { second: { $arrayElemAt: ["$salaries", 1] } } },
]);
```

## 13.6 Indexing and performance questions

1. Why did my index not get used? (wrong field order, type mismatch, regex without anchor, low selectivity, `$ne`/`$nin` patterns)
2. How do you detect unused indexes? (`$indexStats`)
3. Difference between `hint` and `explain`? (force an index vs show plan)
4. Why is `skip(100000)` slow? (server walks and discards 100000 docs; use keyset pagination)
5. What is index cardinality/selectivity and why does it matter?

## 13.7 Schema design questions

1. Design Twitter: users, tweets, followers. (Follow relation as separate collection; fan-out on write vs read trade-off; embed counters.)
2. Design a chat app. (messages collection by `conversationId`, bucket per day/size, index `{conversationId:1, _id:-1}`.)
3. Design a library system with books, members and loans. (Loans as separate collection referencing both.)

## 13.8 MongoDB vs PostgreSQL

| Topic        | MongoDB                                       | PostgreSQL                                     |
| ------------ | --------------------------------------------- | ---------------------------------------------- |
| Model        | Documents                                     | Relational tables (plus JSONB)                 |
| Schema       | Flexible, optional validation                 | Strict, migrations                             |
| Joins        | `$lookup`, limited                            | Powerful, native                               |
| Transactions | Supported, costlier across shards             | Mature, cheap                                  |
| Scaling      | Native sharding                               | Replicas, extensions (Citus)                   |
| Best for     | Evolving, hierarchical data, high write scale | Complex relations, reporting, strict integrity |

Good answer pattern: "It depends on access patterns and consistency needs; here is how I'd decide…".

## 13.9 Mongoose questions

| Question                                      | Answer                                                                  |
| --------------------------------------------- | ----------------------------------------------------------------------- |
| Schema vs model?                              | Schema defines structure; model is the compiled class used to query.    |
| What are virtuals?                            | Computed, non-persisted properties.                                     |
| Why `.lean()`?                                | Plain objects, faster, no document methods.                             |
| Middleware types?                             | document, query, aggregate, model.                                      |
| Why doesn't `pre('save')` run on `updateOne`? | It's query middleware; use `pre('updateOne')` or `findOne` then `save`. |
| How to avoid N+1 with populate?               | Populate once with `select`; or aggregation `$lookup`.                  |
| `strict` option?                              | Ignores fields not in schema.                                           |
| `timestamps: true`?                           | Auto `createdAt` and `updatedAt`.                                       |

## 13.10 Real backend scenarios

- Implement idempotent payment webhook handling.
- Soft delete vs hard delete trade-offs.
- Implement audit logs with change streams.
- Migrate a field type with a zero-downtime backfill (`bulkWrite` in batches + dual-read code).
- Handle connection errors, retries and graceful shutdown (`SIGTERM` → `client.close()`).

---

# 60-Day Learning Plan

> Each day: **Topics** → **Commands to practice** → **Coding exercise / assignment** → **Revision question**. Daily time: ~2-3 hours. Weekends include a review and mini-project.

## 🟢 Beginner (Days 1-20)

| Day | Topics & Concepts                                            | Commands to practice                                                 | Exercise / Assignment                             | Revision question              |
| --- | ------------------------------------------------------------ | -------------------------------------------------------------------- | ------------------------------------------------- | ------------------------------ |
| 1   | Database, DBMS, SQL vs NoSQL                                 | None (reading + diagrams)                                            | Compare a student record in SQL table vs document | Why was NoSQL created?         |
| 2   | MongoDB intro, documents, collections, BSON vs JSON          | `show dbs`, `db.help()`                                              | Write 3 sample documents on paper                 | BSON vs JSON?                  |
| 3   | Install Server, mongosh, Compass (Windows/Ubuntu)            | `mongod --version`, `mongosh`                                        | Install and connect with shell + Compass          | Role of `mongod`?              |
| 4   | Services, env vars, config file, `mongosh` basics            | `systemctl status mongod` / `net start MongoDB`, `use`, `db`, `exit` | Create `.env`, find config & log files            | Default port and data path?    |
| 5   | Atlas account, cluster, users, network access                | Connection SRV string in `mongosh`                                   | Connect a Node script to Atlas                    | Why IP allow-list?             |
| 6   | Create DB/collections, `insertOne`, `insertMany`             | `use`, `createCollection`, `insertOne`, `insertMany`                 | Insert 10 students                                | What does `ordered:false` do?  |
| 7   | **Review + mini-project**: contacts book in shell            | All Day 6 commands                                                   | Seed 20 contacts                                  | Explain `ObjectId` structure   |
| 8   | `find`, `findOne`, filters, projection                       | `find({})`, `find({}, {name:1})`                                     | 10 different queries on students                  | Include vs exclude projection? |
| 9   | `sort`, `limit`, `skip`, `countDocuments`, `distinct`        | `.sort().skip().limit()`                                             | Implement pagination                              | Execution order of chain?      |
| 10  | `updateOne`, `updateMany`, `replaceOne`, upsert              | `$set`, `upsert:true`                                                | Update marks, upsert by email                     | `updateOne` vs `replaceOne`?   |
| 11  | `deleteOne`, `deleteMany`, `bulkWrite`, drop                 | `deleteMany`, `bulkWrite`                                            | Cleanup script with preview                       | Why preview deletes?           |
| 12  | Comparison operators                                         | `$gt $gte $lt $lte $in $nin $ne $eq`                                 | Price-range queries                               | `$in` vs `$or`?                |
| 13  | Logical + element operators                                  | `$and $or $not $nor $exists $type`                                   | Complex filters on users                          | `$not` vs `$ne`?               |
| 14  | **Review + mini-project**: library catalog CRUD              | Mixed                                                                | 15 queries solved                                 | Explain implicit AND           |
| 15  | Evaluation + array query operators                           | `$regex $expr $jsonSchema $all $elemMatch $size`                     | Regex search; `$elemMatch` on orders              | Why `$elemMatch`?              |
| 16  | Update operators                                             | `$set $unset $inc $mul $rename $min $max`                            | Price increase 10%                                | `$min` vs `$set`?              |
| 17  | Array update operators                                       | `$push $pull $pop $addToSet $each`                                   | Tags manager                                      | `$push` vs `$addToSet`?        |
| 18  | Schema design I: embed vs reference, relationships           | Create linked collections                                            | Model blog schema                                 | When embed?                    |
| 19  | Schema design II: normalization, validation, types, mistakes | `createCollection` with `$jsonSchema`                                | Add validation to products                        | Why Decimal128 for money?      |
| 20  | **Beginner assessment** + Project 1 (Student Mgmt) schema    | Review                                                               | Finish shell version of Project 1 data            | Explain one-to-many modeling   |

## 🟡 Intermediate (Days 21-40)

| Day | Topics & Concepts                                                              | Commands to practice                     | Exercise / Assignment          | Revision question                |
| --- | ------------------------------------------------------------------------------ | ---------------------------------------- | ------------------------------ | -------------------------------- |
| 21  | Aggregation basics, pipeline idea                                              | `$match`, `$project`, `$sort`, `$limit`  | 5 simple pipelines             | Why `$match` first?              |
| 22  | `$group` and accumulators                                                      | `$sum $avg $min $max $push $addToSet`    | Sales per category             | `_id: null` meaning?             |
| 23  | `$unwind`, `$count`, `$skip`, `$sortByCount`                                   | as listed                                | Top SKUs report                | What does `$unwind` produce?     |
| 24  | `$lookup` joins                                                                | `$lookup` + `$unwind`                    | Orders with customer names     | `$lookup` = which SQL join?      |
| 25  | `$addFields`, `$set`, `$unset`, `$replaceRoot`, `$replaceWith`                 | as listed                                | Reshape documents              | `$set` vs `$project`?            |
| 26  | Expression operators                                                           | `$cond $ifNull $map $filter $reduce`     | Order classification report    | `$filter` vs `$unwind`+`$match`? |
| 27  | `$bucket`, `$facet`, pagination in aggregation                                 | `$bucket`, `$facet`                      | Dashboard in one query         | Why `$facet`?                    |
| 28  | **Review + mini-project**: monthly revenue and user activity reports           | Mixed                                    | 3 report pipelines             | How to speed up `$group`?        |
| 29  | Indexing I: why, single, compound, `_id`                                       | `createIndex`, `getIndexes`, `dropIndex` | Index 100k-doc collection      | What is B-tree benefit?          |
| 30  | `explain()`, COLLSCAN vs IXSCAN                                                | `explain("executionStats")`              | Compare before/after           | Which metrics matter?            |
| 31  | ESR rule, index order, covered queries                                         | compound index design                    | Optimize 3 slow queries        | ESR meaning?                     |
| 32  | Multikey, text, geospatial, unique, sparse, partial, TTL                       | each `createIndex` variant               | One of each index              | Sparse vs partial?               |
| 33  | Slow query analysis, profiler, index cost                                      | `setProfilingLevel`, `$indexStats`       | Find and drop unused index     | Why not index everything?        |
| 34  | Node.js + native driver: connect, pooling, CRUD                                | `MongoClient`, `insertOne`, `find`       | Native CRUD script             | Why single client?               |
| 35  | **Review + mini-project**: native-driver Express API with repository pattern   | Mixed                                    | Product API                    | Repository pattern benefit?      |
| 36  | TypeScript setup + typed driver collections                                    | `Collection<T>`                          | Convert Day 35 to typed code   | How does typing help?            |
| 37  | Mongoose I: schema, model, types, validation, defaults                         | `new Schema`, `model`                    | User model                     | `required` vs `default`?         |
| 38  | Mongoose II: hooks, methods, statics, virtuals, indexes                        | `pre('save')`, `methods`, `virtual`      | Password hashing hook          | Why `select:false`?              |
| 39  | Mongoose III: populate, queries, aggregation, `lean`                           | `populate`, `lean`                       | Posts + authors + comments     | populate vs `$lookup`?           |
| 40  | Mongoose IV: transactions, plugins, error handling + **Project 1 and 2 build** | `withTransaction`                        | Finish Student + Employee APIs | `runValidators` need?            |

## 🔴 Advanced (Days 41-60)

| Day | Topics & Concepts                                                                | Commands to practice                                                      | Exercise / Assignment            | Revision question                     |
| --- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | -------------------------------- | ------------------------------------- |
| 41  | Transactions, ACID, read/write concern, read preference                          | `startSession`, `startTransaction`                                        | Bank transfer with rollback      | When avoid transactions?              |
| 42  | Replica sets, failover                                                           | `rs.initiate`, `rs.status`                                                | Local 3-node set, kill primary   | Why odd members?                      |
| 43  | Sharding, shard keys, chunks                                                     | `sh.shardCollection` (lab/Atlas)                                          | Choose shard key for 3 cases     | Hashed vs ranged key?                 |
| 44  | Change streams, capped, time-series, GridFS                                      | `watch`, `createCollection` types                                         | Live notifications script        | Change streams need what?             |
| 45  | **Review + mini-project**: event-driven stock alert                              | Mixed                                                                     | Low-stock notifier               | oplog role?                           |
| 46  | Security: auth, RBAC, users/roles, TLS, best practices                           | `createUser`, `createRole`                                                | Secure local deployment          | AuthN vs AuthZ?                       |
| 47  | Backup/restore, import/export, monitoring                                        | `mongodump`, `mongorestore`, `mongoexport`, `mongoimport`, `serverStatus` | Backup → drop → restore          | dump vs export?                       |
| 48  | Atlas deep dive: monitoring, alerts, backups, Atlas Search                       | Atlas UI, `$search`                                                       | Search index + alert             | `$search` vs `$text`?                 |
| 49  | Production practices, migration, deployment checklist                            | Atlas live migration docs                                                 | Write deployment runbook         | Zero-downtime migration steps?        |
| 50  | Project 3 (Inventory) + Project 4 (E-commerce) start                             | Atomic `$inc` conditions                                                  | Inventory API                    | How prevent oversell?                 |
| 51  | Project 4 finish: cart, checkout transaction                                     | `withTransaction`                                                         | Concurrency test                 | Why transaction here?                 |
| 52  | Project 5 (Blog) + Project 6 (JWT/bcrypt auth)                                   | `jsonwebtoken`, `bcrypt`                                                  | Auth with refresh tokens (TTL)   | Access vs refresh token?              |
| 53  | Project 7 (RBAC)                                                                 | Roles/permissions model                                                   | `authorize()` middleware         | Roles in token or DB?                 |
| 54  | Project 8 (Orders + Payments)                                                    | Idempotency keys                                                          | Webhook handler                  | Idempotency purpose?                  |
| 55  | Project 9 (Multi-tenant)                                                         | tenant plugin                                                             | Cross-tenant negative tests      | Tenancy strategies trade-offs?        |
| 56  | Project 10 (Analytics API)                                                       | `$merge`, `allowDiskUse`                                                  | Reports + caching                | Pre-aggregation benefit?              |
| 57  | Interview prep I: basic/intermediate Q&A, Mongoose                               | Mock questions                                                            | Answer aloud, 20 questions       | Mongoose lifecycle hooks?             |
| 58  | Interview prep II: aggregation + indexing challenges                             | Solve Phase 13.5                                                          | Solve 10 challenges timed        | ESR example?                          |
| 59  | Interview prep III: schema design + scenarios, MongoDB vs PostgreSQL             | Whiteboard designs                                                        | Design chat app, Twitter         | Embed vs reference reasoning?         |
| 60  | **Final capstone review**: deploy one project to Atlas + cloud host, document it | Full stack                                                                | Portfolio-ready repo with README | What would you change for 100× scale? |

**Weekly rhythm:** Mon-Fri new topics · Sat review + mini-project · Sun rest or catch-up.

---

# Practice Resources

| Resource                                | Link                                                                                     |
| --------------------------------------- | ---------------------------------------------------------------------------------------- |
| MongoDB Manual (official docs)          | https://www.mongodb.com/docs/manual/                                                     |
| MongoDB University (free courses)       | https://learn.mongodb.com/                                                               |
| MongoDB Atlas                           | https://www.mongodb.com/atlas                                                            |
| MongoDB Compass docs                    | https://www.mongodb.com/docs/compass/                                                    |
| MongoDB Shell (mongosh) docs            | https://www.mongodb.com/docs/mongodb-shell/                                              |
| MongoDB Playgrounds (VS Code extension) | https://www.mongodb.com/docs/mongodb-vscode/                                             |
| Node.js Driver docs                     | https://www.mongodb.com/docs/drivers/node/current/                                       |
| Mongoose docs                           | https://mongoosejs.com/docs/                                                             |
| Aggregation reference                   | https://www.mongodb.com/docs/manual/reference/operator/aggregation/                      |
| Database tools (`mongodump`, etc.)      | https://www.mongodb.com/docs/database-tools/                                             |
| Schema design patterns                  | https://www.mongodb.com/developer/products/mongodb/mongodb-schema-design-best-practices/ |
| MongoDB Developer Center                | https://www.mongodb.com/developer/                                                       |
| MongoDB official GitHub                 | https://github.com/mongodb                                                               |
| MongoDB Developer samples (GitHub)      | https://github.com/mongodb-developer                                                     |
| Atlas sample datasets                   | https://www.mongodb.com/docs/atlas/sample-data/                                          |
| Security checklist                      | https://www.mongodb.com/docs/manual/administration/security-checklist/                   |

> Links are official MongoDB/Mongoose pages as of writing. Documentation paths occasionally change; if a link breaks, search the page title on the official site.

**Interview preparation resources:** the MongoDB University _Developer Certification_ study path, the "MongoDB Developer Center" articles, and practising the challenges in [Phase 13](#phase-13-interview-preparation). **Suggested practice repositories:** search GitHub for `mongodb-practice`, `mongoose-typescript-starter`, and `mern-boilerplate` to compare structures (always review code quality before following).

---

# MongoDB Commands Cheat Sheet

## Shell basics

```javascript
// mongosh
show dbs; use shop; db; show collections; db.dropDatabase()
db.col.drop(); db.col.renameCollection("new"); db.col.stats()
```

## CRUD

```javascript
// mongosh
db.col.insertOne({});
db.col.insertMany([{}, {}]);
db.col.find({}, { field: 1, _id: 0 }).sort({ f: -1 }).skip(10).limit(10);
db.col.findOne({ _id: ObjectId("...") });
db.col.updateOne({ f: 1 }, { $set: { g: 2 } });
db.col.updateMany({}, { $inc: { n: 1 } });
db.col.replaceOne({ f: 1 }, { f: 1, g: 3 });
db.col.updateOne(f, u, { upsert: true });
db.col.deleteOne({ f: 1 });
db.col.deleteMany({});
db.col.countDocuments({});
db.col.distinct("field");
db.col.findOneAndUpdate(f, u, { returnDocument: "after" });
```

## Operators

| Group        | Operators                                              |
| ------------ | ------------------------------------------------------ |
| Comparison   | `$eq $ne $gt $gte $lt $lte $in $nin`                   |
| Logical      | `$and $or $not $nor`                                   |
| Element      | `$exists $type`                                        |
| Evaluation   | `$regex $expr $jsonSchema $text`                       |
| Array query  | `$all $elemMatch $size`                                |
| Update       | `$set $unset $inc $mul $rename $min $max $currentDate` |
| Array update | `$push $pull $pop $addToSet $each`                     |

## Aggregation stages

`$match` `$project` `$group` `$sort` `$limit` `$skip` `$count` `$unwind` `$lookup` `$addFields` `$set` `$unset` `$replaceRoot` `$replaceWith` `$bucket` `$facet` `$sortByCount` `$merge` `$out` `$setWindowFields`

## Indexes and performance

```javascript
// mongosh
db.col.createIndex({ a: 1, b: -1 }, { unique: true });
db.col.getIndexes();
db.col.dropIndex("name");
db.col.find(q).explain("executionStats");
db.setProfilingLevel(1, { slowms: 100 });
db.currentOp();
db.serverStatus();
```

## Admin

```bash
mongodump --uri="<uri>" --db=shop --out=./backup
mongorestore --uri="<uri>" ./backup
mongoexport --db=shop --collection=products --out=products.json
mongoimport --db=shop --collection=products --file=products.json --jsonArray
```

## Mongoose quick reference

```typescript
// Node.js
await Model.create(doc);
await Model.find(f).select().sort().limit().lean();
await Model.findById(id).populate("ref");
await Model.findByIdAndUpdate(id, u, { new: true, runValidators: true });
await Model.deleteOne(f);
await Model.aggregate([]);
await Model.countDocuments(f);
```

---

# Progress Tracker

### 🟢 Beginner

- [ ] Phase 1: Database Fundamentals
- [ ] Phase 2: Installation and Setup (local + Atlas)
- [ ] Phase 3: CRUD Operations
- [ ] Phase 4: Query Operators
- [ ] Phase 5: Schema Design and Data Modeling

### 🟡 Intermediate

- [ ] Phase 6: Aggregation Framework
- [ ] Phase 7: Indexing and Performance
- [ ] Phase 11A: Native Driver with Node/Express/TypeScript
- [ ] Phase 11B: Mongoose

### 🔴 Advanced

- [ ] Phase 8: Advanced Concepts
- [ ] Phase 9: Security and Administration
- [ ] Phase 10: MongoDB Atlas and Cloud
- [ ] Phase 12: Projects (below)
- [ ] Phase 13: Interview Preparation

### Projects

- [ ] 1. Student Management System
- [ ] 2. Employee Management API
- [ ] 3. Product Inventory Management
- [ ] 4. E-commerce Backend
- [ ] 5. Blog Management System
- [ ] 6. Authentication System (JWT + bcrypt)
- [ ] 7. Role-Based Access Control System
- [ ] 8. Order and Payment Management
- [ ] 9. SaaS Multi-Tenant Architecture
- [ ] 10. Advanced Analytics and Reporting API

### 60-Day Milestones

- [ ] Day 20: Beginner assessment passed
- [ ] Day 40: Intermediate assessment passed
- [ ] Day 60: Capstone deployed and documented
- [ ] Mock interviews completed (at least 3)

---

## Final Advice

1. **Consistency beats intensity**: two focused hours daily beat a weekend marathon.
2. **Always check `explain()`** before calling a query "done".
3. **Design from access patterns**: ask "how will this data be read?" first.
4. **Build, break, fix**: every error teaches more than a tutorial.
5. **Document what you learn**: teaching is the fastest way to master.

Happy learning, and welcome to the world of MongoDB! 🍃
