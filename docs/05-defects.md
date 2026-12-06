# Defects found and corrected

| ID | Found by | Defect | Correction | Retest |
|---|---|---|---|---|
| D-01 | Automated test T-09 | Education page jumped from h1 to h3, which confuses screen-reader users | The entry template now receives its heading level | T-09 pass |
| D-02 | Screenshot inspection | Submit button had tiny text because `font: ... inherit` is invalid CSS | Separate `font`, `font-weight` and `line-height` declarations | Seen in contact screenshot |
| D-03 | Screenshot inspection | GitHub button on Projects was not aligned with the list on desktop | Paragraph wrapper, which had a maximum width, replaced by a `div` | Seen in projects screenshot |
| D-04 | Screenshot inspection | Kazakh letters of the name touched the line above (Қ, Ә) | Line height raised from 0.95 to 1.08; name made larger on phones | Seen in mobile screenshot |
| D-05 | Screenshot inspection | Two-line role label was cut off at the top on a 360 px screen | Larger clip area and shorter Russian label | T-04 pass, mobile screenshot |
| D-06 | Fact check of generated text | Text called the Flutter app "my first mobile app", which the author never said | Claim removed in all languages | Compared with the author's message |
| D-07 | Author's feedback | She did not like the yellow design | New theatre design, first drafted in khaki (v0.2), final in burgundy (v0.3) | All tests repeated; the author published it |
| D-08 | Screenshot inspection of v0.2 | On a phone the name overlapped the curtain | Narrower curtain and smaller name below 768 px | Mobile screenshot |
| D-09 | License check of v0.2 | The Lora license does not allow a modified file to keep the name | Subset renamed "Stage Serif" | Font name table |
| D-10 | Automated test T-14 and manual check | The privacy test reported a match: a curtain coordinate looked like the searched GPA value. The check showed that the test file itself contained that value | Value removed from the test and from the unpublished commit history; coordinates rounded | T-14 pass |
