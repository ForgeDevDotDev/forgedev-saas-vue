# Known Issues — ForgeDev SaaS Vue Frontend

This codebase contains intentional bugs and incomplete features for practice purposes.

## Authentication Issues

1. **Settings page bypasses auth** — The `/settings` route is missing `meta.requiresAuth` in the router, making it accessible without login. See `src/router/index.ts`.
2. **Admin check is naive** — `isAdmin` getter in the auth store just checks if the email contains "admin" instead of checking actual permissions. See `src/stores/auth.ts`.

## UI/UX Issues

3. **No drag-and-drop on widgets** — The WidgetGrid is a static grid with a TODO about implementing drag-and-drop. See `src/components/WidgetGrid.vue`.
4. **Mock charts** — LineChart and BarChart render divs with heights instead of using a real charting library. See `src/components/LineChart.vue` and `src/components/BarChart.vue`.
5. **Missing loading states** — Most views don't show loading indicators while fetching data. Only DashboardView has a loading state.
6. **No dark mode** — Settings has a theme toggle but it doesn't actually apply dark styles. See `src/components/SettingsForm.vue`.

## Data/Pagination Issues

7. **Broken pagination** — Analytics data table pagination doesn't work correctly — page state gets stale. See `src/stores/analytics.ts` and `src/components/DataTable.vue`.
8. **Inconsistent date formatting** — Some places use `toLocaleDateString`, others use manual formatting. See `src/components/UserList.vue` and `src/components/DataTable.vue`.

## Code Quality

9. **Inline styles** — SettingsForm component has some inline style usage that should be in scoped CSS.
10. **Widget data is mocked** — WidgetGrid returns random mock data instead of fetching from the analytics API.
11. **TODO comments** — Multiple TODO/FIXME comments scattered through the codebase.
12. **No error boundary** — API errors are logged to console but not shown to the user in most views.
