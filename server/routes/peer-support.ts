import { RequestHandler } from "express";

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

const mentors: Mentor[] = [
  {
    id: "mentor-1",
    name: "Sarah Khan",
    profileImage: "/avatars/sarah-khan.jpg",
    university: "NUST",
    department: "Computer Science",
    year: "Final Year",
    specialties: ["Data Structures", "Algorithms", "Web Development", "Career Guidance"],
    rating: 4.9,
    totalSessions: 127,
    responseTime: "< 2 hours",
    status: "available",
    bio: "Computer Science student passionate about helping others excel in programming and technology.",
    experience: ["Teaching Assistant for DS&A", "Software Engineering Intern at Systems Ltd", "Microsoft Student Partner"],
    achievements: ["Dean's List 2023", "Winner - NUST Programming Contest", "Top 1% on HackerRank"],
    hourlyRate: 1500,
    languages: ["English", "Urdu"],
    timeSlots: [
      { day: "Monday", startTime: "14:00", endTime: "18:00", available: true },
      { day: "Wednesday", startTime: "16:00", endTime: "20:00", available: true },
      { day: "Friday", startTime: "15:00", endTime: "19:00", available: true }
    ],
    verified: true
  },
  {
    id: "mentor-2", 
    name: "Ahmed Hassan",
    profileImage: "/avatars/ahmed-hassan.jpg",
    university: "LUMS",
    department: "Business Administration",
    year: "MBA Student",
    specialties: ["Business Strategy", "Marketing", "Entrepreneurship", "Case Studies"],
    rating: 4.8,
    totalSessions: 89,
    responseTime: "< 1 hour",
    status: "available",
    bio: "MBA student with startup experience, helping students with business concepts and career planning.",
    experience: ["Founder of EdTech Startup", "Business Development at Careem", "Consultant at McKinsey & Company"],
    achievements: ["Featured in Forbes 30 Under 30", "Winner - LUMS Business Plan Competition"],
    hourlyRate: 2000,
    languages: ["English", "Urdu"],
    timeSlots: [
      { day: "Tuesday", startTime: "19:00", endTime: "22:00", available: true },
      { day: "Thursday", startTime: "18:00", endTime: "21:00", available: true },
      { day: "Saturday", startTime: "10:00", endTime: "14:00", available: true }
    ],
    verified: true
  },
  {
    id: "mentor-3",
    name: "Dr. Fatima Ali",
    profileImage: "/avatars/fatima-ali.jpg", 
    university: "Aga Khan University",
    department: "Medicine",
    year: "Resident",
    specialties: ["MCAT Prep", "Medical School Admissions", "Clinical Skills", "Research"],
    rating: 4.9,
    totalSessions: 156,
    responseTime: "< 3 hours",
    status: "busy",
    bio: "Medical resident with expertise in helping pre-med students navigate their journey to medical school.",
    experience: ["MCAT Score: 520", "Research Published in NEJM", "Medical Education Committee Member"],
    achievements: ["Gold Medalist - MBBS", "Research Excellence Award", "Outstanding Clinical Performance"],
    hourlyRate: 2500,
    languages: ["English", "Urdu", "Arabic"],
    timeSlots: [
      { day: "Sunday", startTime: "09:00", endTime: "12:00", available: false },
      { day: "Wednesday", startTime: "20:00", endTime: "22:00", available: true }
    ],
    verified: true
  },
  {
    id: "mentor-4",
    name: "Hassan Raza",
    profileImage: "/avatars/hassan-raza.jpg",
    university: "UET Lahore", 
    department: "Electrical Engineering",
    year: "Graduate",
    specialties: ["Circuit Design", "Electronics", "Mathematics", "Physics"],
    rating: 4.7,
    totalSessions: 78,
    responseTime: "< 4 hours",
    status: "available",
    bio: "Electrical Engineering graduate now working at Siemens, passionate about helping engineering students.",
    experience: ["Design Engineer at Siemens", "Research Assistant", "IEEE Student Chapter President"],
    achievements: ["Best Final Year Project", "IEEE Outstanding Student Award"],
    hourlyRate: 1200,
    languages: ["English", "Urdu", "Punjabi"],
    timeSlots: [
      { day: "Monday", startTime: "19:00", endTime: "22:00", available: true },
      { day: "Thursday", startTime: "19:00", endTime: "22:00", available: true }
    ],
    verified: true
  }
];

const qaQuestions: QAQuestion[] = [
  {
    id: "qa-1",
    title: "How to prepare for NUST NET exam effectively?",
    content: "I'm planning to apply for NUST's computer science program. What are the best strategies and resources for NET preparation? Any specific books or online courses you'd recommend?",
    author: {
      name: "Ali Ahmed",
      avatar: "/avatars/ali-ahmed.jpg",
      university: "Preparing for NUST"
    },
    tags: ["NUST", "NET", "Computer Science", "Admission"],
    category: "Admission",
    answers: [
      {
        id: "ans-1",
        content: "I scored 138/200 in NET last year. Focus on Mathematics (50% of exam), then Physics and English. Use Kips NET book and solve past papers. Join online groups for practice tests.",
        author: {
          name: "Sarah Khan",
          avatar: "/avatars/sarah-khan.jpg", 
          university: "NUST",
          verified: true
        },
        upvotes: 24,
        isAccepted: true,
        createdAt: "2024-01-20T10:30:00Z"
      }
    ],
    upvotes: 45,
    views: 234,
    createdAt: "2024-01-19T15:20:00Z",
    status: "answered"
  },
  {
    id: "qa-2", 
    title: "Best programming languages to learn for CS students in Pakistan?",
    content: "I'm a first-year CS student. Which programming languages should I prioritize learning to get good internships and jobs in Pakistan's tech industry?",
    author: {
      name: "Zara Malik",
      avatar: "/avatars/zara-malik.jpg",
      university: "University of Karachi"
    },
    tags: ["Programming", "Career", "Technology", "Skills"],
    category: "Career",
    answers: [
      {
        id: "ans-2",
        content: "Start with Python for ease of learning, then JavaScript for web development. Java is crucial for many companies here. Don't ignore C++ for competitive programming and interviews.",
        author: {
          name: "Ahmed Hassan",
          avatar: "/avatars/ahmed-hassan.jpg",
          university: "LUMS", 
          verified: true
        },
        upvotes: 18,
        isAccepted: false,
        createdAt: "2024-01-21T09:15:00Z"
      }
    ],
    upvotes: 32,
    views: 189,
    createdAt: "2024-01-20T14:45:00Z",
    status: "open"
  }
];

const studySessions: StudySession[] = [
  {
    id: "session-1",
    title: "Data Structures Deep Dive: Trees and Graphs",
    description: "Comprehensive session covering binary trees, BST, graph algorithms including DFS, BFS, and shortest path algorithms.",
    host: {
      name: "Sarah Khan",
      avatar: "/avatars/sarah-khan.jpg",
      university: "NUST"
    },
    subject: "Computer Science",
    date: "2024-02-15",
    time: "16:00",
    duration: "2 hours",
    maxParticipants: 15,
    currentParticipants: 8,
    type: "group",
    level: "intermediate",
    price: 500,
    location: "online",
    meetingLink: "https://meet.google.com/abc-def-ghi",
    status: "upcoming"
  },
  {
    id: "session-2",
    title: "MCAT Biology Bootcamp",
    description: "Intensive review of high-yield biology topics for MCAT, including cellular biology, genetics, and human physiology.",
    host: {
      name: "Dr. Fatima Ali",
      avatar: "/avatars/fatima-ali.jpg",
      university: "Aga Khan University"
    },
    subject: "Medicine",
    date: "2024-02-18",
    time: "10:00", 
    duration: "3 hours",
    maxParticipants: 20,
    currentParticipants: 16,
    type: "group",
    level: "advanced",
    price: 800,
    location: "online",
    status: "upcoming"
  }
];

const successStories: SuccessStory[] = [
  {
    id: "story-1",
    title: "From Struggling Student to NUST CS Graduate",
    story: "I was failing in my A-levels when I found CareerMap. Sarah's mentorship helped me understand programming concepts and develop a study plan. Now I'm graduating with distinction from NUST!",
    author: {
      name: "Muhammad Usman",
      avatar: "/avatars/muhammad-usman.jpg",
      university: "NUST",
      program: "Computer Science"
    },
    mentor: {
      name: "Sarah Khan",
      university: "NUST"
    },
    category: "academic",
    tags: ["Programming", "Mentorship", "NUST", "Success"],
    likes: 127,
    createdAt: "2024-01-15T12:00:00Z",
    featured: true
  },
  {
    id: "story-2",
    title: "Landing My Dream Job at a Tech Giant",
    story: "The career guidance and interview preparation I received through CareerMap was instrumental in landing my software engineering role at Systems Ltd. The peer support community gave me confidence!",
    author: {
      name: "Ayesha Siddiqui",
      avatar: "/avatars/ayesha-siddiqui.jpg",
      university: "FAST University",
      program: "Software Engineering"
    },
    category: "career",
    tags: ["Career", "Job", "Technology", "Interview"],
    likes: 89,
    createdAt: "2024-01-18T16:30:00Z",
    featured: false
  }
];

import { TutorProfile } from '../models/TutorProfile';

export const getMentors: RequestHandler = async (req, res) => {
  const {
    specialty,
    university,
    availability,
    maxRate,
    page = 1,
    limit = 12,
    sortBy = 'rating'
  } = req.query as any;

  let source: Mentor[] = [];
  try {
    const profiles = await TutorProfile.find({ isVerified: true }).populate('user');
    source = profiles.map((p: any) => ({
      id: String(p.userId || p._id),
      name: `${p.user?.firstName || ''} ${p.user?.lastName || ''}`.trim() || 'Tutor',
      profileImage: p.user?.avatar || '/avatars/default-user.jpg',
      university: p.user?.education?.institution || 'Unknown University',
      department: p.user?.education?.degree || 'Student',
      year: p.user?.education?.year || '',
      specialties: p.subjects || [],
      rating: p.rating || 0,
      totalSessions: p.totalSessions || 0,
      responseTime: '< 24 hours',
      status: 'available',
      bio: p.bio || '',
      experience: p.qualifications?.map((q: any) => `${q.degree} - ${q.institution}`) || [],
      achievements: [],
      hourlyRate: typeof p.hourlyRates === 'object' ? Object.values(p.hourlyRates)[0] as number : undefined,
      languages: p.languages || [],
      timeSlots: [],
      verified: true,
    }));
  } catch {
    source = mentors;
  }

  let filteredMentors = [...source];

  if (specialty && specialty !== 'all') {
    filteredMentors = filteredMentors.filter(mentor =>
      mentor.specialties.some(s =>
        s.toLowerCase().includes(String(specialty).toLowerCase())
      )
    );
  }

  if (university && university !== 'all') {
    filteredMentors = filteredMentors.filter(mentor =>
      mentor.university.toLowerCase().includes(String(university).toLowerCase())
    );
  }

  if (availability && availability !== 'all') {
    filteredMentors = filteredMentors.filter(mentor =>
      mentor.status === availability
    );
  }

  if (maxRate) {
    filteredMentors = filteredMentors.filter(mentor =>
      !mentor.hourlyRate || mentor.hourlyRate <= parseInt(String(maxRate))
    );
  }

  if (sortBy === 'rating') {
    filteredMentors.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'sessions') {
    filteredMentors.sort((a, b) => b.totalSessions - a.totalSessions);
  } else if (sortBy === 'rate') {
    filteredMentors.sort((a, b) => (a.hourlyRate || 0) - (b.hourlyRate || 0));
  }

  const pageNum = parseInt(String(page));
  const limitNum = parseInt(String(limit));
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;

  const paginatedMentors = filteredMentors.slice(startIndex, endIndex);

  res.json({
    mentors: paginatedMentors,
    pagination: {
      currentPage: pageNum,
      totalPages: Math.ceil(filteredMentors.length / limitNum),
      totalMentors: filteredMentors.length,
      hasNextPage: endIndex < filteredMentors.length,
      hasPrevPage: pageNum > 1
    },
    filters: {
      specialties: [...new Set(source.flatMap(m => m.specialties))],
      universities: [...new Set(source.map(m => m.university))],
      statusOptions: ['available', 'busy', 'offline']
    }
  });
};

export const getMentorById: RequestHandler = (req, res) => {
  const { id } = req.params;
  const mentor = mentors.find(m => m.id === id);
  
  if (!mentor) {
    return res.status(404).json({ error: 'Mentor not found' });
  }
  
  res.json(mentor);
};

export const getQAQuestions: RequestHandler = (req, res) => {
  const { 
    category, 
    tag,
    status,
    page = 1,
    limit = 10,
    sortBy = 'recent'
  } = req.query;

  let filteredQuestions = [...qaQuestions];

  // Apply filters
  if (category) {
    filteredQuestions = filteredQuestions.filter(q => q.category === category);
  }

  if (tag) {
    filteredQuestions = filteredQuestions.filter(q =>
      q.tags.includes(tag as string)
    );
  }

  if (status) {
    filteredQuestions = filteredQuestions.filter(q => q.status === status);
  }

  // Apply sorting
  if (sortBy === 'recent') {
    filteredQuestions.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } else if (sortBy === 'popular') {
    filteredQuestions.sort((a, b) => b.upvotes - a.upvotes);
  } else if (sortBy === 'views') {
    filteredQuestions.sort((a, b) => b.views - a.views);
  }

  // Apply pagination
  const pageNum = parseInt(page as string);
  const limitNum = parseInt(limit as string);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  
  const paginatedQuestions = filteredQuestions.slice(startIndex, endIndex);
  
  res.json({
    questions: paginatedQuestions,
    pagination: {
      currentPage: pageNum,
      totalPages: Math.ceil(filteredQuestions.length / limitNum),
      totalQuestions: filteredQuestions.length,
      hasNextPage: endIndex < filteredQuestions.length,
      hasPrevPage: pageNum > 1
    },
    filters: {
      categories: [...new Set(qaQuestions.map(q => q.category))],
      tags: [...new Set(qaQuestions.flatMap(q => q.tags))],
      statusOptions: ['open', 'answered', 'closed']
    }
  });
};

export const createQuestion: RequestHandler = (req, res) => {
  const { title, content, category, tags, author } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }

  const newQuestion: QAQuestion = {
    id: `qa-${Date.now()}`,
    title,
    content,
    author: author || {
      name: "Anonymous User",
      avatar: "/avatars/default-user.jpg",
      university: "Unknown University"
    },
    tags: tags || [],
    category: category || "General",
    answers: [],
    upvotes: 0,
    views: 0,
    createdAt: new Date().toISOString(),
    status: "open"
  };

  // Add to questions array
  qaQuestions.unshift(newQuestion);

  res.status(201).json({
    success: true,
    question: newQuestion
  });
};

export const getStudySessions: RequestHandler = (req, res) => {
  const { 
    subject, 
    type,
    level,
    status = 'upcoming',
    page = 1,
    limit = 10
  } = req.query;

  let filteredSessions = [...studySessions];

  // Apply filters
  if (subject) {
    filteredSessions = filteredSessions.filter(s =>
      s.subject.toLowerCase().includes((subject as string).toLowerCase())
    );
  }

  if (type) {
    filteredSessions = filteredSessions.filter(s => s.type === type);
  }

  if (level) {
    filteredSessions = filteredSessions.filter(s => s.level === level);
  }

  if (status) {
    filteredSessions = filteredSessions.filter(s => s.status === status);
  }

  // Sort by date
  filteredSessions.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Apply pagination
  const pageNum = parseInt(page as string);
  const limitNum = parseInt(limit as string);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  
  const paginatedSessions = filteredSessions.slice(startIndex, endIndex);
  
  res.json({
    sessions: paginatedSessions,
    pagination: {
      currentPage: pageNum,
      totalPages: Math.ceil(filteredSessions.length / limitNum),
      totalSessions: filteredSessions.length,
      hasNextPage: endIndex < filteredSessions.length,
      hasPrevPage: pageNum > 1
    }
  });
};

export const getSuccessStories: RequestHandler = (req, res) => {
  const { 
    category, 
    featured,
    page = 1,
    limit = 6
  } = req.query;

  let filteredStories = [...successStories];

  // Apply filters
  if (category) {
    filteredStories = filteredStories.filter(s => s.category === category);
  }

  if (featured === 'true') {
    filteredStories = filteredStories.filter(s => s.featured);
  }

  // Sort by creation date
  filteredStories.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  // Apply pagination
  const pageNum = parseInt(page as string);
  const limitNum = parseInt(limit as string);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  
  const paginatedStories = filteredStories.slice(startIndex, endIndex);
  
  res.json({
    stories: paginatedStories,
    pagination: {
      currentPage: pageNum,
      totalPages: Math.ceil(filteredStories.length / limitNum),
      totalStories: filteredStories.length,
      hasNextPage: endIndex < filteredStories.length,
      hasPrevPage: pageNum > 1
    }
  });
};
