# Requirements traceability

| Criterion | Requirements | Design or code | Test | Result |
|---|---|---|---|---|
| AC-01 | FR-02, FR-03 | DD-01; `renderPage`, language links | T-02 | Pass |
| AC-02 | FR-02 | `head()`, `content/*.json` | T-03 | Pass |
| AC-03 | FR-01 | `bodies.index`, `.stage` | T-04 | Pass |
| AC-04 | FR-04, FR-05 | `bodies.education` | T-05, T-14 | Pass |
| AC-05 | FR-06 | `bodies.projects` | T-05 | Pass |
| AC-06 | FR-07 | `bodies.activities` | T-05 | Pass |
| AC-07 | FR-08, FR-09 | `app.js` form checks | T-06 | Pass |
| AC-08 | FR-08, NFR-04 | DD-02; `app.js` submit | T-07 | Pass |
| AC-09 | NFR-03 | skip link, `:focus-visible` | T-08 | Pass |
| AC-10 | NFR-03 | `prefers-reduced-motion` | T-11 | Pass |
| AC-11 | NFR-01 | CSS grid and media queries | T-12, T-19, M-02 | Pass |
| AC-12 | FR-11 | `404.html`, `.htaccess` | T-13 | Pass locally; on the host see M-04 |
| AC-13 | NFR-04, NFR-05 | content classification | T-14 | Pass |
| AC-14 | NFR-02, NFR-05 | whole release | T-01, T-15, M-01, M-02, M-04 | Pass locally; on the host see M-04 |
| FR-10 | Privacy statement | `bodies.contact` | T-15 (anchor), inspection | Pass |
| NFR-06 | Performance | subset fonts, no libraries | T-18 | Pass |
| NFR-07 | Maintainability | key check in `build.mjs` | build | Pass |
| NFR-08 | Dependability | static pages | T-16, T-17 | Pass |
