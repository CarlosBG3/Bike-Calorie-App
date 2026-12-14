# Bike Calorie Tracker

Expo Router app that tracks calories burned on the bike. Green for progress,
red for anything short of a goal. All ride data is hardcoded for the demo.

## Screens

- **Ride** (`src/app/(app)/index.tsx`) — today's calories, distance, daily goal
- **Log** (`src/app/(app)/today.tsx`) — today, this week, recent rides
- **Week** (`src/app/(app)/weekly.tsx`) — weekly goal and day-by-day breakdown
- **Stats** (`src/app/(app)/stats.tsx`) — lifetime totals and best day
- **Settings** (`src/app/(app)/settings.tsx`) — read-only rider profile and goals

## Getting started

```bash
npm install
npm start
```

`npm run typecheck` type-checks the project and `npm run lint` runs Expo lint.

## Where the numbers live

Hardcoded rides, rider profile and goal helpers are in
`src/constants/rides.ts`. Colors (green/red palette, light and dark) are in
`src/constants/theme.ts`.
