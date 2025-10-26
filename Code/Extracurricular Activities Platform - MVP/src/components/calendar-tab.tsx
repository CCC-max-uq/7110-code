import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import type { TimetableEntry } from "./mock-data";
import type { Activity } from "./activity-card";
import {
  Calendar,
  MapPin,
  Clock,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Users,
  BookOpen,
} from "lucide-react";
import { describeConflicts, resolveActivityDay } from "../utils/schedule";
import { DayCalendar } from "./day-calendar";

const FULL_WEEK_DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function normalizeDayLabel(label: string, baseDay: string) {
  const canonical = label.trim().toLowerCase();
  if (canonical === "today") {
    return baseDay;
  }
  if (canonical === "tomorrow") {
    const baseIndex = FULL_WEEK_DAYS.indexOf(baseDay);
    if (baseIndex === -1) return null;
    return FULL_WEEK_DAYS[(baseIndex + 1) % FULL_WEEK_DAYS.length];
  }
  const matchingDay = FULL_WEEK_DAYS.find(
    day => day.toLowerCase() === canonical,
  );
  return matchingDay ?? null;
}

interface CalendarTabProps {
  activities: Activity[];
  timetable: TimetableEntry[];
  onJoinActivity: (activityId: string) => void;
  onLeaveActivity: (activityId: string) => void;
}

export function CalendarTab({
  activities,
  timetable,
  onJoinActivity,
  onLeaveActivity,
}: CalendarTabProps) {
  const dayOptions = useMemo(() => {
    const available = new Set<string>();
    timetable.forEach(entry => {
      if (FULL_WEEK_DAYS.includes(entry.day)) {
        available.add(entry.day);
      }
    });

  activities.forEach(activity => {
      const todayName = FULL_WEEK_DAYS[new Date().getDay()];
      const resolved = normalizeDayLabel(activity.date, todayName);
      if (resolved && FULL_WEEK_DAYS.includes(resolved)) {
        available.add(resolved);
      } else if (FULL_WEEK_DAYS.includes(activity.date)) {
        available.add(activity.date);
      }
    });

    const ordered = FULL_WEEK_DAYS.filter(day => available.has(day));
    return ordered.length > 0 ? ordered : FULL_WEEK_DAYS;
  }, [activities, timetable]);

  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  useEffect(() => {
    setSelectedDayIndex(0);
  }, [dayOptions]);

  const selectedDayName = dayOptions[selectedDayIndex] ?? FULL_WEEK_DAYS[new Date().getDay()];

  const selectedDayTimetable = useMemo(
    () => timetable.filter(entry => entry.day === selectedDayName),
    [timetable, selectedDayName],
  );

  const selectedDayActivities = useMemo(
    () =>
      activities
        .filter(activity => {
          const normalized = normalizeDayLabel(activity.date, selectedDayName);
          return normalized === selectedDayName;
        })
        .map(activity => ({
          activity,
          conflicts: describeConflicts(activity, timetable),
        })),
    [activities, selectedDayName, timetable],
  );

  const upcomingActivities = useMemo(
    () =>
      activities
        .filter(activity => {
          const normalized = normalizeDayLabel(activity.date, selectedDayName);
          return normalized !== selectedDayName;
        })
        .map(activity => ({
          activity,
          conflicts: describeConflicts(activity, timetable),
        })),
    [activities, selectedDayName, timetable],
  );

  const navigateDayIndex = (direction: "prev" | "next") => {
    const total = dayOptions.length;
    if (total === 0) {
      return;
    }
    setSelectedDayIndex(prev => {
      if (direction === "next") {
        return (prev + 1) % total;
      }
      return (prev - 1 + total) % total;
    });
  };

  const todayLabel = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              <CardTitle>My Schedule</CardTitle>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => navigateDayIndex("prev")}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm font-semibold text-foreground">
                {selectedDayName}
              </span>
              <Button variant="outline" size="sm" onClick={() => navigateDayIndex("next")}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => {
              const todayName = FULL_WEEK_DAYS[new Date().getDay()];
              const index = dayOptions.indexOf(todayName);
              setSelectedDayIndex(index === -1 ? 0 : index);
            }}
          >
            Go to Today <span className="ml-2 text-xs text-muted-foreground">({todayLabel})</span>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              {selectedDayName} Timeline
            </CardTitle>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <span className="h-3 w-3 rounded-sm bg-sky-500" />
                Class
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-3 w-3 rounded-sm bg-emerald-500" />
                Activity
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-3 w-3 rounded-sm border border-destructive bg-destructive/20" />
                Clash
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <DayCalendar
            timetable={timetable}
            activities={activities}
            dayName={selectedDayName}
            baseDayName={selectedDayName}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Sessions Today
          </CardTitle>
        </CardHeader>
        <CardContent>
          {selectedDayTimetable.length === 0 && selectedDayActivities.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Nothing planned yet. Explore new activities to fill your day.
            </p>
          ) : (
            <div className="space-y-3">
              {selectedDayTimetable.map(item => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 rounded-lg border border-sky-200 bg-sky-50 p-3"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                    <BookOpen className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{item.subject}</h4>
                    <p className="text-sm text-muted-foreground">{item.time}</p>
                    <p className="text-sm text-muted-foreground">{item.location}</p>
                  </div>
                  <Badge variant="secondary">Academic</Badge>
                </div>
              ))}

              {selectedDayActivities.map(({ activity, conflicts }) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                    <Users className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{activity.title}</h4>
                    <p className="text-sm text-muted-foreground">{activity.time}</p>
                    <p className="text-sm text-muted-foreground">{activity.location}</p>
                    {conflicts.length > 0 && (
                      <div className="mt-2 flex items-center gap-2 text-xs text-destructive">
                        <AlertTriangle className="h-4 w-4" />
                        <span>Clash with {conflicts.map(entry => entry.subject).join(", ")}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge variant={activity.isJoined ? "default" : "secondary"}>
                      {activity.isJoined ? "Joined" : activity.category}
                    </Badge>
                    {activity.isJoined ? (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onLeaveActivity(activity.id)}
                      >
                        Leave
                      </Button>
                    ) : (
                      <Button size="sm" onClick={() => onJoinActivity(activity.id)}>
                        Join
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Upcoming Activities
          </CardTitle>
        </CardHeader>
        <CardContent>
          {upcomingActivities.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              You&apos;re all caught up. Browse the explore tab for more opportunities.
            </p>
          ) : (
            <div className="space-y-3">
              {upcomingActivities.map(({ activity, conflicts }) => {
                const dayLabel = resolveActivityDay(activity.date) ?? activity.date;
                return (
                  <div key={activity.id} className="flex items-start gap-3 rounded-lg border p-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                      <Calendar className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground">{activity.title}</h4>
                      <div className="mt-1 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <span>
                          {dayLabel} • {activity.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {activity.location}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge variant="outline">{activity.category}</Badge>
                      {conflicts.length > 0 && (
                        <Badge variant="destructive" className="flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3" />
                          Clash
                        </Badge>
                      )}
                      <Button
                        size="sm"
                        variant={activity.isJoined ? "outline" : "default"}
                        onClick={() =>
                          activity.isJoined
                            ? onLeaveActivity(activity.id)
                            : onJoinActivity(activity.id)
                        }
                      >
                        {activity.isJoined ? "Leave" : "Join"}
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-900/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-2">
            <div className="text-yellow-600 dark:text-yellow-400">⚠️</div>
            <div>
              <h4 className="font-medium">Schedule Integration</h4>
              <p className="text-sm text-muted-foreground">
                We cross-check your academic timetable to warn you about clashes before you
                commit to new activities.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
