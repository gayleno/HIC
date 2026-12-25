<%*
<!-- modify these two fields as required -->
const fileType = "Product_Use_Case";
const identifier = "PUC"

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
	{id:`actors`, label:`Actor`, type:"suggester", description: `People, organizations, or systems that have a direct interface with the use case.`, options: stakeholderBasenames, suggesterConfig: {allowCustomInput: false, multiSelect: true, returnArray: true}},
	{id:`outcome`, label:`Outcome`, type:"textarea", placeholder:`Describe the intended outcome specifically, but concisely.` },
	{id:`outstanding_issues`, label:`Outstanding Issues`, type:"textarea", placeholder:`Any issues that must be resolved to gain a clearer picture of the use case scenario` }
],{
title: `Capture ${fileTypeWords}`,
description: `Enter details, then view the file in the ${fileTypePluralWords} folder.`
});

const normalSteps = await quickAddApi.requestInputs([
	{id:`step1Type`, label:`Step 1 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep1`, label:`Step 1 Description`, type:"text", placeholder:"Add a single action here."},
	{id:`step2Type`, label:`Step 2 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep2`, label:`Step 2 Description`, type:"text", placeholder:"Add a single action here."},
	{id:`step3Type`, label:`Step 3 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep3`, label:`Step 3 Description`, type:"text", placeholder:"Add a single action here."},
	{id:`step4Type`, label:`Step 4 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep4`, label:`Step 4 Description`, type:"text", placeholder:"Add a single action here."},
	{id:`step5Type`, label:`Step 5 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep5`, label:`Step 5 Description`, type:"text", placeholder:"Add a single action here."},
	{id:`step6Type`, label:`Step 6 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep6`, label:`Step 6 Description`, type:"text", placeholder:"Add a single action here."},
	{id:`step7Type`, label:`Step 7 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep7`, label:`Step 7 Description`, type:"text", placeholder:"Add a single action here."},
	{id:`step8Type`, label:`Step 8 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep8`, label:`Step 8 Description`, type:"text", placeholder:"Add a single action here."},
	{id:`step9Type`, label:`Step 9 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep9`, label:`Step 9 Description`, type:"text", placeholder:"Add a single action here."},
	{id:`step10Type`, label:`Step 10 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep10`, label:`Step 10 Description`, type:"text", placeholder:"Add a single action here."},
	{id:`step11Type`, label:`Step 11 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep11`, label:`Step 11 Description`, type:"text", placeholder:"Add a single action here."},
	{id:`step12Type`, label:`Step 12 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep12`, label:`Step 12 Description`, type:"text", placeholder:"Add a single action here."},
	{id:`step13Type`, label:`Step 13 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep13`, label:`Step 13 Description`, type:"text", placeholder:"Add a single action here."},
	{id:`step14Type`, label:`Step 14 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep14`, label:`Step 14 Description`, type:"text", placeholder:"Add a single action here."},
	{id:`step15Type`, label:`Step 15 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep15`, label:`Step 15 Description`, type:"text", placeholder:"Add a single action here."},
	{id:`step16Type`, label:`Step 16 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep16`, label:`Step 16 Description`, type:"text", placeholder:"Add a single action here."},
	{id:`step17Type`, label:`Step 17 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep17`, label:`Step 17 Description`, type:"text", placeholder:"Add a single action here."},
	{id:`step18Type`, label:`Step 18 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep18`, label:`Step 18 Description`, type:"text", placeholder:"Add a single action here."},
	{id:`step19Type`, label:`Step 19 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep19`, label:`Step 19 Description`, type:"text", placeholder:"Add a single action here."},
	{id:`step20Type`, label:`Step 20 Type`, type: "dropdown", options: ["Actor", "System"], devaultValue: "Actor"},
	{id:`normalCaseStep20`, label:`Step 20 Description`, type:"text", placeholder:"Add a single action here."}
],{
title: `Capture Normal Case Steps`,
description: `List 3 - 10 actions performed by the actor, plus the steps taken by the system in response. Written in plain English without technical language. `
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
tags.push(identifier + newCount);
tags.push(fileType.toLowerCase())

let aliases = [];
aliases.push(name)
aliases.push(name.replaceAll("_", " "));
aliases.push(identifier + newCount);
aliases.push(identifier + newCount + " - " + name.replaceAll("_", " "));
let actors = [];
inputs.actors.forEach((file) => actors.push(`[[${file}]]`));
console.log(actors);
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
**Actors**: ${actors}

---
**Outcome**: ${inputs.outcome}

---
**Outstanding Issues**: ${inputs.outstanding_issues}

---
> [!success] ## Normal Case Steps
> 1. ${normalSteps.step1Type} - ${normalSteps.normalCaseStep1}
> 2. ${normalSteps.step2Type} - ${normalSteps.normalCaseStep2}
> 3. ${normalSteps.step3Type} - ${normalSteps.normalCaseStep3}
`
let stepCount = 4;
let normalStep4;
console.log(normalSteps.normalCaseStep4.length);
if (normalSteps.normalCaseStep4.length > 0) {
normalStep4 = `> ${stepCount}. ${normalSteps.step4Type} - ${normalSteps.normalCaseStep4}\n`;
tR += normalStep4;
};

stepCount = 5;
let normalStep5
if (normalSteps.normalCaseStep5.length > 0) {
normalStep5 = `> ${stepCount}. ${normalSteps.step5Type} - ${normalSteps.normalCaseStep5}\n`;
tR += normalStep5;
};


stepCount = 6;
let normalStep6;
if (normalSteps.normalCaseStep6.length > 0) {
normalStep6 = `> ${stepCount}. ${normalSteps.step6Type} - ${normalSteps.normalCaseStep6}\n`;
tR += normalStep6;
};

stepCount = 7;
let normalStep7;
if (normalSteps.normalCaseStep7.length > 0) {
normalStep7 = `> ${stepCount}. ${normalSteps.step7Type} - ${normalSteps.normalCaseStep7}\n`;
tR += normalStep7;
};

stepCount = 8;
let normalStep8;
if (normalSteps.normalCaseStep8.length > 0) {
normalStep8 = `> ${stepCount}. ${normalSteps.step8Type} - ${normalSteps.normalCaseStep8}\n`;
tR += normalStep8;
};

stepCount = 9;
let normalStep9;
if (normalSteps.normalCaseStep9.length > 0) {
normalStep9 = `> ${stepCount}. ${normalSteps.step9Type} - ${normalSteps.normalCaseStep9}\n`;
tR += normalStep9;
};

stepCount = 10;
let normalStep10;
if (normalSteps.normalCaseStep10.length > 0) {
normalStep10 = `> ${stepCount}. ${normalSteps.step10Type} - ${normalSteps.normalCaseStep10}\n`;
tR += normalStep10;
};

stepCount = 11;
let normalStep11;
console.log(normalSteps.normalCaseStep11.length);
if (normalSteps.normalCaseStep11.length > 0) {
normalStep11 = `> ${stepCount}. ${normalSteps.step11Type} - ${normalSteps.normalCaseStep11}\n`;
tR += normalStep11;
};

stepCount = 12;
let normalStep12
if (normalSteps.normalCaseStep12.length > 0) {
normalStep12 = `> ${stepCount}. ${normalSteps.step12Type} - ${normalSteps.normalCaseStep12}\n`;
tR += normalStep12;
};


stepCount = 13;
let normalStep13;
if (normalSteps.normalCaseStep13.length > 0) {
normalStep13 = `> ${stepCount}. ${normalSteps.step13Type} - ${normalSteps.normalCaseStep13}\n`;
tR += normalStep13;
};

stepCount = 14;
let normalStep14;
if (normalSteps.normalCaseStep14.length > 0) {
normalStep14 = `> ${stepCount}. ${normalSteps.step14Type} - ${normalSteps.normalCaseStep14}\n`;
tR += normalStep14;
};

stepCount = 15;
let normalStep15;
if (normalSteps.normalCaseStep15.length > 0) {
normalStep15 = `> ${stepCount}. ${normalSteps.step15Type} - ${normalSteps.normalCaseStep15}\n`;
tR += normalStep15;
};

stepCount = 16;
let normalStep16;
if (normalSteps.normalCaseStep16.length > 0) {
normalStep16 = `> ${stepCount}. ${normalSteps.step16Type} - ${normalSteps.normalCaseStep16}\n`;
tR += normalStep16;
};

stepCount = 17;
let normalStep17;
if (normalSteps.normalCaseStep17.length > 0) {
normalStep17 = `> ${stepCount}. ${normalSteps.step17Type} - ${normalSteps.normalCaseStep17}\n`;
tR += normalStep17;
};

stepCount = 18;
let normalStep18;
if (normalSteps.normalCaseStep18.length > 0) {
normalStep18 = `> ${stepCount}. ${normalSteps.step18Type} - ${normalSteps.normalCaseStep18}\n`;
tR += normalStep18;
};

stepCount = 19;
let normalStep19;
if (normalSteps.normalCaseStep19.length > 0) {
normalStep19 = `> ${stepCount}. ${normalSteps.step19Type} - ${normalSteps.normalCaseStep19}\n`;
tR += normalStep19;
};

stepCount = 20;
let normalStep20;
if (normalSteps.normalCaseStep20.length > 0) {
normalStep20 = `> ${stepCount}. ${normalSteps.step20Type} - ${normalSteps.normalCaseStep20}\n`;
tR += normalStep20;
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
 	   frontmatter["actors"] = actors;
        frontmatter["tags"] = tags;
        frontmatter["aliases"] = aliases;
    });
});
-%>