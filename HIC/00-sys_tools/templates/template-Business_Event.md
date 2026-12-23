<%*
<!-- modify these two fields as required -->
const fileType = "Business_Event";
const identifier = "EVT"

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


<!-- get information to generate file name and count number of files in relevant folder -->
const inputs = await quickAddApi.requestInputs([
	{id:`actor`, label:`Actor`, type:"text", placeholder:"e.g. Customer"},
	{id:`verb`, label:`Single Verb`, type:"text", placeholder:"e.g. Orders"},
	{id:`noun`, label:`Noun or Adjective Noun`, type:"text", placeholder:"e.g. Pizza or Multiple Pizzas"},
	{id:`inputs`, label:`Inputs`, type:"text", placeholder:"e.g. Pizza Details"},
	{id:`outputs`, label:`Outputs`, type:"text", placeholder:"e.g. Order Confirmation"},
	{id:`related_buc`, label:`Related Business Use Case`, type:"suggester", options: bucBasenames, allowCustomInput: false}
],{
title: `Capture ${fileTypeWords}`,
description: `Enter details, then view the file in the ${fileTypePluralWords} folder.`
});

const related_bucs = [[inputs.related_buc]];
console.log("Related bucs:", related_bucs);

filename = inputs.actor + "_" + inputs.verb + "_" + inputs.noun
filename = filename.replaceAll(" ","_").toString();

let count = await tp.user.incrementCount(folderPath);
console.log(`original count is ${count}`);
let newCount = count + 1;
let countCheck = "FAIL";
if (newCount == 0) {newCount++};

<!-- attempt to rename/relocate file to appropriate folder and account for potential file deletions or missing files - CURRENT ISSUE: if most recent file is deleted, no way to know -->
do {
try {
console.log(`count is ${count}, newCount is ${newCount}`);
await tp.file.move(`${fileTypePlural}/${identifier}${newCount}-${filename}`);
countCheck = "PASS"
} catch (error) {
newCount++
}
} while (countCheck != "PASS")
let tags = [];
tags.push(fileType.toLowerCase())

let aliases = [];
aliases.push(inputs.actor + " " + inputs.verb + " " + inputs.noun);
aliases.push(identifier + newCount);


<!-- update metadata properties -->
tp.hooks.on_all_templates_executed(async () => {
    const file = tp.file.find_tfile(tp.file.path(true));
    await tp.app.fileManager.processFrontMatter(file, (frontmatter) => {
	    frontmatter["fileType"] = fileType;
        frontmatter["actor"] = inputs.actor;
        frontmatter["verb"] = inputs.verb;
        frontmatter["noun"] = inputs.noun;
        frontmatter["inputs"] = inputs.inputs;
        frontmatter["outputs"] = inputs.outputs;
        frontmatter["identifier"] = identifier;
        frontmatter["count"] = newCount;
        frontmatter["tags"] = tags;
        frontmatter["aliases"] = aliases;
        frontmatter["relatedBuc"] = `[[${related_bucs}]]`;
    });
});
-%>