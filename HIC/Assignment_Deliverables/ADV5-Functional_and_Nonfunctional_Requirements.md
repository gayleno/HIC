---
tags:
  - assignment_deliverable
  - assignment_5
fileType: Assignment_Deliverable
assignmentNumber: 4
name: Functional and Nonfunctional Requirements
identifier: ADV
count: 2
dateDeadline:
teamMembers:
relatedAssignmentPlan: "[[Assignment_Plans/ASP5-Functional_and_Nonfunctional_Requirements|ASP5-Functional_and_Nonfunctional_Requirements]]"
---

> [!error] Remove this notice and all italicized instructions in the file
> *Update the information you were able to identify in [[ADV4-Future_State_Business_and_Product_Requirements]]*
# 1 Business Need
## 1.1 Background and Problem Statements
*Update the background and problem statements so they focus on establishing a clear context around specific stakeholders with a specific need who could benefit from increased value provided by a custom-designed solution.*

## 1.2 Objectives
*Update the objectives so they provide specific outcomes which can be quantified, but only include the specific objectives you wish to focus on moving forward. Add the tag `#assignment_5` to Objectives files you wish to include. Up to 5 files with the tags `#objective` and `#assignment_5` will automatically display below, sorted by ID ascending.*

**Purpose of the product:** *write the purpose here*

```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	description AS "Description", 
	measure AS "Measurement", 
	target AS "Target", 
	originator AS "Originator"
FROM #objective AND #assignment_5
SORT count ASC
LIMIT 5
```

---
# 2 Mandated Constraints
*Constraints are requirements imposed on the project from outside of the project. Here, we categorize them to be sure we haven’t missed any of them. Constraints are uniquely identified.*
## 2.1 Solution Constraints
*Describe any design decisions that mandate how the final product must look or perform. Add the tag `#assignment_5` to Constraints files you wish to include. Up to 3 Constraints files with the tags `#solution_constraint` and `#assignment_5` will automatically display in each relevant category below, sorted by identifier ascending.*
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	description AS "Constraint", 
	originator AS "Originator"
FROM #assignment_5 AND #solution_constraint
SORT count ASC
LIMIT 3
```
## 2.2 Implementation Environment of the Current System
*If the project is constrained to operate on existing technology, identify that constraint here. Physical constraints imposed by the environment can also be included here. Add the tag `#assignment_5` to Constraints files you wish to include. Up to 3 Constraints files with the tags `#implementation_constraint` and `#assignment_5` will automatically display in each relevant category below, sorted by identifier ascending.*
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	description AS "Constraint", 
	originator AS "Originator"
FROM #assignment_5 AND #implementation_constraint
SORT count ASC
LIMIT 3
```
## 2.3 Schedule Constraints
*Specify the time allowed to build the product and the degree of freedom allowed in the schedule. Add the tag `#assignment_5` to Constraints files you wish to include. Up to 3 Constraints files with the tags `#schedule_constraint` and `#assignment_5` will automatically display in each relevant category below, sorted by identifier ascending.*
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	description AS "Constraint", 
	originator AS "Originator"
FROM #assignment_5 AND #schedule_constraint
SORT count ASC
LIMIT 3
```
## 2.4 Budget Constraints
*Identify the resources allowable for the project, and any degree of freedom allowed. Add the tag `#assignment_5` to Constraints files you wish to include. Up to 3 Constraints files with the tags `#budget_constraint` and `#assignment_5` will automatically display in each relevant category below, sorted by identifier ascending.*
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	description AS "Constraint", 
	originator AS "Originator"
FROM #assignment_5 AND #budget_constraint
SORT count ASC
LIMIT 3
```

---
# 3 Project Glossary
*Your project glossary appears in this section.*
## 3.1 Project Glossary
*Add the tag `#assignment_5` to Glossary Records files you wish to include. Up to 25 files with the tags `#glossary_record` and `#assignment_5` will automatically display below, sorted by name ascending.*
```dataview
TABLE WITHOUT ID 
	name AS "Term",
	description AS "Definition"
FROM #glossary_record AND #assignment_5
SORT name
LIMIT 25
```
## 3.2 Data Dictionary
*Add the tag `#assignment_5` to Data Dictionary Records files you wish to include. Files with the tags `#data_dictionary_record` and `#assignment_5` will automatically display below, sorted by name ascending.*
```dataview
TABLE WITHOUT ID 
	name AS "Term",
	description AS "Definition"
FROM #data_dictionary_record AND #assignment_5
SORT name
LIMIT 25
```

---
# 4 Business Rules
*Add any business rules that surfaced during your requirements elicitation activities. Apply Ross’s five tests to each rule to ensure that it is actually a business rule and not something else (such as a constraint or a piece of advice).*
## 4.1 Business Rules

```dataview
 TABLE WITHOUT ID 
 	identifier + count AS "ID", 
 	description AS "Definition"
 FROM #business_rule AND #assignment_5
 SORT name
 LIMIT 10
```

---
# 5 Work Scope and Business Use Cases
*This section identifies the scope of the work in several ways. It includes your context diagram, a list of business events, a list of business use cases, and the business use case scenarios. It also includes any diagrams such as activity diagrams you drew to illustrate the business use cases.*
## 5.1 Context Diagram
*The diagram should document the full context of the work. Ctrl + click on the diagram below to open and modify the diagram appropriately. If you need to replace this file, use ![[]] notation to embed your replacement file, with the name of the file between the brackets.*
![[CXT1-Context_Diagram|692]]
## 5.2 Business Event List
*Paste your numbered business event list here. Include all the events that can be derived from the context diagram. Add the tag `#assignment_5` to Business Event files you wish to include. Up to 10 files with the tags `#business_event` and `#assignment_5` will automatically display below, sorted by name ascending.**
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	actor + " " + verb + " " + noun AS "Business Event", 
	inputs AS "Inputs",
	outputs AS "Outputs"
FROM #business_event AND #assignment_5 
SORT count ASC
LIMIT 10
```
## 5.3 Business Use Case List
*Include all the use cases required to respond to the events listed in section 5.2. Add the tag `#assignment_5` to Business Use Case files you wish to include. Up to 10 files with the tags `#business_use_case` and `#assignment_5` will automatically display below, sorted by name ascending.*
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	name AS "Business Requirement", 
	actor AS "Actor"
FROM #business_use_case AND #assignment_5
SORT count ASC
LIMIT 10
```
## 5.4 Business Use Case Scenarios
*Your instructor will select a subset of as-is business use cases for you to detail. Embed the relevant Business Use Case files below in numerical order by ID. Use ![[]] notation to embed files, with the name of the file between the brackets.)*





---
# 6 Product Scope and Product Use Cases
*This section identifies the scope of the product in several ways. It includes a number of sections which should be updated from [[ADV2-Risk_Analysis_and_Phase_Document]], including the Scope and Limitations section and your product use case diagram. Additionally, a list of product use cases and specifically identified product use case narratives are included.*
## 6.1 Scope and Limitations
*Update the Scope, Exclusions, and Limitations from [[ADV2-Risk_Analysis_and_Phase_Document]], and include them here.*
### 6.1.1 Scope
*Update your scope statement from [[ADV2-Risk_Analysis_and_Phase_Document]], if necessary, then include it here.*
### 6.1.2 Limitations
*Add the tag `#assignment_5` to Limitations files you wish to include. Up to 5 files with the tags `#limitation` and `#assignment_5` will automatically display below, sorted by ID ascending.*
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	name AS "Limitation", 
	originator AS "Originator",
	relatedPUC AS "Product Use Case"
FROM #limitation AND #assignment_5
SORT count ASC
LIMIT 5
```
### 6.1.3 Exclusions
*Add the tag `#assignment_5` to Exclusions files you wish to include. Up to 5 files with the tags `#exclusion` and `#assignment_5` will automatically display below, sorted by ID ascending.*
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	name AS "Exclusion", 
	originator AS "Originator",
	relatedPUC AS "Product Use Case"
FROM #exclusion AND #assignment_5
SORT count ASC
LIMIT 5
```
## 6.2 Product Use Case Diagram
*The diagram should document the full scope of the work. Ctrl + click on the diagram below to open and modify the diagram appropriately. If you need to replace this file, use ![[]] notation to embed your replacement file, with the name of the file between the brackets.*
![[CXT1-Context_Diagram|692]]
## 6.3 Product Use Case List
*Include all the use cases listed in the product use case diagram. Add the tag `#assignment_5` to Product Use Case files you wish to include. Up to 10 files with the tags `#product_use_case` and `#assignment_5` will automatically display below, sorted by name ascending.*
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	name AS "Product Requirement", 
	actor AS "Actor"
FROM #business_use_case AND #assignment_5
SORT count ASC
LIMIT 10
```
## 6.4 Product Use Case Scenarios
*Your instructor will select a subset of to-be-developed Product Use Cases for you to detail. Embed the relevant Product Use Case files below in numerical order by ID. Use ![[]] notation to embed files, with the name of the file between the brackets.)*


---
# 7 Project Requirements
*This section identifies both the functional and nonfunctional requirements for the project.*
## 7.1 Functional Requirements
*Add the tag `#assignment_5` to Functional_Requirements files you wish to include. Up to 10 files with the tags `#functional_requirement` and `#assignment_5` will automatically display below, sorted by ID ascending.*
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	description AS "Description and Fit Criteria",
	relatedPUC.identifer + relatedPUC.count AS "PUC",
	priority AS "Priority",
	originator AS "Originator"
FROM #functional_requirement AND #assignment_5
SORT count ASC
LIMIT 10
```
## 7.2 Nonfunctional Requirements
*Nonfunctional requirements identify how the system operates, accounting for things like usability, performance, and compliance.*
### 7.2.1 Look and Feel Requirements
*Add the tag `#assignment_5` to Nonfunctional_Requirements files you wish to include. Up to 3 files with the tags `#look_and_feel` and `#assignment_5` will automatically display below, sorted by ID ascending.*
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	description AS "Description and Fit Criteria",
	relatedPUC.identifer + relatedPUC.count AS "PUC",
	priority AS "Priority",
	originator AS "Originator"
FROM #look_and_feel AND #assignment_5
SORT count ASC
LIMIT 3
```
### 7.2.2 Usability and Humanity Requirements
*Add the tag `#assignment_5` to Nonfunctional_Requirements files you wish to include. Up to 3 files with the tags `#usability_and_humanity` and `#assignment_5` will automatically display below, sorted by ID ascending.*
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	description AS "Description and Fit Criteria",
	relatedPUC.identifer + relatedPUC.count AS "PUC",
	priority AS "Priority",
	originator AS "Originator"
FROM #usability_and_humanity AND #assignment_5
SORT count ASC
LIMIT 3
```
### 7.2.3 Performance Requirements
*Add the tag `#assignment_5` to Nonfunctional_Requirements files you wish to include. Up to 3 files with the tags `#performance` and `#assignment_5` will automatically display below, sorted by ID ascending.*
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	description AS "Description and Fit Criteria",
	relatedPUC.identifer + relatedPUC.count AS "PUC",
	priority AS "Priority",
	originator AS "Originator"
FROM #performance AND #assignment_5
SORT count ASC
LIMIT 3
```
### 7.2.4 Operational Requirements
*Add the tag `#assignment_5` to Nonfunctional_Requirements files you wish to include. Up to 3 files with the tags `#operational` and `#assignment_5` will automatically display below, sorted by ID ascending.*
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	description AS "Description and Fit Criteria",
	relatedPUC.identifer + relatedPUC.count AS "PUC",
	priority AS "Priority",
	originator AS "Originator"
FROM #performance AND #assignment_5
SORT count ASC
LIMIT 3
```
### 7.2.5 Maintainability Requirements
*Add the tag `#assignment_5` to Nonfunctional_Requirements files you wish to include. Up to 3 files with the tags `#maintainability` and `#assignment_5` will automatically display below, sorted by ID ascending.*
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	description AS "Description and Fit Criteria",
	relatedPUC.identifer + relatedPUC.count AS "PUC",
	priority AS "Priority",
	originator AS "Originator"
FROM #maintainability AND #assignment_5
SORT count ASC
LIMIT 3
```
### 7.2.6 Security Requirements
*Add the tag `#assignment_5` to Nonfunctional_Requirements files you wish to include. Up to 3 files with the tags `#security` and `#assignment_5` will automatically display below, sorted by ID ascending.*
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	description AS "Description and Fit Criteria",
	relatedPUC.identifer + relatedPUC.count AS "PUC",
	priority AS "Priority",
	originator AS "Originator"
FROM #security AND #assignment_5
SORT count ASC
LIMIT 3
```
### 7.2.7 Cultural and Political Requirements
*Add the tag `#assignment_5` to Nonfunctional_Requirements files you wish to include. Up to 3 files with the tags `#cultural_and_political` and `#assignment_5` will automatically display below, sorted by ID ascending.*
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	description AS "Description and Fit Criteria",
	relatedPUC.identifer + relatedPUC.count AS "PUC",
	priority AS "Priority",
	originator AS "Originator"
FROM #cultural_and_political AND #assignment_5
SORT count ASC
LIMIT 3
```
### 7.2.8 Legal Requirements
*Add the tag `#assignment_5` to Nonfunctional_Requirements files you wish to include. Up to 3 files with the tags `#legal` and `#assignment_5` will automatically display below, sorted by ID ascending.*
```dataview
TABLE WITHOUT ID 
	identifier + count AS "ID", 
	description AS "Description and Fit Criteria",
	relatedPUC.identifer + relatedPUC.count AS "PUC",
	priority AS "Priority",
	originator AS "Originator"
FROM #legal AND #assignment_5
SORT count ASC
LIMIT 3
```
