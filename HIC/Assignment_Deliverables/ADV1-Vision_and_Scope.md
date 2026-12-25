---
tags:
  - assignment_deliverable
  - assignment_1
fileType: Assignment_Deliverable
assignmentNumber: 1
name: Vision and Scope
identifier: ADV
count: 1
dateDeadline:
teamMembers:
relatedAssignmentPlan: "[[Assignment_Plans/ASP1-Vision_and_Scope|ASP1-Vision_and_Scope]]"
---

> [!error] Remove this notice and all italicized instructions in the file
# 1 Business Need
## 1.1 Background and Problem Statements
*Provide a general description of the history or situation that leads to the recognition that this product (or change) is necessary. Avoid describing the history of the organization. Instead, focus on the relevant events that caused the organization to decide to make a change.*

*Describe the problems stakeholders currently encounter that require solutions. Describe the needs of typical stakeholders, including needs that are not yet met by existing systems.  Be sure to address problems encountered by all key stakeholders. Avoid discussion of potential solutions. To add impact to this discussion, explain the negative consequences that are caused by the problems*

## 1.2 Objectives
*First, provide a concise, general statement of the purpose of the product. Next, capture Objectives files where you describe the important business objectives of the product in a way that is quantitative and measurable. Up to 5 Objectives files with the tags `#objective` and `#assignment_1` will automatically display below, sorted by ID ascending.*

*This section should focus on the value provided to the business. Be careful to address all of the key problems described in the Problem Statement. Establish a way to measure each objective, provide a target measurement that must be met to declare that the objective has been successfully achieved, and link the stakeholder who surfaced the objective.*

**Purpose of the product:** *write the purpose here*

```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	description AS "Description", 
	measure AS "Measurement", 
	target AS "Target", 
	originator AS "Originator"
FROM #objective AND #assignment_1 
SORT count ASC
LIMIT 5
```
