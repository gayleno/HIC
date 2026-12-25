<%*
<!-- modify these two fields as required -->
const fileType = "Peer_Evaluation";
const identifier = "PRE"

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

const assignmentFiles = app.vault.getMarkdownFiles()
	.filter((file) => file.path.startsWith(`Assignment_Plans`))
console.log(`assignmentFiles:`, assignmentFiles)
let assignmentBasenames = [];
assignmentFiles.forEach((file) => {assignmentBasenames.push(file.basename)});
console.log(`Assignment basenames:`, assignmentBasenames)

let peerEvalModifier = 1;

const teamMemberFiles = app.vault.getMarkdownFiles()
	.filter((file) => file.path.startsWith("Team_Members"))
console.log(teamMemberFiles)
let teamMemberBasenames = [];
teamMemberFiles.forEach((file) => {teamMemberBasenames.push(file.basename)});
console.log("teamMember basenames", teamMemberBasenames)

<!-- get information to generate file name and count number of files in relevant folder -->
const inputs = await quickAddApi.requestInputs([
	{id:`team_member`, label:`Team Member Evaluated`, type:"suggester", options: teamMemberBasenames, allowCustomInput: false},
	{id:`assignment`, label:`Assignment`, type:"suggester", options: assignmentBasenames, allowCustomInput: false},
	{id:`completed_draft`, label:`Pushed initial draft to repository at least 7 days before assignment deadline`, type:"dropdown", options: [`True`, `False`], defaultValue: "True"},
	{id:`meetings_late`, label:`Number of meetings arrived 5 to 15 minutes late:`, type: "number", defaultValue: 0},
	{id:`meetings_absent`, label:`Number of meetings arrived more than 15 minutes late or missed:`, type: "number", defaultValue: 0},
	{id:`meeting_role_infractions`, label:`Number of times meeting role requirement missed:`, type: "number", defaultValue: 0},
	{id:`dev_role_infractions`, label:`Number of times development role requirement missed:`, type: "number", defaultValue: 0}
],{
title: `Capture ${fileTypeWords}`,
description: `Enter details, then view the file in the ${fileTypePluralWords} folder.`
});
let name = inputs.team_member.replaceAll(" ","_").toString();
filename = name;

let selectedTeamMemberLink = `[[${inputs.team_member}]]`;

let draftModifier;
if (inputs.completed_draft == "False") {
	draftModifier = 0.50;
	peerEvalModifier = peerEvalModifier - draftModifier;
	console.log(`Draft modifier is ${draftModifier}`);
}

let lateMeetingModifier;
if (inputs.meetings_late > 0) {
	lateMeetingModifier = 0.05 * inputs.meetings_late;
	console.log(`Late meetings modifier is ${lateMeetingModifier}`);
	peerEvalModifier = peerEvalModifier - lateMeetingModifier;
	tR += `${inputs.meetings_late} late meetings reported, leading to a deduction of ${lateMeetingModifier}\n`;
} else (tR += `No late meetings reported\n`);

let absentMeetingModifier;
if (inputs.meetings_absent > 0) {
	absentMeetingModifier = 0.10 * inputs.meetings_absent;
	console.log(`Absent meetings modifier is ${absentMeetingModifier}`);
	peerEvalModifier = peerEvalModifier - absentMeetingModifier;
	tR += `${inputs.meetings_absent} absent meetings reported, leading to a deduction of ${absentMeetingModifier}\n`;
} else (tR += `No absent meetings reported\n`);

let meetingRoleInfractionsModifier;
if (inputs.meeting_role_infractions > 0) {
	meetingRoleInfractionsModifier = 0.05 * inputs.meetings_role_infractions;
	console.log(`Late meetings modifier is ${meetingRoleInfractionsModifier}`);
	peerEvalModifier = peerEvalModifier - meetingRoleInfractionsModifier;
	tR += `${inputs.meeting_role_infractions} meeting role infractions reported, leading to a deduction of ${meetingRoleInfractionsModifier}\n`;
} else (tR += `No meeting role infractions reported\n`);

let devRoleInfractionsModifier;
if (inputs.dev_role_infractions > 0) {
	devRoleInfractionsModifier = 0.05 * inputs.dev_role_infractions;
	console.log(`Late meetings modifier is ${devRoleInfractionsModifier}`);
	peerEvalModifier = peerEvalModifier - devRoleInfractionsModifier;
	tR += `${inputs.dev_role_infractions} development role infractions reported, leading to a deduction of ${devRoleInfractionsModifier}\n`;
} else (tR += `No development role infractions reported\n`);

let assignmentID = inputs.assignment.split("-", 1)

let count = await tp.user.incrementCount(folderPath);
console.log(`original count is ${count}`);
let newCount = count + 1;
let countCheck = "FAIL";
if (newCount == 0) {newCount++};

<!-- attempt to rename/relocate file to appropriate folder and account for potential file deletions or missing files - CURRENT ISSUE: if most recent file is deleted, no way to know -->
do {
try {
console.log(`count is ${count}, newCount is ${newCount}`);
await tp.file.move(`${fileTypePlural}/${identifier}${newCount}-${assignmentID}-${filename}`);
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
        frontmatter["teamMember"] = selectedTeamMemberLink;
        frontmatter["assignment"] = `[[${inputs.assignment}]]`;
        frontmatter["peerEvaluationModifier"] = peerEvalModifier;
        frontmatter["draftModifier"] = draftModifier;
        frontmatter["lateModifier"] = lateMeetingModifier;
        frontmatter["absentModifier"] = absentMeetingModifier;
        frontmatter["meetingRoleModifier"] = meetingRoleInfractionsModifier;
        frontmatter["developmentRoleModifier"] = devRoleInfractionsModifier;
        frontmatter["identifier"] = identifier;
        frontmatter["count"] = newCount;
        frontmatter["tags"] = tags;
        frontmatter["aliases"] = aliases;
    });
});
-%>