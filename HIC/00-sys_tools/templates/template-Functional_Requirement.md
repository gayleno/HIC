<%*
<!-- modify these two fields as required -->
const fileType = "Functional_Requirement";
const identifier = "FUN"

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
	.filter((file) => file.path.startsWith("Stakeholders/"))
console.log(stakeholderFiles)
let stakeholderBaseNames = [];
stakeholderFiles.forEach((file) => {stakeholderBaseNames.push(file.basename)});
console.log("Stakeholder basenames", stakeholderBaseNames);

const priorityLevels = [
"Must Have",
"Should Have",
"Could Have",
"Won't Have"
]

<!-- get information to generate file name and count number of files in relevant folder -->
const inputs = await quickAddApi.requestInputs([
	{id:`name`, label:`Name`, type:"text", placeholder:"e.g. Validate Age"},
	{id:`description`, label:`Description and Fit Criterion`, type:"textarea", placeholder:`Describe the ${fileTypeWords} specifically, but concisely.` },
	{id:`priority`, label:`Priority`, type:"suggester", options: priorityLevels},
	{id:`originator`, label:`Originator`, type:"suggester", options: stakeholderBaseNames},
	{id:`related_buc`, label:`Related Business Use Case`, type:"suggester", options: bucBasenames, allowCustomInput: false},
	{id:`related_puc`, label:`Related Product Use Case`, type:"suggester", options: pucBasenames, allowCustomInput: false}
],{
title: `Capture ${fileTypeWords}`,
description: `Enter details, then view the file in the ${fileTypePluralWords} folder.`
});

let name = inputs.name.replaceAll(" ","_").toString();
filename = name;

let count = await tp.user.incrementCount(folderPath);
console.log(`original count is ${count}`);
let newCount = count + 1;
let countCheck = "FAIL";
if (newCount == 0) {newCount++};

<!-- attempt to rename/relocate file to appropriate folder and account for potential file deletions or missing files - CURRENT ISSUE: if most recent file is deleted, no way to know -->
do {
try {
console.log(`newCount is ${newCount}`);
await tp.file.move(`${fileTypePlural}/${identifier}${newCount}-${filename}`);
countCheck = "PASS"
} catch (error) {
newCount++
}
} while (countCheck != "PASS")
let tags = [];
tags.push(identifier + newCount);
tags.push(fileType.toLowerCase())

let aliases = [];
aliases.push(name)
aliases.push(name.replaceAll("_", " "));
aliases.push(identifier + newCount);
aliases.push(identifier + newCount + " - " + name.replaceAll("_", " "));
<!-- update metadata properties -->
tp.hooks.on_all_templates_executed(async () => {
    const file = tp.file.find_tfile(tp.file.path(true));
    await tp.app.fileManager.processFrontMatter(file, (frontmatter) => {
        frontmatter["fileType"] = fileType;
        frontmatter["name"] = name;
        frontmatter["description"] = inputs.description;
        frontmatter["originator"] = `[[${inputs.originator}]]`;
        frontmatter["priority"] = inputs.priority;
        frontmatter["identifier"] = identifier;
        frontmatter["count"] = newCount;
        frontmatter["tags"] = tags;
        frontmatter["aliases"] = aliases;
        frontmatter["relatedBuc"] = `[[${inputs.related_buc}]]`;
        frontmatter["relatedPuc"] = `[[${inputs.related_puc}]]`;
    });
});
-%>