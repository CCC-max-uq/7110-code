import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Bell, BellRing, Settings, Check, X, Clock, Users, TrendingUp } from "lucide-react";
import type { Notification } from "./mock-data";

interface NotificationsTabProps {
  notifications: Notification[];
  onMarkAsRead: (notificationId: string) => void;
  onMarkAllAsRead: () => void;
  onDeleteNotification: (notificationId: string) => void;
}

export function NotificationsTab({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onDeleteNotification,
}: NotificationsTabProps) {
  const [showSettings, setShowSettings] = useState(false);
  const [notificationSettings, setNotificationSettings] = useState({
    activityReminders: true,
    socialUpdates: true,
    recommendations: true,
    weeklyDigest: false,
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'reminder':
        return <Clock className="h-5 w-5 text-blue-600" />;
      case 'social':
        return <Users className="h-5 w-5 text-green-600" />;
      case 'recommendation':
        return <TrendingUp className="h-5 w-5 text-purple-600" />;
      default:
        return <Bell className="h-5 w-5 text-gray-600" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'reminder':
        return 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800';
      case 'social':
        return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800';
      case 'recommendation':
        return 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800';
      default:
        return 'bg-gray-50 dark:bg-gray-900/20 border-gray-200 dark:border-gray-800';
    }
  };

  if (showSettings) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Notification Settings
              </CardTitle>
              <Button variant="ghost" onClick={() => setShowSettings(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Activity Reminders</Label>
                  <p className="text-sm text-muted-foreground">
                    Get notified before your joined activities start
                  </p>
                </div>
                <Switch
                  checked={notificationSettings.activityReminders}
                  onCheckedChange={(checked) =>
                    setNotificationSettings(prev => ({ ...prev, activityReminders: checked }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Friend Activity Updates</Label>
                  <p className="text-sm text-muted-foreground">
                    See when friends join or create new activities
                  </p>
                </div>
                <Switch
                  checked={notificationSettings.socialUpdates}
                  onCheckedChange={(checked) =>
                    setNotificationSettings(prev => ({ ...prev, socialUpdates: checked }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Activity Recommendations</Label>
                  <p className="text-sm text-muted-foreground">
                    Get suggestions for activities based on your interests
                  </p>
                </div>
                <Switch
                  checked={notificationSettings.recommendations}
                  onCheckedChange={(checked) =>
                    setNotificationSettings(prev => ({ ...prev, recommendations: checked }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Weekly Activity Digest</Label>
                  <p className="text-sm text-muted-foreground">
                    Weekly summary of trending activities and your progress
                  </p>
                </div>
                <Switch
                  checked={notificationSettings.weeklyDigest}
                  onCheckedChange={(checked) =>
                    setNotificationSettings(prev => ({ ...prev, weeklyDigest: checked }))
                  }
                />
              </div>
            </div>

            <div className="pt-4 border-t">
              <Button className="w-full" onClick={() => setShowSettings(false)}>
                Save Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <BellRing className="h-5 w-5" />
              Notifications
              {unreadCount > 0 && (
                <Badge className="ml-2">
                  {unreadCount} new
                </Badge>
              )}
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setShowSettings(true)}>
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        {unreadCount > 0 && (
          <CardContent className="pt-0">
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full"
              onClick={onMarkAllAsRead}
            >
              Mark All as Read
            </Button>
          </CardContent>
        )}
      </Card>

      {/* Notifications List */}
      <div className="space-y-3">
        {notifications.map(notification => (
          <Card 
            key={notification.id} 
            className={`${getNotificationColor(notification.type)} ${
              !notification.read ? 'ring-2 ring-primary/20' : ''
            }`}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium">{notification.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {notification.message}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {notification.time}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 ml-2">
                      {!notification.read && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onMarkAsRead(notification.id)}
                        >
                          <Check className="h-4 w-4" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDeleteNotification(notification.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {notifications.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Bell className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-medium mb-2">No notifications yet</h3>
            <p className="text-muted-foreground">
              We'll notify you about activity reminders and friend updates
            </p>
          </CardContent>
        </Card>
      )}

      {/* Notification Tips */}
      <Card className="border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/20">
        <CardContent className="p-4">
          <div className="flex items-start gap-2">
            <Bell className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
            <div>
              <h4 className="font-medium">Stay Connected</h4>
              <p className="text-sm text-muted-foreground">
                Turn on notifications to never miss activity reminders, friend updates, or personalized recommendations.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
