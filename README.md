# ForgeDev SaaS Analytics — Vue Frontend

Vue 3 + Vite + TypeScript + Pinia frontend for the ForgeDev SaaS analytics platform.

## Features

- **Authentication** with login and registration
- **Dashboard** with customizable widget grid
- **Analytics** view with charts and data tables
- **Team management** with member invitations
- **Settings** for tenant configuration
- **User management** (admin only)

## Tech Stack

- Vue 3 with Composition API
- Vite — Build tool
- TypeScript — Type safety
- Pinia — State management
- Vue Router — Routing
- Axios — HTTP client

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server (requires backend running on port 3000)
npm run dev
```

## Views

| Route | View | Description |
|-------|------|-------------|
| `/login` | LoginView | Login and registration |
| `/dashboard` | DashboardView | Customizable widget grid |
| `/analytics` | AnalyticsView | Charts and event data tables |
| `/team` | TeamManagementView | Team member list and invitations |
| `/settings` | SettingsView | Tenant settings |
| `/users` | UserManagementView | User CRUD (admin only) |

## Components

- `LineChart` — Mock line chart (div-based, TODO: integrate real charting lib)
- `BarChart` — Mock bar chart
- `DataTable` — Sortable table with pagination
- `WidgetGrid` — Dashboard widget grid layout
- `InviteForm` — Team member invitation form
- `RoleBadge` — Role display badge
- `UserList` — User list with role display
- `SettingsForm` — Tenant settings form

## Known Issues

See `KNOWN-ISSUES.md` for a list of bugs and incomplete features suitable for practice.

## License

See `LICENSE` and `CLA.md` for licensing information.
