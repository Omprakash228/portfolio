---
title: Relational or document? Choosing a data model for questionnaires
description: When a document database fits, when it doesn't, and a real choice between SQL and Cosmos DB.
tag: Systems
date: 2026-12-23
draft: false
---

"Should we store this in SQL or a document database?"

This comes up on almost every new project, and it usually turns into a debate about which database is better. *Designing Data-Intensive Applications* frames it differently: **the better question is what shape your data has, and how you read it.**

## Two ways to model the same data

The relational model splits data into tables and connects them with IDs. To read something back, you join the tables together. The document model stores a whole record as one self-contained document, usually JSON, with the nested parts inside it.

Kleppmann's example is a résumé. A person has many jobs, many schools, many links. In a relational database, that's a users table plus separate tables for positions, education and so on. As a document, it's one JSON object with arrays inside. The data is a tree: one-to-many relationships hanging off a single root.

When data looks like that, and you usually load the whole tree at once, the document model fits naturally. One read gets you everything, with no joins. DDIA calls this locality.

## Where documents get awkward

Trees are rarely the whole story. Real data also has many-to-one relationships: many résumés point to the same region or the same company. The usual approach is to store an ID instead of the text, so the region's name lives in one place and you don't end up with ten spellings of it.

Relational databases are built for this. Joins on IDs are what they do. Document databases have weaker support for joins, so the work moves into your application: you read the document, then look up the IDs yourself.

The other difference is schema. A relational database checks the structure when you write (schema-on-write). A document database usually accepts any structure and leaves it to the code that reads it (schema-on-read). Kleppmann compares this to static and dynamic type checking in programming languages. Neither is better in general. Schema-on-read helps most when records genuinely don't share one structure.

## The trade-off

|                                      | Document model                        | Relational model                     |
| ------------------------------------ | ------------------------------------- | ------------------------------------ |
| Tree-shaped data loaded all at once  | One read, no joins                    | Several tables, rebuilt with joins   |
| Records with different structures    | Each document carries its own         | Schema changes, or a generic design  |
| References to shared data (IDs)      | Resolved in application code          | Joins in the database                |
| Queries across many records          | Limited, often handled elsewhere      | What SQL is good at                  |
| Pointing at one nested item          | Awkward: "question 3 in section 2"    | Every row has its own key            |

The line between the two is also blurring. Most relational databases can now store and query JSON, and some document databases support joins. So the decision is less about which product and more about which model fits the data you have.

## In the wild

At Medpace, I worked on a site feasibility project. Before a clinical trial starts, sites (hospitals and clinics) fill in a questionnaire so the study team can check whether they can run it.

Each questionnaire belonged to a study and was split into sections. Some sections, like the principal investigator's details, were in every questionnaire. Others were specific to the study. Inside a section you'd have individual questions (text fields, checkboxes, radio buttons, dropdowns) or grouped forms, where several fields only make sense together. An address is the obvious one: line 1 on its own isn't useful. Questions could also have child questions, which could have their own children.

Here's a simplified, made-up example of the shape (not the real schema):

```json
{
  "id": "q-123",
  "studyId": "study-42",
  "sections": [
    {
      "title": "Principal investigator",
      "mandatory": true,
      "components": [
        { "type": "text", "order": 1, "label": "Full name" },
        {
          "type": "form",
          "order": 2,
          "label": "Address",
          "fields": ["line1", "line2", "city", "stateId", "countryId", "zip"]
        }
      ]
    }
  ]
}
```

So it was a tree, and its shape changed from study to study.

The team discussed SQL vs. Azure Cosmos DB. The case for Cosmos was the dynamic structure. The case for SQL was queryability: every questionnaire referenced a study, addresses referenced states and countries, and lookups like those are exactly what joins are for. Storing JSON in a SQL column also came up as a middle ground, though I don't remember why we didn't go that way.

We went with Cosmos, mainly because of the structure. Looking at it now, a lot of what DDIA describes shows up in what we built:

- **A questionnaire was one document.** Sections, questions and child questions all lived inside it, each with its order. Loading a questionnaire was one read.
- **Responses were separate documents.** One questionnaire gets responses from many sites, so embedding the answers didn't work. Each response pointed back to its questionnaire by ID. Even inside a document database, the relationship that didn't fit in the tree went back to references, the relational way.
- **Lookups stayed as IDs.** Study, state and country were stored as IDs and resolved in code. That's the "join in the application" trade-off DDIA describes, and for us it was manageable.
- **Reporting was planned separately.** We mostly read one questionnaire at a time. For reporting across sites, the plan was to process the data into a column store. I left before that was built, but it's a common way around the document model's weakness at queries across many records.

Looking back, I think it was the right call. The structure kept changing, and the lookups were simple enough to handle in code. On the JSON column, my guess in hindsight is that SQL Server's JSON support at the time was part of it. JSON was stored as plain text, and the native JSON type only became generally available in Azure SQL in 2025.

## Takeaway

Pick the model that matches how your data is shaped and how you read it. Trees you load whole fit documents. Data full of references fits tables. Most real systems end up with both.