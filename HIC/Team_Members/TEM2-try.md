---
fileType: Team_Member
name: try
email: ""
notes: ""
identifier: TEM
count: 2
tags:
  - TEM2
  - team_member
aliases:
  - try
  - try
  - TEM2
  - TEM2 - try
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
