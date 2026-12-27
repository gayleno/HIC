<%*
const quickAddApi = app.plugins.plugins.quickadd.api;

let expectedAttendees = tp.frontmatter.expectedAttendees;
console.log(`expectedAttendees:`, expectedAttendees);

let attendeeAttendance = [];
let onTimeAttendees = [];
let fiveMinLateAttendees = [];
let fifteenMinLateAttendees = [];
let absentAttendees = [];

let currentTags = tp.frontmatter.tags;
let tags = [];
currentTags.forEach((file) => tags.push(file))
console.log("tags is ", tags);
let attendeeID;
for (let i = 0; i < expectedAttendees.length; i++) {
	attendeeAttendance = await quickAddApi.suggester(
		["On-time",
		"Late - Less than 5 minutes",
		"Late - Between 5 and 15 minutes",
		"Absent or Late - More than 15 minutes"],
		["On-time",
		"Late - Less than 5 minutes",
		"Late - Between 5 and 15 minutes",
		"Absent or Late - More than 15 minutes"],
		`Attendance for ${expectedAttendees[i]}`,
		false
		)
	tR += `${expectedAttendees[i]}: ${attendeeAttendance}\n`;
	switch(attendeeAttendance) {
		case "On-time": 
			onTimeAttendees.push(expectedAttendees[i]);
			attendeeID = expectedAttendees[i].replaceAll("[", "").split("-", 1);
			tags.push(`${attendeeID}-onTime`)
			break;
		case "Late - Less than 5 minutes":
			fiveMinLateAttendees.push(expectedAttendees[i]);
			attendeeID = expectedAttendees[i].replaceAll("[", "").split("-", 1);
			tags.push(`${attendeeID}-5MinsLate`)
			break;		
		case "Late - Between 5 and 15 minutes":
			fifteenMinLateAttendees.push(expectedAttendees[i]);
			attendeeID = expectedAttendees[i].replaceAll("[", "").split("-", 1);
			tags.push(`${attendeeID}-15MinsLate`)
		case "Absent or Late - More than 15 minutes":
			absentAttendees.push(expectedAttendees[i]);
			attendeeID = expectedAttendees[i].replaceAll("[", "").split("-", 1);
			tags.push(`${attendeeID}-absent`)
	}
};

tp.hooks.on_all_templates_executed(async () => {
    const file = tp.file.find_tfile(tp.file.path(true));
    await tp.app.fileManager.processFrontMatter(file, (frontmatter) => {
	    frontmatter["tags"] = tags;
        frontmatter["onTimeAttendees"] = onTimeAttendees;
        frontmatter["fiveMinLateAttendees"] = fiveMinLateAttendees;
        frontmatter["fifteenMinLateAttendees"] = fifteenMinLateAttendees;
        frontmatter["absentAttendees"] = absentAttendees;
    });
});
-%>