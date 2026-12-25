---
tags:
  - assignment_deliverable
  - assignment_2
fileType: Assignment_Deliverable
assignmentNumber: 2
name: Risk Analysis and Phase Document
identifier: ADV
count: 2
dateDeadline:
teamMembers:
relatedAssignmentPlan: "[[Assignment_Plans/ASP2-Risk_Analysis_and_Phase_Document|ASP2-Risk_Analysis_and_Phase_Document]]"
---

> [!error] Remove this notice and all italicized instructions in the file
> *Update the information you were able to identify in [[ADV1-Vision_and_Scope]]*
# 1 Business Need
## 1.1 Background and Problem Statements
*Update the background and problem statements so they focus on establishing a clear context around specific stakeholders with a specific need who could benefit from increased value provided by a custom-designed solution.*

## 1.2 Objectives
*Update the objectives so they provide specific outcomes which can be quantified, but only include the specific objectives you wish to focus on moving forward. Add the tag `#assignment_2` to Objectives files you wish to include. Up to 5 files with the tags `#objective` and `#assignment_2` will automatically display below, sorted by ID ascending.*

**Purpose of the product:** *write the purpose here*

```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	description AS "Description", 
	measure AS "Measurement", 
	target AS "Target", 
	originator AS "Originator"
FROM #objective AND #assignment_2 
SORT count ASC
LIMIT 5
```

## 1.3 Business Risks

*Capture the key risks to achieving the objectives described in section 1.2, using Risks files. Failure to achieve an objective is not itself a risk. Identify the situations that could **cause** the failure of the objective. Do this for each objective. For each risk, write a short description of your recommended mitigation strategy.*

*Add the tag `#assignment_2` to Risks files you wish to include. Up to 25 files with the tags `#risk` and `#assignment_2` will automatically display below, sorted by ID ascending.*

```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	description AS "Description", 
	probability AS "Prob.", 
	impact AS "Impact", 
	mitigation AS "Mitigation",
	contingency AS "Contingency"
FROM #risk AND #assignment_2 
SORT count ASC
LIMIT 25
```
---
# 2 Vision of the Solution
## 2.1 Vision Statement

*This section establishes a long-term vision for the system to be built to address the business objectives. This vision will provide the context for making decisions throughout the course of the product development life cycle. The vision should not include detailed functional requirements or project planning information*

*Write a concise vision statement that summarizes the purpose and intent of the new product and describes what the world will be like when it includes the product. The vision statement should reflect a balanced view that will satisfy the needs of diverse stakeholders as well as those of the developing organization. It may be somewhat idealistic, but it should be grounded in the realities of existing or anticipated customer markets, enterprise architectures, organizational strategic directions, and cost and resource limitations. The vision statement should explain the benefits of the new product to all relevant stakeholders.*


---
# 3 Scope and Limitations
*The project scope defines the concept and range of the proposed solution. It’s also important to define what will not be included in the product. Clarifying the scope and limitations helps to establish realistic expectations of the many stakeholders. It also provides a reference frame against which proposed features and requirements changes can be evaluated. Proposed requirements that are out of scope for the envisioned product must be rejected, unless they are so beneficial that the scope should be enlarged to accommodate them (with accompanying changes in budget, schedule, and/or resources).*
## 3.1 Scope
*Describe the intended major functions of the product. Recall the benefits the product is intended to bring to the various customer communities (i.e., review your vision statement), and in the scope section, describe the product features and quality characteristics that will enable the product to provide those benefits. But don’t describe benefits in the scope section. Doing so can muddy the scope. Avoid the temptation to include every possible feature that any potential stakeholder might conceivably want some day. Focus on those features and product characteristics that will provide the most value, at the most acceptable development cost, to the broadest community. Make sure your scope statement matches scope as depicted in the use case diagram in section 3.3*
## 3.2 Limitations and Exclusions
*Identify product features or characteristics that a stakeholder might anticipate, but which are not planned to be included in the new product. The goal of section 3.2 is to clarify the scope*
## 3.3 Product Use Case Diagram
*Put your use case diagram here. Ensure that your use case diagram matches your scope statement exactly. After all, a use case diagram is a visual depiction of scope. Ctrl + click on the diagram below to open and modify the diagram appropriately. If you need to replace this file, use ![[]] notation to embed your replacement file, with the name of the file between the brackets.*

![[UCD1-Use_Case_Diagram|692]]