export interface StudyResource {
  id: string;
  title: string;
  description: string;
  type: 'notes' | 'video' | 'audio' | 'document' | 'slides' | 'quiz' | 'assignment';
  subject: string;
  topic: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  
  author: {
    name: string;
    avatar: string;
    university: string;
    year: string;
    verified: boolean;
    rating: number;
  };
  
  content: {
    fileUrl?: string;
    previewUrl?: string;
    duration?: number; // for video/audio
    pages?: number; // for documents
    size: string;
    format: string;
  };
  
  metadata: {
    uploadedAt: string;
    lastUpdated: string;
    views: number;
    downloads: number;
    likes: number;
    bookmarks: number;
    comments: number;
    rating: number;
    totalRatings: number;
  };
  
  tags: string[];
  difficulty: number; // 1-5
  quality: number; // 1-5
  isPublic: boolean;
  isPremium: boolean;
  isVerified: boolean;
  
  relatedResources: string[];
  prerequisites: string[];
  learningObjectives: string[];
  
  reviews: ResourceReview[];
}

export interface ResourceReview {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  review: string;
  helpful: number;
  createdAt: string;
  verified: boolean;
}

export interface StudyGuide {
  id: string;
  title: string;
  description: string;
  subject: string;
  chapter: string;
  level: string;
  
  author: {
    name: string;
    avatar: string;
    university: string;
  };
  
  content: {
    sections: GuideSection[];
    totalPages: number;
    estimatedTime: number;
  };
  
  stats: {
    views: number;
    likes: number;
    bookmarks: number;
    completions: number;
    rating: number;
  };
  
  createdAt: string;
  lastUpdated: string;
  tags: string[];
  isVerified: boolean;
}

export interface GuideSection {
  title: string;
  content: string;
  resources: string[];
  exercises: string[];
}

export interface ResourceCollection {
  id: string;
  title: string;
  description: string;
  subject: string;
  level: string;
  curator: {
    name: string;
    avatar: string;
    university: string;
    verified: boolean;
  };
  resources: string[];
  stats: {
    views: number;
    likes: number;
    bookmarks: number;
    rating: number;
    totalRatings: number;
  };
  tags: string[];
  isPublic: boolean;
  createdAt: string;
  lastUpdated: string;
}

export interface StudyResourceFilters {
  subjects: string[];
  types: string[];
  levels: string[];
  formats: string[];
}

export interface StudyResourceStats {
  totalResources: number;
  verifiedResources: number;
  activeContributors: number;
  totalDownloads: number;
}

export interface StudyResourcesResponse {
  resources: StudyResource[];
  studyGuides: StudyGuide[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalResources: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
  filters: StudyResourceFilters;
  stats: StudyResourceStats;
}
