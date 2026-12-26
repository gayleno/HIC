---
fileType: Team_Member
name: gyt
email: ""
notes: ""
identifier: TEM
count: 1
tags:
  - TEM1
  - team_member
aliases:
  - gyt
  - gyt
  - TEM1
  - TEM1 - gyt
---
```dataview
LIST rows.file.link
FROM [[]]
WHERE contains(tags, "meeting")
SORT count ASC
GROUP BY date
LIMIT 25
```
