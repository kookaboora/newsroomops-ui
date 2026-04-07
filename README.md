# NewsroomOps UI

A frontend-focused newsroom content operations dashboard designed to simulate real-world editorial workflows.

This project demonstrates how internal newsroom tools handle article review, scheduling, publishing, and audit tracking — with an emphasis on frontend architecture and state management.

---

## Features

- Content queue with pagination and filters
- Article detail drawer with metadata and quality checks
- Editorial workflow actions (Draft → Review → Scheduled → Published)
- Schedule picker with date/time validation
- Audit log with field-level diffs (before → after)
- Optimistic UI updates using React Query
- Mocked API layer using Mock Service Worker (MSW)

---

## Tech Stack

- **React + TypeScript**
- **Vite**
- **Tailwind CSS**
- **React Query**
- **Mock Service Worker (MSW)**

---

## Notes

This project uses MSW to simulate backend APIs for demonstration purposes.
The focus is entirely on frontend behavior, UX, and state management patterns commonly used in internal tools.

---


## Deploying on Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. In Vercel, create a new project and import the repo.
3. Vercel will automatically use `vercel.json` with:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy.

The `rewrites` rule routes all paths to `index.html`, which is required for SPA-style client-side navigation.

---

## Screenshots

_(Add screenshots here after deployment)_

---

## Author

Harshal Patel