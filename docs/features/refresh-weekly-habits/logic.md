## Refresh Weekly Habits

- Runs when the app first loads (index.tsx)
- Retrieves all available capsules.a
- For each capsule, extract its `nextRefreshDate` and `selectedDays`.
- Check if `nextRefreshDate`belongs to this or next week.
  - If it's this week, exit function.
  - Else continue.

- Run `services\capsule-service.ts` (split createCapsule > completionLog section as a separated, reusable block)
