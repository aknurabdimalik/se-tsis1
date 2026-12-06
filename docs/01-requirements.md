# T1. Requirements baseline and Agile plan

## Audience and goals
| Audience | Goal on the site |
|---|---|
| Internship recruiters and team leads | Understand in under a minute who Aknur is, what she has built and how to reach her |
| Teachers and master's admissions readers | See education, completed subjects, achievements and plans |
| Classmates and debate peers | Find interests, clubs and links |

## Scope
A public personal website with five main pages (Home, Education, Projects, Activities, Contact) in Kazakh, Russian and English, a language entry page and a 404 page.

**Constraints:** free InfinityFree hosting and subdomain; no purchases; one student; deadline 6 December 2026, 23:59; only truthful information supplied by the author.

**Exclusions:** login or private area, database, blog, analytics, server-side mail, photographs, publication of grades, GPA, phone number, home address, student ID or documents.

## Functional requirements
| ID | Requirement |
|---|---|
| FR-01 | The home page shall show the author's name, a short introduction and a language selector. |
| FR-02 | Every main page shall exist in Kazakh, Russian and English with the same structure. |
| FR-03 | The selector on every main page shall open the same page in the chosen language. |
| FR-04 | The Education page shall present KBTU, the major and the previous high school. |
| FR-05 | The Education page shall list completed subjects with descriptions, separately from subjects in progress. |
| FR-06 | The Projects page shall state, for each project, what it is, the author's part or team size, the technology where known, and its status. |
| FR-07 | The Activities page shall present work, achievements, extracurricular activities, hobbies and future plans. |
| FR-08 | The Contact page shall offer email, LinkedIn and GitHub links and a form that prepares an email in the visitor's own mail app. |
| FR-09 | The form shall validate input and show messages in the page language. |
| FR-10 | The Contact page shall contain a short privacy statement. |
| FR-11 | An unknown address shall show a 404 page in three languages with links back to the site. |

## Non-functional requirements
| ID | Quality | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | No horizontal scrolling at widths from 360 to 1440 px. |
| NFR-02 | Usability | Any main page is reachable from any other in one click. |
| NFR-03 | Accessibility | Semantic landmarks, one h1 per page, labelled fields, visible focus, skip link, text contrast at least 4.5:1, reduced motion respected. |
| NFR-04 | Privacy | No analytics, third-party requests or form storage; no private identifiers in published files. |
| NFR-05 | Security | HTTPS only, restrictive Content Security Policy, no secrets in the repository, no inline script. |
| NFR-06 | Performance | Any page with all its assets transfers less than 300 KB uncompressed. |
| NFR-07 | Maintainability | Text lives in one JSON file per language; layout lives in one template module; no runtime dependencies. |
| NFR-08 | Dependability | All content except the form helper works with JavaScript switched off. |

## User stories and acceptance criteria
| Story | Criterion | Given / When / Then |
|---|---|---|
| **US-01** As a visitor I want to change language so that I can read in the one I know best. | AC-01 | **Given** any main page, **when** I choose another language, **then** the same page opens in that language. |
| | AC-02 | **Given** any page, **when** it loads, **then** its `lang` attribute, title and description match its language. |
| **US-02** As a recruiter I want to know who this is immediately. | AC-03 | **Given** a 360x740 or 1280x800 screen, **when** Home opens, **then** the name, role and language selector are visible without scrolling. |
| **US-03** As an admissions reader I want to see the academic background. | AC-04 | **Given** the Education page, **when** I read it, **then** I find KBTU, the major, the high school, and completed subjects separate from current ones, without grades. |
| **US-04** As a team lead I want evidence of skills. | AC-05 | **Given** the Projects page, **when** I read a project, **then** I see its purpose and whether it is finished. |
| **US-05** As a teacher I want to see the person beyond classes. | AC-06 | **Given** the Activities page, **when** I read it, **then** I find work, achievements, clubs, hobbies and plans. |
| **US-06** As a visitor I want to write to the author safely. | AC-07 | **Given** an empty or too short form, **when** I submit, **then** a message in the page language appears beside the field and focus moves to the first wrong field. |
| | AC-08 | **Given** a valid form, **when** I submit, **then** a prepared email is handed to my mail app and no request goes to the website. |
| **US-07** As a keyboard or screen-reader user I want to use everything. | AC-09 | **Given** any main page, **when** I press Tab, **then** the skip link comes first and each focused control is visibly marked. |
| | AC-10 | **Given** reduced motion is requested, **when** Home opens, **then** nothing animates. |
| **US-08** As a phone user I want the page to fit. | AC-11 | **Given** a 360 px wide screen, **when** any page opens, **then** there is no horizontal scrolling. |
| **US-09** As a visitor with a wrong link I want a way back. | AC-12 | **Given** an unknown address, **when** it opens, **then** a 404 page in three languages links to each home page. |
| **US-10** As the author I want to control what is public. | AC-13 | **Given** the release files, **when** they are searched, **then** no phone number, GPA, grade or student ID is present. |
| | AC-14 | **Given** the public HTTPS address, **when** each page opens, **then** every asset loads and no essential link is broken. |

## Prioritized backlog
| Priority | Item | Covers | Iteration |
|---|---|---|---|
| Must | Content in three languages | FR-01, 02, 04-07 | 1 |
| Must | Page template, navigation, language selector | FR-02, 03, NFR-01-03 | 1 |
| Must | Contact links, form and privacy statement | FR-08-10 | 1 |
| Must | 404 page and language entry page | FR-11 | 1 |
| Must | Automated checks and corrections | all AC | 1-2 |
| Must | Outside user test, author's translation review | NFR-02, 03 | 2 |
| Must | Agentic code review and resulting changes | NFR-05, 07 | 2 |
| Must | Deployment and checks on the public address | AC-14 | 2 |
| Must | New visual design after the author's feedback | FR-01, NFR-02 | 2 |
| Could | Photograph, project screenshots | | later |
| Could | Fourth language (Turkish) | | later |
| Won't | Login, database, analytics | | excluded |

## Risks
| Risk | Response |
|---|---|
| Very short schedule | Small static scope; must-haves first |
| Inaccurate Kazakh or Russian wording | Author reviews each page before release |
| Hosting certificate or DNS delay | Create the hosting account before the code is finished |
| Over-claiming by generated text | Every fact traced to the author's message, CV or course list |
