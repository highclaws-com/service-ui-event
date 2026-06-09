# UI Event (Scheduled Tasks)

A frontend interface for managing scheduled tasks and events. Built with Vue 3, Vite, PrimeVue, and TailwindCSS.

## Environment Variables (Build Time)

The `Dockerfile` accepts the following build arguments which set Vite environment variables:
- `UI_BASE` (default: `/scheduled`): Sets `VITE_UI_BASE`.
- `API_BASE` (default: `/event`): Sets `VITE_API_BASE`.
- `UI_LAYOUT_DEBUG` (default: `false`): Sets `VITE_UI_LAYOUT_DEBUG`.
