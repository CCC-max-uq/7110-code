import { useMemo, useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ActivityCard } from "./activity-card";
import type { Activity } from "./activity-card";
import type { TimetableEntry } from "./mock-data";
import { describeConflicts } from "../utils/schedule";
import { Search, Filter, MapPin } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface ExploreTabProps {
  activities: Activity[];
  timetable: TimetableEntry[];
  onJoinActivity: (activityId: string) => void;
  onLeaveActivity: (activityId: string) => void;
}

export function ExploreTab({ activities, timetable, onJoinActivity, onLeaveActivity }: ExploreTabProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");

  const categories = useMemo(() => {
    const uniqueCategories = new Set(activities.map(activity => activity.category));
    return ["all", ...Array.from(uniqueCategories)];
  }, [activities]);

  const locations = useMemo(() => {
    const uniqueLocations = new Set(activities.map(activity => activity.location));
    return ["all", ...Array.from(uniqueLocations)];
  }, [activities]);

  const enrichedActivities = useMemo(
    () =>
      activities.map(activity => ({
        activity,
        conflicts: describeConflicts(activity, timetable),
      })),
    [activities, timetable],
  );

  const filteredActivities = enrichedActivities.filter(({ activity }) => {
    const matchesSearch =
      activity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      activity.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      activity.tags.some(tag =>
        tag.toLowerCase().includes(searchQuery.toLowerCase()),
      );

    const matchesCategory =
      selectedCategory === "all" || activity.category === selectedCategory;

    const matchesLocation =
      selectedLocation === "all" ||
      activity.location.toLowerCase().includes(selectedLocation.toLowerCase());

    return matchesSearch && matchesCategory && matchesLocation;
  });

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search activities, tags, or organizers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Quick Filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <Badge
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setSelectedCategory(category)}
            >
              {category === "all" ? "All Categories" : category}
            </Badge>
          ))}
        </div>

        {/* Advanced Filters */}
        <div className="flex gap-2">
          <Select value={selectedLocation} onValueChange={setSelectedLocation}>
            <SelectTrigger className="w-full">
              <MapPin className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Select location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Locations</SelectItem>
              {locations.slice(1).map(location => (
                <SelectItem key={location} value={location}>
                  {location}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-medium">
            {filteredActivities.length} Activities Found
          </h3>
          <Select defaultValue="recommended">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recommended">Recommended</SelectItem>
              <SelectItem value="date">By Date</SelectItem>
              <SelectItem value="popularity">Most Popular</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-4">
          {filteredActivities.map(({ activity, conflicts }) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              conflicts={conflicts}
              onJoin={onJoinActivity}
              onLeave={onLeaveActivity}
            />
          ))}
        </div>

        {filteredActivities.length === 0 && (
          <div className="text-center py-12">
            <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-medium mb-2">No activities found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search terms or filters
            </p>
            <Button onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
              setSelectedLocation("all");
            }}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
