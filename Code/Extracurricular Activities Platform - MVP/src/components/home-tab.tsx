import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ActivityCard } from "./activity-card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { mockFriends } from "./mock-data";
import type { Activity } from "./activity-card";
import type { TimetableEntry, User } from "./mock-data";
import { describeConflicts } from "../utils/schedule";
import { Star, TrendingUp, Users, Calendar, AlertTriangle } from "lucide-react";

interface HomeTabProps {
  activities: Activity[];
  timetable: TimetableEntry[];
  user: User;
  onJoinActivity: (activityId: string) => void;
  onLeaveActivity: (activityId: string) => void;
}

export function HomeTab({
  activities,
  timetable,
  user,
  onJoinActivity,
  onLeaveActivity,
}: HomeTabProps) {
  const interestSet = new Set(user.interests.map(interest => interest.toLowerCase()));

  const recommendedActivities = activities
    .filter(activity => !activity.isJoined)
    .map(activity => {
      const tagMatches = activity.tags.reduce(
        (matches, tag) => matches + (interestSet.has(tag.toLowerCase()) ? 1 : 0),
        0,
      );

      return {
        activity,
        score: tagMatches,
        conflicts: describeConflicts(activity, timetable),
      };
    })
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      return b.activity.participants - a.activity.participants;
    })
    .slice(0, 4);

  const trendingActivities = [...activities]
    .sort((a, b) => b.participants - a.participants)
    .slice(0, 3)
    .map(activity => ({
      activity,
      conflicts: describeConflicts(activity, timetable),
    }));
  const recentFriendActivity = mockFriends.slice(0, 2);

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={user.avatar} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h2>Welcome back, {user.name.split(' ')[0]}!</h2>
              <p className="text-primary-foreground/80">
                {user.degreeProgram} • {user.year}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Calendar className="h-6 w-6 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold">{user.joinedActivities}</p>
            <p className="text-sm text-muted-foreground">Activities</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Users className="h-6 w-6 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold">{user.friendsCount}</p>
            <p className="text-sm text-muted-foreground">Friends</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Star className="h-6 w-6 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold">{user.badges.length}</p>
            <p className="text-sm text-muted-foreground">Badges</p>
          </CardContent>
        </Card>
      </div>

      {/* Today's Activities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Today's Activities
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {activities
              .filter(activity => activity.date === "Today")
              .map(activity => (
                <div key={activity.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">{activity.title}</h4>
                    <p className="text-sm text-muted-foreground">{activity.time} • {activity.location}</p>
                  </div>
                  <Badge variant={activity.isJoined ? "default" : "secondary"}>
                    {activity.isJoined ? "Joined" : "Available"}
                  </Badge>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Recommended for You */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Recommended for You
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Based on your interests in {user.interests.slice(0, 3).join(", ")}
            </p>
            {recommendedActivities.length > 0 ? (
              <div className="flex gap-4 overflow-x-auto pb-2">
                {recommendedActivities.map(({ activity, conflicts }) => (
                  <ActivityCard
                    key={activity.id}
                    activity={activity}
                    conflicts={conflicts}
                    onJoin={onJoinActivity}
                    onLeave={onLeaveActivity}
                    compact
                  />
                ))}
              </div>
            ) : (
              <div className="p-4 border border-dashed rounded-lg text-sm text-muted-foreground">
                We're lining up new recommendations based on your recent activity. Check the explore tab for fresh ideas in the meantime.
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Trending Activities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Trending This Week
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {trendingActivities.map(({ activity, conflicts }) => (
              <div key={activity.id} className="flex items-center gap-3 p-3 border rounded-lg">
                <div className="flex flex-col items-center justify-center w-12 h-12 bg-muted rounded-md">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="text-xs text-muted-foreground">
                    {activity.participants}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{activity.title}</p>
                  <p className="text-sm text-muted-foreground truncate">
                    {activity.date} • {activity.time} • {activity.location}
                  </p>
                  {conflicts.length > 0 && (
                    <div className="mt-1 flex items-center gap-1 text-xs text-destructive">
                      <AlertTriangle className="h-3 w-3" />
                      Clash with{" "}
                      {conflicts
                        .map(entry => entry.subject)
                        .slice(0, 2)
                        .join(", ")}
                      {conflicts.length > 2 ? "…" : ""}
                    </div>
                  )}
                </div>
                <Button
                  variant={activity.isJoined ? "outline" : "default"}
                  size="sm"
                  onClick={() =>
                    activity.isJoined
                      ? onLeaveActivity(activity.id)
                      : onJoinActivity(activity.id)
                  }
                >
                  {activity.isJoined ? "Leave" : "Join"}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Friend Activity Feed */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Friend Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentFriendActivity.map(friend => (
              <div key={friend.id} className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={friend.avatar} />
                  <AvatarFallback>{friend.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-medium">{friend.name}</span> {friend.recentActivity}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {friend.mutualActivities} mutual activities
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  View
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5" />
            Recent Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {user.badges.slice(0, 2).map((badge, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <div className="text-2xl">{badge.icon}</div>
                <div className="flex-1">
                  <h4 className="font-medium">{badge.name}</h4>
                  <p className="text-sm text-muted-foreground">{badge.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
