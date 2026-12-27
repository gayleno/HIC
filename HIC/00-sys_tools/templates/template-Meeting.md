
> [!important] Add tags for each relevant concept that came up in this meeting, insert a `template_insert-team_of_#-agenda` under the Agenda heading, record relevant notes, attendance, and action items for each team mate before the meeting is over.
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
filenames.forEach((file) => { if (file != "Untitled") {names.push(file.replace("_", " "))}});
console.log(`${fileType} names:`, names)
<!-- get path of intended folder for storing note -->

const folder = app.vault.getFolderByPath(`${fileTypePlural}`);
console.log(`Folder is: ${folder}`)
const folderPath = folder.path;
console.log(`FolderPath is: ${folderPath}`);


const teamMemberFiles = app.vault.getMarkdownFiles()
	.filter((file) => file.path.startsWith("Team_Members"))
console.log(teamMemberFiles)
let teamMemberBasenames = [];
teamMemberFiles.forEach((file) => {teamMemberBasenames.push(file.basename)});
teamMemberBasenames.sort();
console.log("Team Member basenames", teamMemberBasenames)

const assignmentFiles = app.vault.getMarkdownFiles()
	.filter((file) => file.path.startsWith(`Assignment_Deliverables`))
	.sort();
console.log(`files:`, assignmentFiles)

<!-- get information to generate file name and count number of files in relevant folder -->
const inputs = await quickAddApi.requestInputs([
	{id:`assignment`, label: `Current Assignment`, type:"suggester", options: assignmentFiles, displayOptions: (file) => file.basename },
	{id:`team_members`, label:`Team Members Expected to Attend`, type:"suggester", options:teamMemberBasenames, suggesterConfig: {allowCustomInput: false, multiSelect: true, returnArray: true}},
	{id:`date`, label:`Date`, type:"date", defaultValue: "today", dateFormat: "YYYY-MM-DD"},
	{id:`description`, label:`Description`, type:"textarea", placeholder:`Describe the ${fileTypeWords} specifically, but concisely.` },
	
],{
title: `Capture ${fileTypeWords}`,
description: `Enter details, then view the file in the ${fileTypePluralWords} folder.`
});

console.log(`date is ${inputs.date}`);

let name = inputs.date.replaceAll("-","_").toString();
filename = name;

let currentAssignment = `[[${inputs.assignment.basename}]]`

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
tags.push(identifier + newCount);
tags.push(fileType.toLowerCase());
tags.push(inputs.assignment.basename);

let aliases = [];
aliases.push(name)
aliases.push(name.replaceAll("_", " "));
aliases.push(identifier + newCount);
aliases.push(identifier + newCount + " - " + name.replaceAll("_", " "));

let selectedTeamMemberLinks = [];
inputs.team_members.forEach((file) => selectedTeamMemberLinks.push(`[[${file}]]`));

<!-- update metadata properties -->
tp.hooks.on_all_templates_executed(async () => {
    const file = tp.file.find_tfile(tp.file.path(true));
    await tp.app.fileManager.processFrontMatter(file, (frontmatter) => {
        frontmatter["fileType"] = fileType;
        frontmatter["date"] = inputs.date;
        frontmatter["description"] = inputs.description;
        frontmatter["assignment"] = currentAssignment;
        frontmatter["identifier"] = identifier;
        frontmatter["count"] = newCount;
        frontmatter["tags"] = tags;
        frontmatter["aliases"] = aliases;
        frontmatter["expectedAttendees"] = selectedTeamMemberLinks;
    });
});
-%>
## Agenda

> [!tip] Place your mouse cursor below, then press:
> - Alt + 3 to add an agenda for a team of 3
> - Alt + 4 to add an agenda for a team of 4

## Meeting Notes

## Action Items

## Attendance

> [!tip] Place your mouse cursor below, then press Alt + A to add attendance based on expectedAttendees

