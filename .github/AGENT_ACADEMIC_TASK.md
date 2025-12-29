# Agent task: Academic pages — Mandatory screenshot + mock API rules ✅

**Purpose:** This file defines **concrete, mandatory rules** for any agent working on *academic* pages in `new_school_project`. It ensures the UI matches provided screenshots, data comes from mocks, and agents always receive a explicit context object so they remember requirements.

---

## Quick summary (must-follow)
- Always **use the screenshot files** provided in `frontend/public/screenshots/` as the authoritative design reference for *all academic pages*. **Do not** invent or change layout/columns from the screenshot.
- Always populate data using the project's mock API: `frontend/src/mocks/mockApi.ts` (follow the existing `{ data: ... }` shape).
- Every agent invocation MUST include a `context` object describing: page name, screenshot filename(s) used, required column list, mock endpoint(s) to use, and acceptance criteria (see example below).
- The agent must prepend the phrase **"use screenshot"** to the commit message and PR description for traceability.

---

## Where screenshots live
- Path: `frontend/public/screenshots/` (example: `frontend/public/screenshots/academic-subjects.png`).
- The screenshot is authoritative for: column names, column order, labels, visible actions, and overall look-and-feel.

> **Rule:** If a visual element (column/label) appears in the screenshot, it must appear in the UI. If it is not in the screenshot, do NOT add similar columns unless explicitly approved.

---

## Mock API rules
- Use `frontend/src/mocks/mockApi.ts` to add or update endpoints. Follow the repository convention of returning `{ data: ... }`.
- Reuse existing patterns for pagination, sorting, and filtering if the table requires it.
- Use realistic, minimal mock data that matches the screenshot values and column types (IDs, names, dates, statuses, etc.). Do not add unrelated or extraneous fields.

---

## Context object (MANDATORY)
Every agent call must pass a `context` JSON object containing these keys:

- `page`: string (e.g., "Subjects")
- `screenshots`: array of screenshot filenames used (relative to `frontend/public/screenshots/`)
- `columns`: ordered array of column names that must appear
- `mockEndpoints`: list of endpoints the agent updated or used (e.g., [`/subjects`])
- `acceptanceCriteria`: array of acceptance checks (see checklist below)
- `notes`: optional short notes or deviations (only used when pre-approved)

Example:

```json
{
  "page": "Subjects",
  "screenshots": ["academic-subjects.png"],
  "columns": ["id", "name", "code", "type", "staff"],
  "mockEndpoints": ["/subjects"],
  "acceptanceCriteria": ["match screenshot columns and order", "mock updated"],
  "notes": "N/A"
}
```

---

## Acceptance checklist (agent must validate before creating PR) ✅
- [ ] Type-check passes: `cd frontend && npx tsc --noEmit`.
- [ ] The UI matches the screenshot visually (columns, labels, order). Visual mismatch is a failure.
- [ ] All columns from the screenshot are present and in the **same order**.
- [ ] Mock endpoint(s) used or created in `frontend/src/mocks/mockApi.ts` and their responses have realistic data matching the screenshot.
- [ ] No additional columns or unrelated mock data are added without explicit, documented approval in `context.notes`.
- [ ] A new screenshot (if changed) or a verification screenshot is saved to `frontend/public/screenshots/` with a descriptive filename and added to the PR.
- [ ] Commit message and PR description include the phrase **"use screenshot"** and attach the `context` JSON used.

> **Must-fail condition:** If any of the above checks fail, do not open the PR. Fix the issue and re-run the checklist.

---

## PR guidance for reviewers
- Confirm the `context` object was included in the PR description and that it lists the screenshot(s) used.
- Verify `frontend/src/mocks/mockApi.ts` changes exist for the relevant endpoints and that they follow the `{ data: ... }` shape.
- Inspect the UI against the screenshot. If columns are missing or different, request changes.

---

## Examples & templates
- Example commit message:
  - `use screenshot: Subjects table — add missing "code" column, update mock /subjects`
- Example PR description header:

```
use screenshot
Context:
{ "page": "Subjects", "screenshots": ["academic-subjects.png"], "columns": ["id","name","code","type","staff"], "mockEndpoints": ["/subjects"] }

Summary:
- Added missing "code" column and updated mock /subjects to include it.
- UI verified against screenshot `frontend/public/screenshots/academic-subjects.png`.
```

---

## Non-compliance & escalation
- If an agent repeatedly fails to follow these rules (skips screenshots, omits columns, or invents extra mock data), the agent's output should be rejected and the incident logged in the PR comment: "Agent did not follow mandatory screenshot & mock rules." Notify repository owner when a pattern emerges.

---

## Questions or exceptions
- If you think a screenshot is ambiguous or missing a necessary field for functionality, add a brief entry to `context.notes` and request approval from the maintainer before changing the design.

---

**Final note:** These rules are strict by design to ensure visual parity and data correctness across academic pages. Always: **use screenshot**, and always pass the `context` object.