<%*
const quickAddApi = app.plugins.plugins.quickadd.api;

const fileType = "Stakeholder"
const stakeholderFiles = app.vault.getMarkdownFiles()
	.filter((file) => file.path.startsWith("Stakeholders/"))
console.log(stakeholderFiles)
let stakeholderBaseNames = [];
stakeholderFiles.forEach((file) => {stakeholderBaseNames.push(file.basename)});
console.log("Stakeholder basenames", stakeholderBaseNames)
let stakeholderNames = [];
stakeholderBaseNames.forEach((file) => {stakeholderNames.push(file.replace(/[S][T][K]\d*[-]/, ""))});
let names = [];
stakeholderNames.forEach((file) => { if (file != "Untitled") {names.push(file.replace("_", " "))}});
console.log(stakeholderNames);
<!-- get path of intended folder for storing note -->

const folder = app.vault.getFolderByPath("Stakeholders");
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
	{id:`name`, label:`Name`, type:"suggester", options: names, placeholder:"e.g. Gaylen Sturko"},
	{id:`email`, label:`Email`, type:"text", placeholder:"e.g. gaylens@nait.ca"},
	{id:`organization`, label:`Organization`, type:"text", placeholder:"e.g. NAIT"},
	{id:`role`, label:`Role`, type:"text", placeholder:"e.g. Instructor"},
	{id:`type`, label:`Type`, type:"dropdown", options:["Internal", "External"], defaultValue:`Internal`},
	{id:`classification`, label:`Classification`, type:"dropdown", options:["Primary", "Secondary", "Tertiary"], defaultValue: "Primary"},
	{id:`notes`, label:`Notes`, type:"textarea", placeholder:"Capture personal notes to build relationships"},
	{id:`importance`, label:`Importance`, type:"slider", sliderConfig: {min: 1, max: 5}, defaultValue: 3},
	{id:`influence`, label:`Influence`, type:"slider", sliderConfig: {min: 1, max: 5}, defaultValue: 3},
	{id:`interest`, label:`Interest`, type:"slider", sliderConfig: {min: 1, max: 5}, defaultValue: 3},
	{id:`related_buc`, label:`Related Business Use Case`, type:"suggester", options: bucBasenames, suggesterConfig: {multiSelect: true, returnArray: true}, allowCustomInput: false}
],{
title: "Capture Stakeholder Details",
description: "Enter stakeholder details, then view the file in the Stakeholders folder."
});
let power;
if (inputs.importance >=3 && inputs.influence >=3)
{power = "High"}
else if (inputs.importance >=3 && inputs.influence < 3 || inputs.importance < 3 && inputs.influence >= 3)
{power = "Moderate"}
else {power = "Low"};
let communicationLevel;
if (power == "High" && inputs.interest >= 3) {
communicationLevel = "Manage Closely"
}
else if (power == "High" && inputs.interest < 3) {
communicationLevel = "Keep Informed"
}
else if (power == "Moderate" && inputs.interest >= 3) {
communicationLevel = "Manage Closely"
}
else if (power == "Moderate" && inputs.interest < 3) {
communicationLevel = "Keep Satisfied"
}
else if (power == "Low" && inputs.interest >= 3) {
communicationLevel = "Keep Informed"
}
else {"Monitor"};
filename = inputs.name.replaceAll(" ","_").toString();
let identifier = "STK"
let count = await tp.user.incrementCount(folderPath);
console.log(`original count is ${count}`);
let newCount = count + 1;
let countCheck = "FAIL";
if (newCount == 0) {newCount++};

<!-- attempt to rename/relocate file to appropriate folder and account for potential file deletions or missing files - CURRENT ISSUE: if most recent file is deleted, no way to know -->
do {
try {
console.log(`newCount is ${newCount}`);
await tp.file.move(`Stakeholders/${identifier}${newCount}-${filename}`);
countCheck = "PASS"
} catch (error) {
newCount++
}
} while (countCheck != "PASS")
communicationLevelTag = communicationLevel.replace(" ","_").toString();
let tags = [];
tags.push("stakeholder")
tags.push(inputs.type);
tags.push(inputs.classification);
tags.push(inputs.role);
tags.push(inputs.organization);
tags.push(communicationLevelTag)

let aliases = [];
aliases.push(inputs.name);
aliases.push(identifier + newCount);


<!-- update metadata properties -->
tp.hooks.on_all_templates_executed(async () => {
    const file = tp.file.find_tfile(tp.file.path(true));
    await tp.app.fileManager.processFrontMatter(file, (frontmatter) => {
        frontmatter["file-type"] = fileType;
        frontmatter["name"] = inputs.name;
        frontmatter["email"] = inputs.email;
        frontmatter["identifier"] = identifier;
        frontmatter["count"] = newCount;
        frontmatter["tags"] = tags;
        frontmatter["aliases"] = aliases;
        frontmatter["type"] = inputs.Type;
        frontmatter["classification"] = inputs.classification;
        frontmatter["role"] = inputs.role;
        frontmatter["organization"] = inputs.organization;
        frontmatter["importance"] = inputs.importance;
        frontmatter["influence"] = inputs.influence;
        frontmatter["interest"] = inputs.interest;
        frontmatter["power"] = power;
        frontmatter["communication-level"] = communicationLevel;
        frontmatter["notes"] = inputs.notes;
        frontmatter["related-buc"] = `[[${inputs.related_buc}]]`;
    });
});
-%>
> [!important] Capture notes about specific stakeholders to help remember their specific interests, attitudes, beliefs and values, as well as personal information which can be used to build trust and strengthen relationships.

# Interests

# Attitudes

# Beliefs

# Values

# Decisions
