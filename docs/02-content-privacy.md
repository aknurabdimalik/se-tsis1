# T2. Content, privacy and ethical review

## Content inventory
All text is stored in `content/kk.json`, `content/ru.json` and `content/en.json` with identical keys.

| Item | KK | RU | EN | Source | Owner |
|---|---|---|---|---|---|
| Name, role, introduction | yes | yes | yes | Author's message, CV | Author |
| KBTU, major, high school | yes | yes | yes | Author's message | Author |
| Completed and current subjects | yes | yes | yes | Author's university record (names only) | Author; names by KBTU |
| Work experience | yes | yes | yes | CV | Author |
| Projects | yes | yes | yes | Author's message, CV | Author and project teams |
| Achievement, club, hobbies, plans | yes | yes | yes | Author's message | Author |
| Validation messages, metadata, privacy statement | yes | yes | yes | Written for this site | Author |
| Fira Sans typeface (subset) | shared | shared | shared | Mozilla / Carrois | SIL Open Font License 1.1 |
| Stage Serif, a renamed subset of Lora | shared | shared | shared | The Lora Project Authors | SIL Open Font License 1.1 |
| Favicon and illustrations | shared | shared | shared | Drawn in code for this site with the AI assistant | Author |

There are no photographs, certificates or images by other people.

## Classification of personal details
| Detail | Class | Reason |
|---|---|---|
| Name, university, major, year of study | Public | Purpose of the site |
| High school type, town, graduation year | Public | Required content; the school is not named more precisely |
| Project names and own role | Public | Evidence of skill; teammates are not named |
| Employer name and general duties | Public | Already in the author's CV; internal product details left out |
| Professional email, LinkedIn, GitHub | Public | Contact method; a dedicated address for professional use |
| Phone number | Omitted | Present in the CV, not needed on the web |
| GPA, course grades | Omitted | Forbidden by the brief |
| Student ID | Omitted | Private identifier |
| Home address, documents | Omitted | Never supplied and not needed |
| Link to the Mini Taxi test server | Omitted | Unfinished team product; the team has not been asked |

## Privacy and ethical risk assessment
| Risk | Assessment | Control |
|---|---|---|
| Oversharing | The CV and the university record contain a phone number, GPA, grades and ID | Classification above; automated search of release files (AC-13) |
| Copyright | A copied template, picture or font could breach a license | Original layout, no pictures, font under OFL with license file |
| False claims | Generated text tends to exaggerate | Only supplied facts; unfinished work marked "in progress"; team work called team work |
| Bias in generated text | A model may add stereotypes about gender, region or religion, or treat one language as secondary | Neutral wording; a travel project described only by its function; all languages have the same content |
| Account security | Hosting or GitHub passwords could leak through prompts or commits | Passwords are never typed into the AI chat or stored in the repository; two-factor sign-in recommended for GitHub |
| Uploading personal files to an AI tool | The CV and the record were shared with the assistant | Only necessary facts reused; source files are not in the repository |

## Contact method
A professional email address plus LinkedIn and GitHub. The form has no server part: it opens a prepared message in the visitor's own mail app, so the site never receives or stores messages.
