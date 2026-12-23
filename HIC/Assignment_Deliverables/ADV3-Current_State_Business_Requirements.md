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
# 1 Business Need
## 1.1 Background and Problem Statements
*Update the information you were able to identify in [[ADV2-Risk_Analysis_and_Phase_Document]], so that it is concise and focused on making the impacts meaningful.*
## 1.2 Objectives
*Update the objectives so they provide specific outcomes which can be quantified, but only include the specific objectives you wish to focus on moving forward. Add the tag `#assignment_3` to Objectives files you wish to include. Files with the tags `#objective` and `#assignment_3` will automatically be added below.*

**Purpose of the product:** 

```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	description AS "Description", 
	measure AS "Measurement", 
	target AS "Target", 
	originator AS "Originator"
FROM #objective AND #assignment_3 
SORT count ASC
LIMIT 10
```
# 3 Project Glossary
*Your project glossary appears in this section.*
## 3.1 Project Glossary
```dataview
TABLE WITHOUT ID 
	name AS "Term",
	description AS "Definition"
FROM #glossary_record 
SORT name
LIMIT 25
```
# 5 Work Scope and Business Use Cases
*This section identifies the scope of the work in several ways. It includes your context diagram, a list of business events, a list of business use cases, and the business use case scenarios. It also includes any diagrams such as activity diagrams you drew to illustrate the business use cases.*
## 5.1 Context Diagram
*The diagram should document the full context of the work*
![[CXT1-Context_Diagram]]
## 5.2 Business Event List
*Paste your numbered business event list here. Include all the events that can be derived from the context diagram.*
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
*Create a numbered list of as-is business use cases and put it here. Include all the use cases required to respond to the events listed in section 5.2*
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
*Your instructor will select a subset of as-is business use cases for you to detail. Embed the relevant Business Use Case files below in numerical order by ID.)*
