```
src/
  app/
    page.tsx               # Welcome Page
    about/page.tsx         # About Us Page
    login/page.tsx         # Login Page
    dashboard/
      layout.tsx           # Dashboard Shell (Sidebar)
      page.tsx             # Dashboard Home/Stats
      books/
      planner/
      planner-2/
  components/
    ui/                    # shadcn/ui components (Button, Card, etc.)
  lib/
    books.json
    planner1.json
    planner2.json
    db.ts                  # Utility functions for reading/writing JSON files
  styles/
    globals.css
tailwind.config.js
```