export interface Mentor {
  id: string;
  name: string;
  profileImage: string;
  university: string;
  department: string;
  year: string;
  specialties: string[];
  rating: number;
  totalSessions: number;
  responseTime: string;
  status: 'available' | 'busy' | 'offline';
  bio: string;
  experience: string[];
  achievements: string[];
  hourlyRate?: number;
  languages: string[];
  timeSlots: TimeSlot[];
  verified: boolean;
}

export interface TimeSlot {
  day: string;
  startTime: string;
  endTime: string;
  available: boolean;
}

export interface QAQuestion {
  id: string;
  title: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    university: string;
  };
  tags: string[];
  category: string;
  answers: Answer[];
  upvotes: number;
  views: number;
  createdAt: string;
  status: 'open' | 'answered' | 'closed';
}

export interface Answer {
  id: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    university: string;
    verified: boolean;
  };
  upvotes: number;
  isAccepted: boolean;
  createdAt: string;
}

export interface StudySession {
  id: string;
  title: string;
  description: string;
  host: {
    name: string;
    avatar: string;
    university: string;
  };
  subject: string;
  date: string;
  time: string;
  duration: string;
  maxParticipants: number;
  currentParticipants: number;
  type: 'group' | 'one-on-one';
  level: 'beginner' | 'intermediate' | 'advanced';
  price?: number;
  location: 'online' | 'physical';
  meetingLink?: string;
  status: 'upcoming' | 'ongoing' | 'completed';
}

export interface SuccessStory {
  id: string;
  title: string;
  story: string;
  author: {
    name: string;
    avatar: string;
    university: string;
    program: string;
  };
  mentor?: {
    name: string;
    university: string;
  };
  category: 'academic' | 'career' | 'personal';
  tags: string[];
  likes: number;
  createdAt: string;
  featured: boolean;
}

export interface MentorsResponse {
  mentors: Mentor[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalMentors: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
  filters: {
    specialties: string[];
    universities: string[];
    statusOptions: string[];
  };
}

export interface QAResponse {
  questions: QAQuestion[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalQuestions: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
  filters: {
    categories: string[];
    tags: string[];
    statusOptions: string[];
  };
}

export interface StudySessionsResponse {
  sessions: StudySession[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalSessions: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

export interface SuccessStoriesResponse {
  stories: SuccessStory[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalStories: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}
