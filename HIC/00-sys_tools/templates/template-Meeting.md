
> [!important] Add tags for each relevant concept that came up in this meeting
<%*
<!-- modify these two fields as required -->
const fileType = "Meeting";
const identifier = "MTG"

const quickAddApi = app.plugins.plugins.quickadd.api;

console.log(`fileType is ${fileType}`);
const fileTypePlural = fileType + "s";
console.log(`fileTypePlural is ${fileTypePlural}`);
const fileTypeWords = fileType.replace("_", " ");
console.log(`fileTypeWords are ${fileTypeWords}`);
const fileTypePluralWords = fileTypePlural.replace("_", " ");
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
filenames.forEach((file) => {names.push(file.replace("_", " "))});
console.log(`${fileType} names:`, names)
<!-- get path of intended folder for storing note -->

const folder = app.vault.getFolderByPath(`${fileTypePlural}`);
console.log(`Folder is: ${folder}`)
const folderPath = folder.path;
console.log(`FolderPath is: ${folderPath}`);

const bucFiles = app.vault.getMarkdownFiles()
	.filter((file) => file.path.startsWith(`Business_Use_Cases`))
console.log(`bucFiles:`, bucFiles)
let bucBasenames = [];
bucFiles.forEach((file) => {bucBasenames.push(file.basename)});
console.log(`BUC basenames:`, bucBasenames)

const pucFiles = app.vault.getMarkdownFiles()
	.filter((file) => file.path.startsWith(`Product_Use_Cases`))
console.log(`pucFiles:`, pucFiles)
let pucBasenames = [];
pucFiles.forEach((file) => {pucBasenames.push(file.basename)});
console.log(`PUC basenames:`, pucBasenames)

const stakeholderFiles = app.vault.getMarkdownFiles()
	.filter((file) => file.path.startsWith("Stakeholders"))
console.log(stakeholderFiles)
let stakeholderBasenames = [];
stakeholderFiles.forEach((file) => {stakeholderBasenames.push(file.basename)});
console.log("Stakeholder basenames", stakeholderBasenames)

<!-- get information to generate file name and count number of files in relevant folder -->
const inputs = await quickAddApi.requestInputs([
	{id:`date`, label:`Date`, type:"date", defaultValue: "today"},
	{id:`description`, label:`Description`, type:"textarea", placeholder:`Describe the ${fileTypeWords} specifically, but concisely.` },
	{id:`stakeholders`, label:`Stakeholders in attendance`, type:"suggester", options: stakeholderBasenames, suggesterConfig: {multiSelect: true, returnArray: true}, allowCustomInput: false},
	{id:`related_buc`, label:`Related Business Use Case`, type:"suggester", options: bucBasenames, suggesterConfig: {multiSelect: true, returnArray: true}, allowCustomInput: false},
	{id:`related_puc`, label:`Related Product Use Case`, type:"suggester", options: pucBasenames, suggesterConfig: {multiSelect: true, returnArray: true}, allowCustomInput: false}
],{
title: `Capture ${fileTypeWords}`,
description: `Enter details, then view the file in the ${fileTypePluralWords} folder.`
});
filename = inputs.date.replaceAll("-","_").toString();
filename = filename.replace(/[@][d][a][t][e][:]/, "")
console.log(`filename is ${filename}`);

let count = await tp.user.incrementCount(folderPath);
console.log(`original count is ${count}`);
let newCount = count + 1;
let countCheck = "FAIL";
let countCounter = 0
if (newCount == 0) {newCount++};

<!-- attempt to rename/relocate file to appropriate folder and account for potential file deletions or missing files - CURRENT ISSUE: if most recent file is deleted, no way to know -->
do {
try {
console.log(`meeting newCount is ${newCount}`);
await tp.file.move(`${fileTypePlural}/${identifier}${newCount}-${filename}`);
countCheck = "PASS"
} catch (error) {
console.log("Move failed, name taken or folder missing");
newCount++;
countCounter++;
}
} while (countCheck != "PASS" && countCounter < 3)
let tags = [];
tags.push(fileType.toLowerCase())

let aliases = [];
aliases.push(inputs.name);
aliases.push(identifier + newCount);

let selectedBucs = [];
inputs.related_buc.forEach((file) => selectedBucs.push(`[[${file}]]`));

let selectedPucs = [];
inputs.related_puc.forEach((file) => selectedPucs.push(`[[${file}]]`));


let selectedStakeLinks = [];
inputs.stakeholders.forEach((file) => selectedStakeLinks.push(`[[${file}]]`));

<!-- update metadata properties -->
tp.hooks.on_all_templates_executed(async () => {
    const file = tp.file.find_tfile(tp.file.path(true));
    await tp.app.fileManager.processFrontMatter(file, (frontmatter) => {
        frontmatter["file-type"] = fileType;
        frontmatter["date"] = inputs.date;
        frontmatter["description"] = inputs.description
        frontmatter["identifier"] = identifier;
        frontmatter["count"] = newCount;
        frontmatter["tags"] = tags;
        frontmatter["aliases"] = aliases;
        frontmatter["related-buc"] = selectedBucs;
        frontmatter["related-puc"] = selectedPucs;
        frontmatter["stakeholder"] = selectedStakeLinks;
    });
});
-%>
