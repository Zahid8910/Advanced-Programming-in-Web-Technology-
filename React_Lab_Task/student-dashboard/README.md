# Student Dashboard

A React and Next.js App Router dashboard for reviewing student profiles, course
enrollment, and academic progress.

## Getting started

```bash
pnpm install
pnpm dev
```

Run the project checks with `pnpm lint` and `pnpm build`.

## Features

- Search students by name or major, and sort by name or GPA.
- Mark students as favorites and view the current favorite count.
- Switch between light and dark themes.
- Add students with inline validation for their ID and GPA.
- Remove students from the directory.
- Save student records in browser localStorage so the directory survives refreshes.

The original four student records are used when no valid saved student list is
available. Search, sorting, favorites, and theme selection are not persisted.
