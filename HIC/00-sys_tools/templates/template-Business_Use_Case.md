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
	{id:`trigger`, label:`Trigger`, type:"text", placeholder:`The data or request for service that arrives from an external source and triggers a response from the work The trigger may be the arrival of data from an adjacent system, or the arrival of the temporal condition that causes the use case to activate` },
	{id:`preconditions`, label:`Preconditions`, type:"textarea", placeholder:`Any conditions that must exist before the use case is valid` },
	{id:`interested_stakeholders`, label:`Interested Stakeholders`, type:"suggester", options: stakeholderBasenames, suggesterConfig: {allowCustomInput: false, multiSelect: true, returnArray: true}},
	{id:`active_stakeholders`, label:`Active Stakeholders`, type:"suggester", options: stakeholderBasenames, suggesterConfig: {allowCustomInput: false, multiSelect: true, returnArray: true}}
],{
title: `Capture ${fileTypeWords}`,
description: `Enter details, then view the file in the ${fileTypePluralWords} folder.`
});

filename = inputs.verb + "_" + inputs.noun
filename = filename.replaceAll(" ","_").toString();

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
} while (countCheck != "PASS")
let tags = [];
tags.push(fileType.toLowerCase())

let aliases = [];
aliases.push(inputs.verb + " " + inputs.noun)
aliases.push(identifier + newCount);


<!-- update metadata properties -->
tp.hooks.on_all_templates_executed(async () => {
    const file = tp.file.find_tfile(tp.file.path(true));
    await tp.app.fileManager.processFrontMatter(file, (frontmatter) => {
 	   frontmatter["fileType"] = fileType;
 	   frontmatter["identifier"] = identifier;
        frontmatter["count"] = newCount;
 	   frontmatter["name"] = inputs.verb + " " + inputs.noun;
 	   frontmatter["relatedBevent"] = `[[${inputs.related_bevent}]]`;
 	   frontmatter["description"] = inputs.description;
 	   frontmatter["trigger"] = inputs.trigger;
 	   frontmatter["preconditions"] = inputs.preconditions;
 	   frontmatter["interestedStakeholders"] = inputs.interested_stakeholders;
 	   frontmatter["activeStakeholders"] = inputs.active_stakeholders;
        frontmatter["tags"] = tags;
        frontmatter["aliases"] = aliases;

    });
});
-%>