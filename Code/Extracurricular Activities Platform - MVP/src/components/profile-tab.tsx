import { ChangeEvent, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Progress } from "./ui/progress";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Switch } from "./ui/switch";
import type { Activity } from "./activity-card";
import type { TimetableEntry, User } from "./mock-data";
import { describeConflicts } from "../utils/schedule";
import { 
  User, 
  Star, 
  Calendar, 
  Users, 
  Settings, 
  Edit3, 
  Trophy, 
  Target,
  Heart,
  MapPin,
  Mail,
  GraduationCap,
  Save,
  X,
  AlertTriangle
} from "lucide-react";

interface ProfileTabProps {
  activities: Activity[];
  timetable: TimetableEntry[];
  user: User;
  onUpdateProfile: (updates: Partial<User>) => void;
}

export function ProfileTab({ activities, timetable, user, onUpdateProfile }: ProfileTabProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [editForm, setEditForm] = useState({
    name: user.name,
    email: user.email,
    interests: user.interests.join(", "),
    bio: "Passionate about technology and outdoor activities. Always looking for new adventures and learning opportunities!"
  });
  const [avatarPreview, setAvatarPreview] = useState<string>(user.avatar);

  const [privacySettings, setPrivacySettings] = useState({
    showActivities: true,
    showFriends: true,
    showAchievements: true,
    allowFriendRequests: true,
  });

  const userActivities = activities.filter(activity => activity.isJoined);
  const completionRate = user.joinedActivities
    ? Math.min(100, Math.round((userActivities.length / user.joinedActivities) * 100))
    : 0;
  const conflictingActivities = userActivities.filter(
    activity => describeConflicts(activity, timetable).length > 0,
  );

  const handleAvatarChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatarPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleStartEditing = () => {
    setEditForm({
      name: user.name,
      email: user.email,
      interests: user.interests.join(", "),
      bio: editForm.bio,
    });
    setAvatarPreview(user.avatar);
    setIsEditing(true);
  };

  const handleSaveProfile = () => {
    onUpdateProfile({
      name: editForm.name,
      email: editForm.email,
      interests: editForm.interests.split(',').map(i => i.trim()),
      avatar: avatarPreview,
    });
    setIsEditing(false);
  };

  if (showSettings) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Privacy Settings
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
                  <Label>Show My Activities</Label>
                  <p className="text-sm text-muted-foreground">
                    Let friends see activities you've joined
                  </p>
                </div>
                <Switch
                  checked={privacySettings.showActivities}
                  onCheckedChange={(checked) =>
                    setPrivacySettings(prev => ({ ...prev, showActivities: checked }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Show Friend List</Label>
                  <p className="text-sm text-muted-foreground">
                    Display your friends on your profile
                  </p>
                </div>
                <Switch
                  checked={privacySettings.showFriends}
                  onCheckedChange={(checked) =>
                    setPrivacySettings(prev => ({ ...prev, showFriends: checked }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Show Achievements</Label>
                  <p className="text-sm text-muted-foreground">
                    Display badges and accomplishments
                  </p>
                </div>
                <Switch
                  checked={privacySettings.showAchievements}
                  onCheckedChange={(checked) =>
                    setPrivacySettings(prev => ({ ...prev, showAchievements: checked }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Allow Friend Requests</Label>
                  <p className="text-sm text-muted-foreground">
                    Let other users send you friend requests
                  </p>
                </div>
                <Switch
                  checked={privacySettings.allowFriendRequests}
                  onCheckedChange={(checked) =>
                    setPrivacySettings(prev => ({ ...prev, allowFriendRequests: checked }))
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

  if (isEditing) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Edit3 className="h-5 w-5" />
                Edit Profile
              </CardTitle>
              <Button variant="ghost" onClick={() => setIsEditing(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarChange}
            />

            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={avatarPreview} />
                <AvatarFallback>{(editForm.name || user.name).charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  Upload a new profile photo.
                </p>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Upload Photo
                  </Button>
                  {avatarPreview !== user.avatar && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setAvatarPreview(user.avatar)}
                    >
                      Reset
                    </Button>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={editForm.name}
                onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={editForm.email}
                onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="interests">Interests (comma-separated)</Label>
              <Input
                id="interests"
                value={editForm.interests}
                onChange={(e) => setEditForm(prev => ({ ...prev, interests: e.target.value }))}
                placeholder="Technology, Sports, Music, Art"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                value={editForm.bio}
                onChange={(e) => setEditForm(prev => ({ ...prev, bio: e.target.value }))}
                placeholder="Tell others about yourself..."
                rows={4}
              />
            </div>

            <div className="flex gap-2 pt-4">
              <Button onClick={handleSaveProfile} className="flex-1">
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsEditing(false);
                  setEditForm({
                    name: user.name,
                    email: user.email,
                    interests: user.interests.join(", "),
                    bio: editForm.bio,
                  });
                  setAvatarPreview(user.avatar);
                }}
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={user.avatar} />
              <AvatarFallback className="text-xl">{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h2>{user.name}</h2>
                  <div className="flex items-center gap-4 text-muted-foreground mt-1">
                    <span className="flex items-center gap-1">
                      <GraduationCap className="h-4 w-4" />
                      {user.degreeProgram}
                    </span>
                    <span>{user.year}</span>
                  </div>
                  <p className="flex items-center gap-1 text-muted-foreground mt-1">
                    <Mail className="h-4 w-4" />
                    {user.email}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleStartEditing}>
                    <Edit3 className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setShowSettings(true)}>
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <p className="text-sm mt-3">
                Passionate about technology and outdoor activities. Always looking for new adventures and learning opportunities!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {conflictingActivities.length > 0 && (
        <Card className="border-destructive/30 bg-destructive/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              Schedule Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              The following activities overlap with your academic timetable. Consider rescheduling or swapping sessions.
            </p>
            <div className="space-y-3">
              {conflictingActivities.map(activity => {
                const clashes = describeConflicts(activity, timetable);
                return (
                  <div key={activity.id} className="flex items-start gap-3 p-3 border border-destructive/40 rounded-lg">
                    <div className="flex-shrink-0">
                      <AlertTriangle className="h-5 w-5 text-destructive mt-1" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{activity.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {activity.date} • {activity.time} • {activity.location}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Clashes with{" "}
                        {clashes
                          .map(entry => `${entry.subject} (${entry.time})`)
                          .join(", ")}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Overview */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Calendar className="h-6 w-6 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold">{user.joinedActivities}</p>
            <p className="text-sm text-muted-foreground">Activities Joined</p>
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
            <Trophy className="h-6 w-6 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold">{user.badges.length}</p>
            <p className="text-sm text-muted-foreground">Achievements</p>
          </CardContent>
        </Card>
      </div>

      {/* Interests */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5" />
            Interests
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {user.interests.map(interest => (
              <Badge key={interest} variant="secondary">
                {interest}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Activity Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Activity Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Monthly Goal</span>
              <span>{user.joinedActivities}/15 activities</span>
            </div>
            <Progress value={completionRate} className="h-2" />
          </div>
          <p className="text-sm text-muted-foreground">
            Great progress! You're {completionRate}% towards your monthly goal.
          </p>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5" />
            Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            {user.badges.map((badge, index) => (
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

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Recent Activities
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {userActivities.slice(0, 3).map(activity => (
              <div key={activity.id} className="flex items-center gap-3 p-3 border rounded-lg">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">{activity.title}</h4>
                  <p className="text-sm text-muted-foreground">{activity.date} • {activity.location}</p>
                </div>
                <Badge variant="secondary">{activity.category}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
