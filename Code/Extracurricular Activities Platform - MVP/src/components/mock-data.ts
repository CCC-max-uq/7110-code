import type { Activity } from "./activity-card";

export type NotificationType = "reminder" | "social" | "recommendation" | "general";

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: NotificationType;
  read: boolean;
}

export interface UserBadge {
  name: string;
  description: string;
  icon: string;
}

export interface User {
  name: string;
  email: string;
  avatar: string;
  degreeProgram: string;
  year: string;
  interests: string[];
  badges: UserBadge[];
  joinedActivities: number;
  friendsCount: number;
}

export const mockActivities: Activity[] = [
  {
    id: "1",
    title: "Basketball Practice",
    description: "Join our weekly basketball practice session. All skill levels welcome!",
    category: "Sports",
    date: "Today",
    time: "6:00 PM",
    durationMinutes: 120,
    location: "Sports Complex Court 2",
    image: "https://images.unsplash.com/photo-1623208525215-a573aacb1560?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBjbHViJTIwYWN0aXZpdGllcyUyMHN0dWRlbnRzfGVufDF8fHx8MTc1Nzk4NzczOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    organizer: {
      name: "Sports Club",
      avatar: "/avatars/sports.jpg",
    },
    participants: 12,
    maxParticipants: 20,
    tags: ["Basketball", "Team Sport", "Fitness"],
    isJoined: true,
  },
  {
    id: "2",
    title: "Study Group: Computer Science",
    description: "Weekly study session for CS students. Covering algorithms and data structures.",
    category: "Academic",
    date: "Tomorrow",
    time: "2:00 PM",
    durationMinutes: 90,
    location: "Library Room 204",
    image: "https://images.unsplash.com/photo-1589872880544-76e896b0592c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5JTIwZ3JvdXAlMjBsaWJyYXJ5fGVufDF8fHx8MTc1Nzk4Nzc0M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    organizer: {
      name: "Sarah Chen",
      avatar: "/avatars/sarah.jpg",
    },
    participants: 8,
    maxParticipants: 15,
    tags: ["Computer Science", "Study", "Algorithms"],
  },
  {
    id: "3",
    title: "Photography Workshop",
    description: "Learn portrait photography techniques with professional equipment.",
    category: "Creative",
    date: "Friday",
    time: "4:00 PM",
    durationMinutes: 120,
    location: "Art Building Studio 1",
    image: "https://images.unsplash.com/photo-1696238572906-2a85322d2152?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHVuaXZlcnNpdHklMjBjYW1wdXMlMjBhY3Rpdml0aWVzfGVufDF8fHx8MTc1Nzk4NzczNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    organizer: {
      name: "Photography Club",
      avatar: "/avatars/photo.jpg",
    },
    participants: 5,
    maxParticipants: 12,
    tags: ["Photography", "Workshop", "Art"],
  },
  {
    id: "4",
    title: "Hiking Adventure",
    description: "Explore local trails and enjoy nature with fellow students.",
    category: "Outdoor",
    date: "Saturday",
    time: "9:00 AM",
    durationMinutes: 180,
    location: "Campus Main Gate",
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    organizer: {
      name: "Outdoor Club",
      avatar: "/avatars/outdoor.jpg",
    },
    participants: 15,
    maxParticipants: 25,
    tags: ["Hiking", "Nature", "Adventure"],
  },
  {
    id: "5",
    title: "Sunrise Yoga Flow",
    description: "Start your morning with a mindful yoga session overlooking the river.",
    category: "Wellness",
    date: "Wednesday",
    time: "6:30 AM",
    durationMinutes: 75,
    location: "Riverstage Amphitheatre",
    image: "https://images.unsplash.com/photo-1526401485004-46910ecc8e51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    organizer: {
      name: "Wellness Collective",
      avatar: "/avatars/yoga.jpg",
    },
    participants: 18,
    maxParticipants: 30,
    tags: ["Yoga", "Wellness", "Mindfulness"],
  },
  {
    id: "6",
    title: "Hack the Planet Coding Challenge",
    description: "Collaborate with peers on sustainability-focused software projects.",
    category: "Technology",
    date: "Sunday",
    time: "11:00 AM",
    durationMinutes: 180,
    location: "ICT Innovation Hub",
    image: "https://images.unsplash.com/photo-1526378722484-bd91ca387e72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    organizer: {
      name: "Tech Society",
      avatar: "/avatars/tech.jpg",
    },
    participants: 42,
    maxParticipants: 80,
    tags: ["Hackathon", "Coding", "Sustainability"],
  },
  {
    id: "6a",
    title: "Software Engineering Lab",
    description: "Hands-on lab session applying software design patterns.",
    category: "Academic",
    date: "Monday",
    time: "10:00 AM",
    durationMinutes: 120,
    location: "GP South Building Room 210",
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    organizer: {
      name: "Engineering Faculty",
      avatar: "/avatars/tech.jpg",
    },
    participants: 24,
    maxParticipants: 40,
    tags: ["Technology", "Academic", "Workshop"],
  },
  {
    id: "7",
    title: "Community Garden Volunteering",
    description: "Help maintain the campus garden and learn about sustainable agriculture.",
    category: "Volunteer",
    date: "Thursday",
    time: "3:00 PM",
    durationMinutes: 120,
    location: "Campus Community Garden",
    image: "https://images.unsplash.com/photo-1598514983366-6f30e9d4dce1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    organizer: {
      name: "Green Thumb Club",
      avatar: "/avatars/garden.jpg",
    },
    participants: 9,
    maxParticipants: 15,
    tags: ["Volunteer", "Sustainability", "Community"],
  },
  {
    id: "8",
    title: "Campus Jam Session",
    description: "Bring your instrument or voice for an open jam with fellow musicians.",
    category: "Creative",
    date: "Friday",
    time: "7:00 PM",
    durationMinutes: 120,
    location: "Student Union Courtyard",
    image: "https://images.unsplash.com/photo-1525610553991-2bede1a236e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    organizer: {
      name: "Music Society",
      avatar: "/avatars/music.jpg",
    },
    participants: 20,
    maxParticipants: 40,
    tags: ["Music", "Performance", "Creative"],
  },
];

export const mockUser: User = {
  name: "Alex Johnson",
  email: "alex.johnson@student.uq.edu.au",
  avatar: "/avatars/alex.jpg",
  degreeProgram: "Computer Science",
  year: "3rd Year",
  interests: ["Technology", "Sports", "Photography", "Music"],
  badges: [
    { name: "Early Bird", description: "Joined 5 activities before 9 AM", icon: "🌅" },
    { name: "Social Butterfly", description: "Made 10 new connections", icon: "🦋" },
    { name: "Team Player", description: "Participated in 5 team activities", icon: "🤝" },
  ],
  joinedActivities: 12,
  friendsCount: 28,
};

export const mockNotifications: Notification[] = [
  {
    id: "1",
    title: "Basketball Practice Reminder",
    message: "Your activity starts in 30 minutes",
    time: "30 min ago",
    type: "reminder",
    read: false,
  },
  {
    id: "2",
    title: "New Activity Recommendation",
    message: "Chess Club meeting matches your interests",
    time: "2 hours ago",
    type: "recommendation",
    read: false,
  },
  {
    id: "3",
    title: "Friend Activity",
    message: "Sarah Chen joined Photography Workshop",
    time: "1 day ago",
    type: "social",
    read: true,
  },
];

export interface TimetableEntry {
  id: string;
  subject: string;
  time: string;
  location: string;
  day: string;
}

export const mockTimetable: TimetableEntry[] = [
  {
    id: "1",
    subject: "Data Structures",
    time: "9:00 AM - 10:30 AM",
    location: "Forgan Smith Building Room 101",
    day: "Monday",
  },
  {
    id: "2",
    subject: "Software Engineering",
    time: "11:00 AM - 12:30 PM",
    location: "GP South Building Room 205",
    day: "Monday",
  },
  {
    id: "3",
    subject: "Computer Networks",
    time: "2:00 PM - 3:30 PM",
    location: "Forgan Smith Building Room 101",
    day: "Monday",
  },
];

export const mockFriends = [
  {
    id: "1",
    name: "Sarah Chen",
    avatar: "/avatars/sarah.jpg",
    mutualActivities: 3,
    recentActivity: "Joined Photography Workshop",
  },
  {
    id: "2",
    name: "Mike Rodriguez",
    avatar: "/avatars/mike.jpg",
    mutualActivities: 5,
    recentActivity: "Completed Hiking Adventure",
  },
  {
    id: "3",
    name: "Emma Thompson",
    avatar: "/avatars/emma.jpg",
    mutualActivities: 2,
    recentActivity: "Started Chess Club",
  },
];
