---
tags:
  - assignment_deliverable
  - assignment_3
fileType: Assignment_Deliverable
assignmentNumber: 3
name: Current State Business Requirements
identifier: ADV
count: 2
dateDeadline:
teamMembers:
relatedAssignmentPlan: "[[Assignment_Plans/ASP3-Current_State_Business_Requirements|ASP3-Current_State_Business_Requirements]]"
---

> [!error] Remove this notice and all italicized instructions in the file
> *Update the information you were able to identify in [[ADV2-Risk_Analysis_and_Phase_Document]]*
# 1 Business Need
## 1.1 Background and Problem Statements
*Update the background and problem statements so they focus on establishing a clear context around specific stakeholders with a specific need who could benefit from increased value provided by a custom-designed solution.*

## 1.2 Objectives
*Update the objectives so they provide specific outcomes which can be quantified, but only include the specific objectives you wish to focus on moving forward. Add the tag `#assignment_3` to Objectives files you wish to include. Up to 5 files with the tags `#objective` and `#assignment_3` will automatically display below, sorted by ID ascending.*

**Purpose of the product:** *write the purpose here*

```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	description AS "Description", 
	measure AS "Measurement", 
	target AS "Target", 
	originator AS "Originator"
FROM #objective AND #assignment_3 
SORT count ASC
LIMIT 5
```
---
# 3 Project Glossary
*Your project glossary appears in this section.*
## 3.1 Project Glossary
*Add the tag `#assignment_3` to Glossary_Records files you wish to include. Up to 25 files with the tags `#glossary_record` and `#assignment_3` will automatically display below, sorted by ID ascending.*
```dataview
TABLE WITHOUT ID 
	name AS "Term",
	description AS "Definition"
FROM #glossary_record AND #assignment_3
SORT name
LIMIT 25
```
---
# 5 Work Scope and Business Use Cases
*This section identifies the scope of the work in several ways. It includes your context diagram, a list of business events, a list of business use cases, and the business use case scenarios. It also includes any diagrams such as activity diagrams you drew to illustrate the business use cases.*
## 5.1 Context Diagram
*The diagram should document the full context of the work. Ctrl + click on the diagram below to open and modify the diagram appropriately. If you need to replace this file, use ![[]] notation to embed your replacement file, with the name of the file between the brackets.*
![[CXT1-Context_Diagram|692]]
## 5.2 Business Event List
*Paste your numbered business event list here. Include all the events that can be derived from the context diagram. Add the tag `#assignment_3` to Business Event files you wish to include. Up to 10 files with the tags `#business_event` and `#assignment_3` will automatically display below, sorted by ID ascending.*
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	actor + " " + verb + " " + noun AS "Business Event", 
	inputs AS "Inputs",
	outputs AS "Outputs"
FROM #business_event AND #assignment_3 
SORT count ASC
LIMIT 10
```
## 5.3 Business Use Case List
*Create a numbered list of as-is business use cases and put it here. Include all the use cases required to respond to the events listed in section 5.2. Add the tag `#assignment_3` to Business Use Case files you wish to include. Up to 10 files with the tags `#business_use_case` and `#assignment_3` will automatically display below, sorted by ID ascending.*
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	name AS "Business Requirement", 
	actor AS "Actor"
FROM #business_use_case AND #assignment_3 
SORT count ASC
LIMIT 10
```
## 5.4 Business Use Case Scenarios
*Your instructor will select a subset of as-is business use cases for you to detail. Embed the relevant Business Use Case files below in numerical order by ID. Use ![[]] notation to embed files, with the name of the file between the brackets.)*
