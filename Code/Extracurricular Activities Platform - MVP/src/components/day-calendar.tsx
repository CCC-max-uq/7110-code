import { useMemo } from "react";
import clsx from "clsx";
import type { Activity } from "./activity-card";
import type { TimetableEntry } from "./mock-data";
import { Badge } from "./ui/badge";
import { AlertTriangle } from "lucide-react";
import {
  DEFAULT_ACTIVITY_DURATION_MINUTES,
  describeConflicts,
  extractTimeRange,
  parseTimeToMinutes,
} from "../utils/schedule";

const START_MINUTES = 7 * 60; // 7:00 AM
const END_MINUTES = 22 * 60; // 10:00 PM
const TOTAL_RANGE = END_MINUTES - START_MINUTES;
const GRID_HEIGHT = 600; // px
const FULL_WEEK_DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

interface DayCalendarProps {
  timetable: TimetableEntry[];
  activities: Activity[];
  dayName: string;
  baseDayName: string;
}

interface DaySlot {
  id: string;
  title: string;
  subtitle: string;
  type: "class" | "activity";
  startMinutes: number;
  endMinutes: number;
  conflicts: string[];
}

function ensureRange(time: string) {
  const range = extractTimeRange(time);
  if (range) {
    return range;
  }

  const startMinutes = parseTimeToMinutes(time);
  return {
    startMinutes,
    endMinutes: startMinutes + DEFAULT_ACTIVITY_DURATION_MINUTES,
  };
}

function minutesToLabel(minutesTotal: number) {
  const hours = Math.floor(minutesTotal / 60);
  const mins = minutesTotal % 60;
  const period = hours >= 12 ? "PM" : "AM";
  const displayHour = ((hours + 11) % 12) + 1;
  return `${displayHour}:${mins.toString().padStart(2, "0")} ${period}`;
}

function normalizeDayForTimeline(label: string, baseDay: string) {
  const canonical = label.trim().toLowerCase();
  if (canonical === "today") {
    return baseDay;
  }
  if (canonical === "tomorrow") {
    const baseIndex = FULL_WEEK_DAYS.indexOf(baseDay);
    if (baseIndex === -1) {
      return null;
    }
    return FULL_WEEK_DAYS[(baseIndex + 1) % FULL_WEEK_DAYS.length];
  }

  const match = FULL_WEEK_DAYS.find(
    day => day.toLowerCase() === canonical,
  );
  return match ?? null;
}

export function DayCalendar({
  timetable,
  activities,
  dayName,
  baseDayName,
}: DayCalendarProps) {
  const events = useMemo<DaySlot[]>(() => {
    const classSlots = timetable
      .filter(entry => entry.day === dayName)
      .map(entry => {
        const range = ensureRange(entry.time);
        return {
          id: `class-${entry.id}`,
          title: entry.subject,
          subtitle: entry.location,
          type: "class" as const,
          startMinutes: range.startMinutes,
          endMinutes: range.endMinutes,
          conflicts: [] as string[],
        };
      });

    const activitySlots = activities
      .filter(activity => normalizeDayForTimeline(activity.date, baseDayName) === dayName)
      .map(activity => {
        const range = ensureRange(activity.time);
        const conflicts = describeConflicts(activity, timetable).map(
          entry => `${entry.subject} (${entry.time})`,
        );
        return {
          id: `activity-${activity.id}`,
          title: activity.title,
          subtitle: activity.location,
          type: "activity" as const,
          startMinutes: range.startMinutes,
          endMinutes: range.endMinutes,
          conflicts,
        };
      });

    return [...classSlots, ...activitySlots].filter(
      slot => slot.endMinutes > START_MINUTES && slot.startMinutes < END_MINUTES,
    );
  }, [activities, baseDayName, dayName, timetable]);

  const hourMarkers = useMemo(() => {
    const markers: { label: string; offset: number }[] = [];
    for (let minute = START_MINUTES; minute <= END_MINUTES; minute += 60) {
      markers.push({
        label: minutesToLabel(minute),
        offset: ((minute - START_MINUTES) / TOTAL_RANGE) * GRID_HEIGHT,
      });
    }
    return markers;
  }, []);

  if (events.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-muted-foreground/40 bg-muted/30 p-6 text-sm text-muted-foreground">
        Nothing scheduled for this day yet. Join an activity or add a class to see it here.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <div className="grid grid-cols-[72px_minmax(0,1fr)]">
        <div className="relative border-r bg-muted/40">
          {hourMarkers.map(marker => (
            <div
              key={marker.label}
              className="absolute left-0 right-0 -translate-y-1/2 px-3 text-right text-[11px] font-semibold text-muted-foreground"
              style={{ top: `${marker.offset}px` }}
            >
              {marker.label}
            </div>
          ))}
        </div>
        <div className="relative">
          <div className="absolute inset-0">
            {hourMarkers.map(marker => (
              <div
                key={marker.label}
                className="absolute left-0 right-0 h-px bg-border/60"
                style={{ top: `${marker.offset}px` }}
              />
            ))}
          </div>

          <div className="relative h-[600px]">
            {events.map(event => {
              const boundedStart = Math.max(
                0,
                event.startMinutes - START_MINUTES,
              );
              const boundedEnd = Math.min(
                TOTAL_RANGE,
                event.endMinutes - START_MINUTES,
              );
              const top = (boundedStart / TOTAL_RANGE) * GRID_HEIGHT;
              const height = Math.max(
                ((boundedEnd - boundedStart) / TOTAL_RANGE) * GRID_HEIGHT,
                40,
              );

              return (
                <div
                  key={event.id}
                  className={clsx(
                    "absolute left-2 right-2 rounded-lg border p-3 shadow-sm transition hover:shadow-md",
                    event.type === "class"
                      ? "border-sky-200 bg-sky-50"
                      : "border-emerald-200 bg-emerald-50",
                    event.conflicts.length > 0 && "border-destructive bg-destructive/15",
                  )}
                  style={{ top: `${top}px`, height: `${height}px` }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {event.title}
                      </p>
                      <p className="text-xs text-muted-foreground">{event.subtitle}</p>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        event.type === "class"
                          ? "border-sky-300 bg-sky-100 text-sky-700"
                          : "border-emerald-300 bg-emerald-100 text-emerald-700"
                      }
                    >
                      {event.type === "class" ? "Class" : "Activity"}
                    </Badge>
                  </div>
                  <p className="mt-2 text-xs font-semibold text-foreground">
                    {minutesToLabel(event.startMinutes)} –{" "}
                    {minutesToLabel(event.endMinutes)}
                  </p>
                  {event.conflicts.length > 0 && (
                    <div className="mt-2 flex items-center gap-2 text-xs text-destructive">
                      <AlertTriangle className="h-4 w-4" />
                      <span>Clash with {event.conflicts.join(", ")}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
