import { useState } from "react";
import { AppHeader } from "./components/app-header";
import { BottomNavigation } from "./components/bottom-navigation";
import { HomeTab } from "./components/home-tab";
import { ExploreTab } from "./components/explore-tab";
import { CalendarTab } from "./components/calendar-tab";
import { NotificationsTab } from "./components/notifications-tab";
import { ProfileTab } from "./components/profile-tab";
import {
  mockActivities,
  mockNotifications,
  mockTimetable,
  mockUser,
} from "./components/mock-data";
import type {
  Notification,
  NotificationType,
  TimetableEntry,
  User,
} from "./components/mock-data";
import type { Activity } from "./components/activity-card";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner";
import { describeConflicts } from "./utils/schedule";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [activities, setActivities] = useState(mockActivities);
  const [notifications, setNotifications] =
    useState<Notification[]>(mockNotifications);
  const [user, setUser] = useState<User>(mockUser);
  const [timetable] = useState<TimetableEntry[]>(mockTimetable);

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  const prependNotification = (
    title: string,
    message: string,
    type: NotificationType,
  ) => {
    const suffix = Math.random().toString(36).slice(2, 8);
    setNotifications(prev => [
      {
        id: `${type}-${Date.now()}-${suffix}`,
        title,
        message,
        time: "Just now",
        type,
        read: false,
      },
      ...prev.slice(0, 19),
    ]);
  };

  const handleJoinActivity = (activityId: string) => {
    let joined = false;
    let updatedActivity: Activity | undefined;

    setActivities(prevActivities =>
      prevActivities.map(activity => {
        if (activity.id !== activityId || activity.isJoined) {
          return activity;
        }

        joined = true;
        updatedActivity = {
          ...activity,
          isJoined: true,
          participants: Math.min(
            activity.participants + 1,
            activity.maxParticipants,
          ),
        };

        return updatedActivity;
      }),
    );

    if (joined && updatedActivity) {
      setUser(prev => ({
        ...prev,
        joinedActivities: prev.joinedActivities + 1,
      }));

      const conflictingClasses = describeConflicts(
        updatedActivity,
        timetable,
      );

      prependNotification(
        `Joined ${updatedActivity.title}`,
        `See you ${updatedActivity.date === "Today" ? "today" : `on ${updatedActivity.date}`} at ${updatedActivity.time} in ${updatedActivity.location}.`,
        "reminder",
      );
      toast.success("Successfully joined activity!", {
        description: "You'll receive reminders before it starts.",
      });

      if (conflictingClasses.length > 0) {
        const conflictSummary = conflictingClasses
          .map(entry => `${entry.subject} (${entry.time})`)
          .join(", ");

        prependNotification(
          `Schedule clash: ${updatedActivity.title}`,
          `Overlaps with ${conflictSummary}. Review your timetable to adjust.`,
          "general",
        );

        toast.warning("Heads up! This clashes with your timetable.", {
          description: conflictSummary,
        });
      }
    }
  };

  const handleLeaveActivity = (activityId: string) => {
    let left = false;
    let updatedActivity: Activity | undefined;

    setActivities(prevActivities =>
      prevActivities.map(activity => {
        if (activity.id !== activityId || !activity.isJoined) {
          return activity;
        }

        left = true;
        updatedActivity = {
          ...activity,
          isJoined: false,
          participants: Math.max(activity.participants - 1, 0),
        };

        return updatedActivity;
      }),
    );

    if (left && updatedActivity) {
      setUser(prev => ({
        ...prev,
        joinedActivities: Math.max(prev.joinedActivities - 1, 0),
      }));
      prependNotification(
        `Left ${updatedActivity.title}`,
        "We've paused reminders for this activity. Jump back in anytime from Explore.",
        "social",
      );
      toast.success("Left activity", {
        description: "You can rejoin anytime from the explore page.",
      });
    }
  };

  const handleMarkNotificationAsRead = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification,
      ),
    );
  };

  const handleMarkAllNotificationsAsRead = () => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.read ? notification : { ...notification, read: true },
      ),
    );
  };

  const handleDeleteNotification = (notificationId: string) => {
    setNotifications(prev =>
      prev.filter(notification => notification.id !== notificationId),
    );
    toast.success("Notification deleted");
  };

  const handleUpdateProfile = (updates: Partial<User>) => {
    setUser(prev => ({ ...prev, ...updates }));
    toast.success("Profile updated successfully!");
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case "home":
        return (
          <HomeTab
            activities={activities}
            timetable={timetable}
            user={user}
            onJoinActivity={handleJoinActivity}
            onLeaveActivity={handleLeaveActivity}
          />
        );
      case "explore":
        return (
          <ExploreTab
            activities={activities}
            timetable={timetable}
            onJoinActivity={handleJoinActivity}
            onLeaveActivity={handleLeaveActivity}
          />
        );
      case "calendar":
        return (
          <CalendarTab
            activities={activities}
            timetable={timetable}
            onJoinActivity={handleJoinActivity}
            onLeaveActivity={handleLeaveActivity}
          />
        );
      case "notifications":
        return (
          <NotificationsTab
            notifications={notifications}
            onMarkAsRead={handleMarkNotificationAsRead}
            onMarkAllAsRead={handleMarkAllNotificationsAsRead}
            onDeleteNotification={handleDeleteNotification}
          />
        );
      case "profile":
        return (
          <ProfileTab
            activities={activities}
            timetable={timetable}
            user={user}
            onUpdateProfile={handleUpdateProfile}
          />
        );
      default:
        return (
          <HomeTab
            activities={activities}
            timetable={timetable}
            user={user}
            onJoinActivity={handleJoinActivity}
            onLeaveActivity={handleLeaveActivity}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* App Header */}
      <AppHeader />
      
      {/* Main Content */}
      <main className="pb-20 px-4 pt-6 max-w-lg mx-auto">
        {renderActiveTab()}
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation
        activeTab={activeTab}
        onTabChange={setActiveTab}
        notificationCount={unreadNotificationsCount}
      />

      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
}
