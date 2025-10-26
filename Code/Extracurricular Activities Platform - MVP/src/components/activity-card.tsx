import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Calendar, Clock, MapPin, Users, AlertTriangle } from "lucide-react";
import type { TimetableEntry } from "./mock-data";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface Activity {
  id: string;
  title: string;
  description: string;
  category: string;
  date: string;
  time: string;
  durationMinutes?: number;
  location: string;
  image: string;
  organizer: {
    name: string;
    avatar: string;
  };
  participants: number;
  maxParticipants: number;
  tags: string[];
  isJoined?: boolean;
}

interface ActivityCardProps {
  activity: Activity;
  onJoin?: (activityId: string) => void;
  onLeave?: (activityId: string) => void;
  compact?: boolean;
  conflicts?: TimetableEntry[];
}

export function ActivityCard({
  activity,
  onJoin,
  onLeave,
  compact = false,
  conflicts = [],
}: ActivityCardProps) {
  const handleActionClick = () => {
    if (activity.isJoined) {
      onLeave?.(activity.id);
    } else {
      onJoin?.(activity.id);
    }
  };

  return (
    <Card className={compact ? "w-64 flex-shrink-0" : "w-full"}>
      <CardHeader className="p-0">
        <div className="relative">
          <ImageWithFallback
            src={activity.image}
            alt={activity.title}
            className={`w-full object-cover rounded-t-lg ${compact ? "h-32" : "h-48"}`}
          />
          <Badge className="absolute top-2 right-2 bg-white/90 text-black">
            {activity.category}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        {conflicts.length > 0 && (
          <div className="flex items-center gap-2 text-sm text-destructive mb-3 bg-destructive/10 rounded-md px-3 py-2">
            <AlertTriangle className="h-4 w-4" />
            <span>
              Clash with{" "}
              {conflicts
                .map(entry => entry.subject)
                .slice(0, 2)
                .join(", ")}
              {conflicts.length > 2 ? "…" : ""}
            </span>
          </div>
        )}
        <div className="flex items-start justify-between mb-2">
          <h3 className={compact ? "text-sm" : ""}>{activity.title}</h3>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span className="text-sm">{activity.participants}/{activity.maxParticipants}</span>
          </div>
        </div>
        
        {!compact && (
          <p className="text-muted-foreground text-sm mb-3">{activity.description}</p>
        )}
        
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>{activity.date}</span>
            <Clock className="h-4 w-4 text-muted-foreground ml-2" />
            <span>{activity.time}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{activity.location}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 mt-3">
          <Avatar className="h-6 w-6">
            <AvatarImage src={activity.organizer.avatar} />
            <AvatarFallback>{activity.organizer.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="text-sm text-muted-foreground">
            Organized by {activity.organizer.name}
          </span>
        </div>
        
        {!compact && (
          <div className="flex flex-wrap gap-1 mt-3">
            {activity.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button 
          onClick={handleActionClick}
          variant={activity.isJoined ? "outline" : "default"}
          className="w-full"
        >
          {activity.isJoined ? "Leave Activity" : "Join Activity"}
        </Button>
      </CardFooter>
    </Card>
  );
}
