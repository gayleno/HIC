<%*
<!-- modify these two fields as required -->
const fileType = "Team_Member";
const identifier = "TEM"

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

<!-- get information to generate file name and count number of files in relevant folder -->
const inputs = await quickAddApi.requestInputs([
	{id:`name`, label:`Name`, type:"text", placeholder:"e.g. Gaylen Sturko"},
	{id:`email`, label:`Email`, type:"text", placeholder:"e.g. gaylens@nait.ca"},
	{id:`notes`, label:`Notes`, type:"textarea", placeholder:"Capture communication preferences"}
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
        frontmatter["email"] = inputs.email;
        frontmatter["notes"] = inputs.notes;
        frontmatter["identifier"] = identifier;
        frontmatter["count"] = newCount;
        frontmatter["tags"] = tags;
        frontmatter["aliases"] = aliases;
    });
});
-%>

## On-time Meetings, Grouped by Assignment
```dataview
TABLE rows.file.link AS "Meeting", 
	rows.date AS "Meeting Date"
FROM [[]]
WHERE contains(tags, "<%`${identifier}${newCount}-onTime`%>")
SORT count ASC
GROUP BY assignment AS "Assignment"
```
# 5-minute Late Meetings, Grouped by Assignment
```dataview
TABLE rows.file.link AS "Meeting", 
	rows.date AS "Meeting Date"
FROM [[]]
WHERE contains(tags, "<%`${identifier}${newCount}-5MinsLate`%>")
SORT count ASC
GROUP BY assignment AS "Assignment"
```
# 15-minute Late Meetings, Grouped by Assignment
```dataview
TABLE rows.file.link AS "Meeting", 
	rows.date AS "Meeting Date"
FROM [[]]
WHERE contains(tags, "<%`${identifier}${newCount}-15MinsLate`%>")
SORT count ASC
GROUP BY assignment AS "Assignment"
```
# Absent Meetings, Grouped by Assignment
```dataview
TABLE rows.file.link AS "Meeting", 
	rows.date AS "Meeting Date"
FROM [[]]
WHERE contains(tags, "<%`${identifier}${newCount}-absent`%>")
SORT count ASC
GROUP BY assignment AS "Assignment"
```