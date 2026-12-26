<%*
const quickAddApi = app.plugins.plugins.quickadd.api;

let expectedAttendees = tp.frontmatter.attendees;
console.log(`expectedAttendees:`, expectedAttendees);

let attendeeAttendance;

for (let i = 0; i < expectedAttendees.length; i++) {
	attendeeAttendance = await quickAddApi.suggester(
		["On-time",
		"Late - Less than 5 minutes",
		"Late - Between 5 and 15 minutes",
		"Late - More than 15 minutes",
		"Absent"],
		["On-time",
		"Late - Less than 5 minutes",
		"Late - Between 5 and 15 minutes",
		"Late - More than 15 minutes",
		"Absent"],
		`Attendance for ${expectedAttendees[i]}`,
		false
		)
	tR += `${expectedAttendees[i]}: ${attendeeAttendance}\n`;
};
-%>