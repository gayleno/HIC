<%*
<!-- modify these two fields as required -->
const fileType = "Assignment_Plan";
const identifier = "ASP"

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

const assignmentInstructionFiles = app.vault.getMarkdownFiles()
	.filter((file) => file.path.startsWith(`00-sys_tools/assignment_instructions`))
console.log(`assignmentFiles:`, assignmentInstructionFiles)
let assignmentCaches = [];
assignmentInstructionFiles.forEach((file) => {assignmentCaches.push(app.metadataCache.getFileCache(file))});
console.log(`Assignment caches:`, assignmentCaches);
let assignmentProperties = [];
assignmentCaches.forEach((file) => {assignmentProperties.push(file.frontmatter)});
console.log(`Assignment properties:`, assignmentProperties);
let assignmentNames = [];
assignmentProperties.forEach((file) => {assignmentNames.push(file.assignmentNumber + " - " + file.name)});
assignmentProperties.sort((a, b) => a.assignmentNumber - b.assignmentNumber);
console.log(`Assignment names:`, assignmentNames);
<!-- get path of intended folder for storing note -->
const folder = app.vault.getFolderByPath(`${fileTypePlural}`);
console.log(`Folder is: ${folder}`)
const folderPath = folder.path;
console.log(`FolderPath is: ${folderPath}`);

let count = await tp.user.incrementCount(folderPath);
console.log(`original count is ${count}`);
let newCount = count + 1;
let countCheck = "FAIL";
if (newCount == 0) {newCount++};

filename = assignmentProperties[count].name;
console.log(filename);
filename = filename.replaceAll(" ","_").toString();
console.log(filename);

let assignmentNumber = assignmentProperties[count].assignmentNumber;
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

const teamMemberFiles = app.vault.getMarkdownFiles()
	.filter((file) => file.path.startsWith("Team_Members"))
console.log(teamMemberFiles)
let teamMemberBasenames = [];
teamMemberFiles.forEach((file) => {teamMemberBasenames.push(file.basename)});
console.log("Team Member basenames", teamMemberBasenames)

const teamSizeBool = await quickAddApi.yesNoPrompt(
	"Team Size",
	"Does your team have exactly 3 members?"
)

let teamSize = 3;
if (teamSizeBool != true) {
	teamSize = 4;
}
console.log("Team size:", teamSize);

await quickAddApi.infoDialog(
	"Team Size Selected",
	[
		`Your team has ${teamSize} members`,
		"If your team size is incorrect, cancel the creation of this note by pressing `ESC` on your keyboard when the next window opens."
	]
)

let inputs = [];
if (teamSize == 3) {
<!-- get information to generate file name and count number of files in relevant folder -->
inputs = await quickAddApi.requestInputs([
	{id:`facilitator_communicator`, label:`Meeting Facilitator & Development Communicator`, type:"suggester", options:teamMemberBasenames, allowCustomInput: false},
	{id:`attendance_collator`, label:`Meeting Attendance Tracker & Development Collator`, type:"suggester", options:teamMemberBasenames, allowCustomInput: false},
	{id:`action_formatter`, label:`Meeting Action Identifier & Development Formatter`, type:"suggester", options:teamMemberBasenames, allowCustomInput: false},	
	{id:`date_start`, label:`Assignment Release Date`, type:"date"},
	{id:`date_deadline`, label:`Assignment Due Date`, type:"date"}
],{
title: `Capture ${fileTypeWords} for ${assignmentProperties[count].name}`,
description: `Enter details, then view the file in the ${fileTypePluralWords} folder.`
});
} else {
inputs = await quickAddApi.requestInputs([
	{id:`facilitator_communicator`, label:`Meeting Facilitator &\nDevelopment Communicator`, type:"suggester", options:teamMemberBasenames, allowCustomInput: false},
	{id:`attendance_collator`, label:`Meeting Attendance Tracker & Development Collator`, type:"suggester", options:teamMemberBasenames, allowCustomInput: false},
	{id:`action_formatter`, label:`Meeting Action Identifier & Development Formatter`, type:"suggester", options:teamMemberBasenames, allowCustomInput: false},	
	{id:`scribe_researcher`, label:`Meeting Scribe & Development Researcher`, type:"suggester", options:teamMemberBasenames, allowCustomInput: false},
	{id:`date_start`, label:`Assignment Release Date`, type:"date"},
	{id:`date_deadline`, label:`Assignment Due Date`, type:"date"}
],{
title: `Capture ${fileTypeWords} for ${assignmentProperties[count].name}`,
description: `Enter details, then view the file in the ${fileTypePluralWords} folder.`
});
}



let tags = [];
tags.push(fileType.toLowerCase())
tags.push(`assignment_${newCount}`);

let aliases = [];
aliases.push(assignmentProperties[count].name);
aliases.push(identifier + newCount);

let dateStart = inputs.date_start.replace(/[@][A-z][A-z][A-z][A-z][:]/, "");
let dateDeadline = inputs.date_deadline.replace(/[@][A-z][A-z][A-z][A-z][:]/, "");
<!-- update metadata properties -->
tp.hooks.on_all_templates_executed(async () => {
    const file = tp.file.find_tfile(tp.file.path(true));
    await tp.app.fileManager.processFrontMatter(file, (frontmatter) => {
	    frontmatter["fileType"] = fileType;
	    frontmatter["assignmentNumber"] = assignmentNumber;
	    frontmatter["name"] = assignmentProperties[count].name;
	    frontmatter["relatedInstructions"] = `[[${assignmentProperties[count].fileType} - ${assignmentProperties[count].assignmentNumber} - ${assignmentProperties[count].name}]]`;
	    frontmatter["relatedDeliverable"] = `[[Assignment_Deliverables/ADV${assignmentProperties[count].assignmentNumber}-${assignmentProperties[count].name.replaceAll(" ", "_")}|ADV${assignmentProperties[count].assignmentNumber}-${assignmentProperties[count].name.replaceAll(" ", "_")}]]`;
        frontmatter["dateStart"] = dateStart;
        frontmatter["dateDeadline"] = dateDeadline;
        frontmatter["facilitatorCommunicator"] = inputs.facilitator_communicator;
        frontmatter["attendanceCollator"] = inputs.attendance_collator;
        frontmatter["actionFormatter"] = inputs.action_formatter;
        frontmatter["scribeResearcher"] = inputs.scribe_researcher;
        frontmatter["identifier"] = identifier;
        frontmatter["count"] = newCount;
        frontmatter["tags"] = tags;
        frontmatter["aliases"] = aliases;
    });
});
-%>

## Action Items
*Use this area as a centralized task tracker, so everyone on the team is on the same page in the work*


## Meeting Note Links
*Include links to all Meetings notes involving the project*