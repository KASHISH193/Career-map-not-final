export interface Course {
  _id: string;
  title: string;
  description: string;
  provider: string;
  instructor: {
    name: string;
    bio?: string;
    credentials?: string[];
    rating?: number;
  };
  category: string;
  subcategory?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: {
    total: number; // in hours
    weeks?: number;
    hoursPerWeek?: number;
  };
  format: 'online' | 'offline' | 'hybrid' | 'self-paced';
  price: {
    amount: number;
    currency: string;
    type: 'free' | 'paid' | 'subscription' | 'one-time';
  };
  skills: string[];
  prerequisites: string[];
  curriculum: {
    module: number;
    title: string;
    description: string;
    duration: number; // in hours
    topics: string[];
  }[];
  learningOutcomes: string[];
  certification: {
    available: boolean;
    provider?: string;
    accredited?: boolean;
    validityPeriod?: number; // in months
  };
  ratings: {
    overall: number;
    difficulty: number;
    quality: number;
    value: number;
    totalReviews: number;
  };
  enrollment: {
    current: number;
    capacity?: number;
    startDate?: Date;
    endDate?: Date;
    applicationDeadline?: Date;
  };
  requirements: {
    technical: string[];
    timeCommitment: string;
    hardware?: string[];
    software?: string[];
  };
  careerPaths: string[];
  tags: string[];
  isActive: boolean;
  isFeatured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CoursesResponse {
  success: boolean;
  message: string;
  data?: {
    courses: Course[];
    total: number;
    page: number;
    limit: number;
  };
}

export interface CourseResponse {
  success: boolean;
  message: string;
  data?: Course;
}

export interface CourseRecommendation {
  course: Course;
  relevanceScore: number;
  matchingSkills: string[];
  reasons: string[];
  difficultyMatch: boolean;
}

export interface CourseRecommendationsResponse {
  success: boolean;
  message: string;
  data?: {
    recommendations: CourseRecommendation[];
    basedOn: {
      userSkills: string[];
      careerGoals: string[];
      preferredDifficulty: string;
      budget?: number;
    };
  };
}

export interface CourseFilters {
  category?: string;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  priceType?: 'free' | 'paid' | 'subscription' | 'one-time';
  format?: 'online' | 'offline' | 'hybrid' | 'self-paced';
  provider?: string;
  skills?: string[];
  rating?: number;
  duration?: {
    min?: number;
    max?: number;
  };
}
