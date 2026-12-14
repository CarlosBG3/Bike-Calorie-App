/**
 * Hardcoded ride data for the demo build.
 *
 * Nothing here is persisted or fetched — every screen reads from these
 * constants so the app can be shown without a backend.
 */

export type RideType = 'Road' | 'Trail' | 'Commute';

export type Ride = {
  id: string;
  day: string;
  date: string;
  type: RideType;
  km: number;
  minutes: number;
  kcal: number;
};

export const RIDER = {
  name: 'Carlo',
  weightKg: 72,
  dailyKcalGoal: 600,
  weeklyKcalGoal: 2500,
  weeklyKmGoal: 100,
} as const;

export const TODAY_RIDE = {
  type: 'Road' as RideType,
  km: 18.6,
  minutes: 52,
  kcal: 412,
  elevationM: 145,
  avgSpeedKmh: 21.5,
};

export const RECENT_RIDES: Ride[] = [
  { id: 'r1', day: 'Today', date: 'Dec 13', type: 'Road', km: 18.6, minutes: 52, kcal: 412 },
  { id: 'r2', day: 'Friday', date: 'Dec 12', type: 'Commute', km: 9.4, minutes: 28, kcal: 186 },
  { id: 'r3', day: 'Wednesday', date: 'Dec 10', type: 'Trail', km: 22.1, minutes: 74, kcal: 508 },
  { id: 'r4', day: 'Tuesday', date: 'Dec 9', type: 'Commute', km: 11.1, minutes: 31, kcal: 204 },
  { id: 'r5', day: 'Sunday', date: 'Dec 7', type: 'Road', km: 34.2, minutes: 96, kcal: 780 },
];

export const WEEK = [
  { day: 'Mon', km: 0, kcal: 0, rides: 0 },
  { day: 'Tue', km: 11.1, kcal: 204, rides: 1 },
  { day: 'Wed', km: 22.1, kcal: 508, rides: 1 },
  { day: 'Thu', km: 0, kcal: 0, rides: 0 },
  { day: 'Fri', km: 9.4, kcal: 186, rides: 1 },
  { day: 'Sat', km: 0, kcal: 0, rides: 0 },
  { day: 'Sun', km: 18.6, kcal: 412, rides: 1 },
];

export const TOTALS = {
  rides: 18,
  km: 264.8,
  minutes: 748,
  kcal: 7420,
  longestRideKm: 48.6,
  bestDay: 'Saturday',
  bestDayKm: 34.2,
  bestDayKcal: 780,
};

export const WEEK_TOTALS = {
  rides: 4,
  km: 61.2,
  kcal: 1310,
  minutes: 281,
  dailyAverageKm: 8.7,
};

/** Calories left to hit today's goal. */
export const kcalRemaining = Math.max(RIDER.dailyKcalGoal - TODAY_RIDE.kcal, 0);

/** Progress toward a goal as a 0–1 ratio. */
export function progress(value: number, goal: number) {
  if (goal <= 0) return 0;
  return Math.min(value / goal, 1);
}

/** 0.5 -> 50% */
export function percent(value: number, goal: number) {
  return Math.round(progress(value, goal) * 100);
}

export function formatKm(km: number) {
  return `${km.toFixed(1)} km`;
}

export function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return hours > 0 ? `${hours}h ${rest}m` : `${rest} min`;
}
