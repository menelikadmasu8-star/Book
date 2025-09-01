# Local Library Lore — Planner 2 (Performance Report)

This is the full implementation for the Planner 2 (Performance Report) section of "Local Library Lore", with Amharic labels, CRUD, signatures, and print support.

## Structure

- `src/app/dashboard/planner-2/page.tsx` — The main page with table, search/filter, empty state, signature fields, and integration.
- `src/app/dashboard/planner-2/Planner2FormDialog.tsx` — Dialog for adding/editing planner items.
- `src/app/dashboard/planner-2/actions.ts` — Server actions for CRUD and signature save/load.
- `src/lib/planner2Schema.ts` — Zod schema and type for planner items.
- `src/lib/planner2.json` — Data file for planner items.
- `src/lib/planner2_signatures.json` — Data file for signatures.

**Dependencies:**  
- Next.js (App Router, TypeScript)
- shadcn/ui (Dialog, Button, Card)
- Tailwind CSS
- Zod

---

## Usage

1. Add these files to your Next.js project.
2. Make sure `src/lib/` exists and is writeable by your dev server.
3. `npm run dev` and visit `/dashboard/planner-2`.

---

## Files