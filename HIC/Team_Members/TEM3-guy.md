---
fileType: Team_Member
name: guy
email: ""
notes: ""
identifier: TEM
count: 3
tags:
  - TEM3
  - team_member
aliases:
  - guy
  - guy
  - TEM3
  - TEM3 - guy
---
## Attended Meetings
```dataview
LIST rows.file.link
FROM [[]]
WHERE contains(tags, "meeting")
SORT count ASC
GROUP BY date
LIMIT 25
```
