<%*
<!-- modify these two fields as required -->
const fileType = "Business_Use_Case";
const identifier = "BUC"

const quickAddApi = app.plugins.plugins.quickadd.api;

console.log(`fileType is ${fileType}`);
const fileTypePlural = fileType + "s";
console.log(`fileTypePlural is ${fileTypePlural}`);
const fileTypeWords = fileType.replaceAll("_", " ");
console.log(`fileTypeWords are ${fileTypeWords}`);
const fileTypePluralWords = fileTypePlural.replaceAll("_", " ");
console.log(`fileTypePluralWords are ${fileTypePluralWords}`);

const files = app.vault.getMarkdownFiles()
	.filter((file) => file.path.startsWith(`${fileTypePlural}`))
console.log(`files:`, files)
let basenames = [];
files.forEach((file) => {basenames.push(file.basename)});
console.log(`${fileType} basenames:`, basenames)
let filenames = [];
basenames.forEach((file) => {filenames.push(file.replace(/[A-Z][A-Z][A-Z]\d*[-]/, ""))});
console.log(`${fileType} filenames:`, filenames);
let names = [];
filenames.forEach((file) => { if (file != "Untitled") {names.push(file.replace("_", " "))}});
console.log(`${fileType} names:`, names)
<!-- get path of intended folder for storing note -->

const folder = app.vault.getFolderByPath(`${fileTypePlural}`);
console.log(`Folder is: ${folder}`)
const folderPath = folder.path;
console.log(`FolderPath is: ${folderPath}`);

const beventFiles = app.vault.getMarkdownFiles()
	.filter((file) => file.path.startsWith(`Business_Events`))
console.log(`beventFiles:`, beventFiles)
let beventBasenames = [];
beventFiles.forEach((file) => {beventBasenames.push(file.basename)});
console.log(`Bevent basenames:`, beventBasenames)

const stakeholderFiles = app.vault.getMarkdownFiles()
	.filter((file) => file.path.startsWith("Stakeholders"))
console.log(stakeholderFiles)
let stakeholderBasenames = [];
stakeholderFiles.forEach((file) => {stakeholderBasenames.push(file.basename)});
console.log("Stakeholder basenames", stakeholderBasenames)

<!-- get information to generate file name and count number of files in relevant folder -->
const inputs = await quickAddApi.requestInputs([
	{id:`verb`, label:`Single Verb`, type:"text", placeholder:"e.g. Receiving"},
	{id:`noun`, label:`Noun or Adjective Noun`, type:"text", placeholder:"e.g. Orders or Verified Orders"},
	{id:`related_bevent`, label:`Related Business Event`, type:"suggester", options: beventBasenames, allowCustomInput: false},
	{id:`description`, label:`Description`, type:"textarea", placeholder:`Describe the ${fileTypeWords} specifically, but concisely.` },
	{id:`trigger`, label:`Trigger`, type:"textarea", placeholder:`The data or request for service that arrives from an external source and triggers a response from the work The trigger may be the arrival of data from an adjacent system, or the arrival of the temporal condition that causes the use case to activate` },
	{id:`preconditions`, label:`Preconditions`, type:"textarea", placeholder:`Any conditions that must exist before the use case is valid` },
	{id:`interested_stakeholders`, label:`Interested Stakeholders`, type:"suggester", description: `Stakeholders who care about what happens in this piece of the work.`, options: stakeholderBasenames, suggesterConfig: {allowCustomInput: false, multiSelect: true, returnArray: true}},
	{id:`active_stakeholders`, label:`Active Stakeholders`, type:"suggester", description: `Real people in roles who engage with this piece of the work.`, options: stakeholderBasenames, suggesterConfig: {allowCustomInput: false, multiSelect: true, returnArray: true}},
	{id:`outcome`, label:`Outcome`, type:"textarea", placeholder:`Describe the intended outcome specifically, but concisely.` },
	{id:`outstanding_issues`, label:`Outstanding Issues`, type:"textarea", placeholder:`Any issues that must be resolved to gain a clearer picture of the use case scenario` }
],{
title: `Capture ${fileTypeWords}`,
description: `Enter details, then view the file in the ${fileTypePluralWords} folder.`
});

const normalSteps = await quickAddApi.requestInputs([
	{id:`normalCaseStep1`, label:`Step 1`, type:"text", placeholder:"Add a single action here."},
	{id:`normalCaseStep2`, label:`Step 2`, type:"text", placeholder:"Add a single action here."},
	{id:`normalCaseStep3`, label:`Step 3`, type:"text", placeholder:"Add a single action here."},
	{id:`normalCaseStep4`, label:`Step 4`, type:"text", placeholder:"Add a single action here."},
	{id:`normalCaseStep5`, label:`Step 5`, type:"text", placeholder:"Add a single action here."},
	{id:`normalCaseStep6`, label:`Step 6`, type:"text", placeholder:"Add a single action here."},
	{id:`normalCaseStep7`, label:`Step 7`, type:"text", placeholder:"Add a single action here."},
	{id:`normalCaseStep8`, label:`Step 8`, type:"text", placeholder:"Add a single action here."},
	{id:`normalCaseStep9`, label:`Step 9`, type:"text", placeholder:"Add a single action here."},
	{id:`normalCaseStep10`, label:`Step 10`, type:"text", placeholder:"Add a single action here."},
],{
title: `Capture Normal Case Steps`,
description: `There should be between 3 and 10 normal case steps, written in plain English without technical language.`
});

let name = inputs.verb + "_" + inputs.noun
filename = name.replaceAll(" ","_").toString();

let count = await tp.user.incrementCount(folderPath);
console.log(`original count is ${count}`);
let newCount = count + 1;
let countCheck = "FAIL";
if (newCount == 0) {newCount++};

<!-- attempt to rename/relocate file to appropriate folder and account for potential file deletions or missing files - CURRENT ISSUE: if most recent file is deleted, no way to know -->
do {
try {
console.log(`count is ${count} and newCount is ${newCount}`);
await tp.file.move(`${fileTypePlural}/${identifier}${newCount}-${filename}`);
countCheck = "PASS"
} catch (error) {
newCount++
}
} while (countCheck != "PASS");
console.log("countCheck passed");
let tags = [];
tags.push(fileType.toLowerCase())
console.log("tags pushed");
let aliases = [];
aliases.push(name)
aliases.push(name.replaceAll("_", " "));
aliases.push(identifier + newCount);
aliases.push(identifier + newCount + " - " + name.replaceAll("_", " "));
console.log("aliases pushed");
let activeStakeholders = [];
inputs.active_stakeholders.forEach((file) => activeStakeholders.push(`[[${file}]]`));
console.log(activeStakeholders);
let interestedStakeholders = [];
inputs.interested_stakeholders.forEach((file) => interestedStakeholders.push(`[[${file}]]`));
console.log(interestedStakeholders);
let relatedBevent = "";
if (inputs.related_bevent.length > 0) {
relatedBevent = `[[${inputs.related_bevent}]]`
console.log(relatedBevent);
};

tR += 
`# ${identifier}${newCount} - ${name}
---
**Business Event**: ${relatedBevent}

---
**Description**: ${inputs.description}

---
**Trigger**: ${inputs.trigger}

---
**Preconditions**: ${inputs.preconditions}

---
**Interested Stakeholders**: ${interestedStakeholders}

---
**Active Stakeholders**: ${activeStakeholders}

---
**Outcome**: ${inputs.outcome}

---
**Outstanding Issues**: ${inputs.outstanding_issues}

---
> [!success] ## Normal Case Steps
> 1. ${normalSteps.normalCaseStep1}
> 2. ${normalSteps.normalCaseStep2}
> 3. ${normalSteps.normalCaseStep3}
`
let stepCount = 4;
let normalStep4;
console.log(normalSteps.normalCaseStep4.length);
if (normalSteps.normalCaseStep4.length > 0) {
normalStep4 = `> ${stepCount}. ${normalSteps.normalCaseStep4}\n`;
tR += normalStep4;
};

stepCount = 5;
let normalStep5
if (normalSteps.normalCaseStep5.length > 0) {
normalStep5 = `> ${stepCount}. ${normalSteps.normalCaseStep5}\n`;
tR += normalStep5;
};


stepCount = 6;
let normalStep6;
if (normalSteps.normalCaseStep6.length > 0) {
normalStep6 = `> ${stepCount}. ${normalSteps.normalCaseStep6}\n`;
tR += normalStep6;
};

stepCount = 7;
let normalStep7;
if (normalSteps.normalCaseStep7.length > 0) {
normalStep7 = `> ${stepCount}. ${normalSteps.normalCaseStep7}\n`;
tR += normalStep7;
};

stepCount = 8;
let normalStep8;
if (normalSteps.normalCaseStep8.length > 0) {
normalStep8 = `> ${stepCount}. ${normalSteps.normalCaseStep8}\n`;
tR += normalStep8;
};

stepCount = 9;
let normalStep9;
if (normalSteps.normalCaseStep9.length > 0) {
normalStep9 = `> ${stepCount}. ${normalSteps.normalCaseStep9}\n`;
tR += normalStep9;
};

stepCount = 10;
let normalStep10;
if (normalSteps.normalCaseStep10.length > 0) {
normalStep10 = `> ${stepCount}. ${normalSteps.normalCaseStep10}\n`;
tR += normalStep10;
};

tR +=`---
> [!caution] ## Alternative Steps
> *Add Alternative Steps throughout the flow of normal case steps, as they occur.*
---
> [!error] ## Exception Steps
> *Include Exception Steps to handle undesired outcomes.*
`;

<!-- update metadata properties -->
tp.hooks.on_all_templates_executed(async () => {
    const file = tp.file.find_tfile(tp.file.path(true));
    await tp.app.fileManager.processFrontMatter(file, (frontmatter) => {
 	   frontmatter["fileType"] = fileType;
 	   frontmatter["identifier"] = identifier;
        frontmatter["count"] = newCount;
 	   frontmatter["name"] = name;
 	   frontmatter["relatedBevent"] = relatedBevent;
 	   frontmatter["description"] = inputs.description;
 	   frontmatter["trigger"] = inputs.trigger;
 	   frontmatter["preconditions"] = inputs.preconditions;
 	   frontmatter["interestedStakeholders"] = interestedStakeholders;
 	   frontmatter["activeStakeholders"] = activeStakeholders;
        frontmatter["tags"] = tags;
        frontmatter["aliases"] = aliases;
    });
});
-%>