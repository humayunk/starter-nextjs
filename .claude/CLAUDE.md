# {{PROJECT_NAME}} — Project Instructions

## What This Is

{{PROJECT_DESCRIPTION}}

## Linear Source of Truth

This project is tracked in **Linear** under the **{{TEAM}}** team, project **{{PROJECT_NAME}}**.

- **Project URL:** {{URL}}
- **Architecture Doc:** {{URL}}
- **Issue prefix:** {{PREFIX}}-

### Working Against Linear

You have access to Linear via the Linear plugin. **Update issues directly as you work.**

When starting an issue:
- Move the issue to **In Progress**
- Reference the issue ID in commit messages

When completing an issue:
- Move the issue to **Done**
- Add a comment summarizing what was implemented

## Tech Stack

- **Next.js 16** (App Router, TypeScript, Turbopack)
- **Tailwind CSS + shadcn/ui**
- **Prisma** (DB provider TBD)
- **SWR** (data fetching)

## Security

### Package Installation
- **NEVER run `npm install` without user confirmation.**
- Only install approved packages or get explicit approval.
- Never use `npx -y` — denied in settings.
- Never run `curl` or `wget` — denied in settings.

### Approved Packages
{{FILL IN PER PROJECT}}

## Don't
- Don't deviate from the architecture doc without commenting on the relevant Linear issue
- Don't add auth unless the architecture specifies it
- Don't install packages not on the approved list without asking the user
