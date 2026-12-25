<%*
<!-- modify these two fields as required -->
const fileType = "Team_Role_Schedule";
const identifier = "TRS"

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

const assignmentFiles = app.vault.getMarkdownFiles()
	.filter((file) => file.path.startsWith(`Assignment_Plans`))
console.log(`assignmentFiles:`, assignmentFiles)
let assignmentCaches = [];
assignmentFiles.forEach((file) => {assignmentCaches.push(app.metadataCache.getFileCache(file))});
console.log(`Assignment caches:`, assignmentCaches);
let assignmentProperties = [];
assignmentCaches.forEach((file) => {assignmentProperties.push(file.frontmatter)});
assignmentProperties.sort((a, b) => a.assignmentNumber - b.assignmentNumber)
console.log(`Assignment properties:`, assignmentProperties);
assignmentProperties.forEach((file) => {tR += `## [[${file.identifier}${file.count}-${file.name.replaceAll(" ","_")}]]
### [[ASSIGNMENT_README#Meeting Role Requirements|Meeting Roles]]
**[[Meeting Facilitator]]:** ${file.facilitatorCommunicator}
**[[Attendance Tracker]]:** ${file.attendanceCollator}
**[[Action Identifier]]:** ${file.actionFormatter}
**[[Meeting Scribe]]:** ${file.scribeResearcher}

### [[ASSIGNMENT_README#Development Role Requirements|Development Roles]]
**[[Communicator]]:** ${file.facilitatorCommunicator}
**[[Collator]]:** ${file.attendanceCollator}
**[[Formatter]]:** ${file.actionFormatter}
**[[Researcher]]:** ${file.scribeResearcher}`});

<!-- get path of intended folder for storing note -->

const folder = app.vault.getFolderByPath(`${fileTypePlural}`);
console.log(`Folder is: ${folder}`)
const folderPath = folder.path;
console.log(`FolderPath is: ${folderPath}`);

let name = fileType;
filename = name;
console.log(filename);
filename = filename.replaceAll(" ","_").toString();
console.log(filename);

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
        frontmatter["identifier"] = identifier;
        frontmatter["count"] = newCount;
        frontmatter["tags"] = tags;
        frontmatter["aliases"] = aliases;
    });
});
-%>
