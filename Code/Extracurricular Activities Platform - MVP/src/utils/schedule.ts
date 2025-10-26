import type { Activity } from "../components/activity-card";
import type { TimetableEntry } from "../components/mock-data";

export const DEFAULT_ACTIVITY_DURATION_MINUTES = 90;

interface TimeRange {
  startMinutes: number;
  endMinutes: number;
}

const TIME_RANGE_REGEX =
  /(\d{1,2}:\d{2}\s*(?:AM|PM))(?:\s*-\s*(\d{1,2}:\d{2}\s*(?:AM|PM)))?/i;

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function parseTimeToMinutes(time: string): number {
  const trimmed = time.trim().toUpperCase();
  const [hourPart, minutePartWithPeriod] = trimmed.split(":");
  const minutesPart = minutePartWithPeriod.slice(0, 2);
  const period = minutePartWithPeriod.slice(2).trim();

  let hours = parseInt(hourPart, 10);
  const minutes = parseInt(minutesPart, 10);

  if (period === "AM") {
    if (hours === 12) {
      hours = 0;
    }
  } else if (period === "PM") {
    if (hours !== 12) {
      hours += 12;
    }
  }

  return hours * 60 + minutes;
}

export function extractTimeRange(timeString: string): TimeRange | null {
  const match = timeString.match(TIME_RANGE_REGEX);
  if (!match) {
    return null;
  }

  const start = parseTimeToMinutes(match[1]);
  const end = match[2]
    ? parseTimeToMinutes(match[2])
    : start + DEFAULT_ACTIVITY_DURATION_MINUTES;

  return {
    startMinutes: start,
    endMinutes: end,
  };
}

export function resolveActivityDay(
  dateLabel: string,
  referenceDate: Date = new Date(),
): string | null {
  const canonical = dateLabel.trim().toLowerCase();

  if (canonical === "today") {
    return DAY_NAMES[referenceDate.getDay()];
  }

  if (canonical === "tomorrow") {
    const tomorrow = new Date(referenceDate);
    tomorrow.setDate(referenceDate.getDate() + 1);
    return DAY_NAMES[tomorrow.getDay()];
  }

  const matchedDay = DAY_NAMES.find(day => day.toLowerCase() === canonical);
  return matchedDay ?? null;
}

export function hasScheduleConflict(
  activity: Activity,
  timetable: TimetableEntry[],
  referenceDate?: Date,
): boolean {
  const activityRange = extractTimeRange(activity.time);
  if (!activityRange) {
    return false;
  }

  const activityDay = resolveActivityDay(activity.date, referenceDate);
  if (!activityDay) {
    return false;
  }

  return timetable.some(entry => {
    if (entry.day !== activityDay) {
      return false;
    }

    const classRange = extractTimeRange(entry.time);
    if (!classRange) {
      return false;
    }

    const overlaps =
      activityRange.startMinutes < classRange.endMinutes &&
      classRange.startMinutes < activityRange.endMinutes;

    return overlaps;
  });
}

export function describeConflicts(
  activity: Activity,
  timetable: TimetableEntry[],
  referenceDate?: Date,
): TimetableEntry[] {
  if (!hasScheduleConflict(activity, timetable, referenceDate)) {
    return [];
  }

  const activityDay = resolveActivityDay(activity.date, referenceDate);
  const activityRange = extractTimeRange(activity.time);
  if (!activityDay || !activityRange) {
    return [];
  }

  return timetable.filter(entry => {
    if (entry.day !== activityDay) {
      return false;
    }

    const classRange = extractTimeRange(entry.time);
    if (!classRange) {
      return false;
    }

    return (
      activityRange.startMinutes < classRange.endMinutes &&
      classRange.startMinutes < activityRange.endMinutes
    );
  });
}
