export interface Job {
  _id: string;
  title: string;
  company: {
    name: string;
    logo?: string;
    size: 'startup' | 'small' | 'medium' | 'large' | 'enterprise';
    industry: string;
    location: string;
    website?: string;
    description?: string;
  };
  description: string;
  requirements: {
    experience: {
      min: number;
      max?: number;
      unit: 'months' | 'years';
    };
    education: string[];
    skills: {
      required: string[];
      preferred: string[];
    };
    certifications?: string[];
    languages?: string[];
  };
  responsibilities: string[];
  benefits: string[];
  salary: {
    min?: number;
    max?: number;
    currency: string;
    period: 'hourly' | 'monthly' | 'yearly';
    negotiable: boolean;
  };
  location: {
    type: 'remote' | 'onsite' | 'hybrid';
    city?: string;
    state?: string;
    country: string;
    timezone?: string;
  };
  employment: {
    type: 'full-time' | 'part-time' | 'contract' | 'internship' | 'freelance';
    duration?: string; // for contracts
    startDate?: Date;
  };
  applicationInfo: {
    deadline?: Date;
    process: string[];
    contactEmail?: string;
    applicationUrl?: string;
    howToApply?: string;
  };
  postedDate: Date;
  lastUpdated: Date;
  status: 'active' | 'closed' | 'filled' | 'paused';
  featured: boolean;
  urgentHiring: boolean;
  careerLevel: 'entry' | 'mid' | 'senior' | 'executive';
  careerPaths: string[];
  tags: string[];
  applicantCount: number;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface JobsResponse {
  success: boolean;
  message: string;
  data?: {
    jobs: Job[];
    total: number;
    page: number;
    limit: number;
  };
}

export interface JobResponse {
  success: boolean;
  message: string;
  data?: Job;
}

export interface JobRecommendation {
  job: Job;
  matchScore: number;
  matchingSkills: string[];
  missingSkills: string[];
  reasons: string[];
  salaryMatch: boolean;
  locationMatch: boolean;
}

export interface JobRecommendationsResponse {
  success: boolean;
  message: string;
  data?: {
    recommendations: JobRecommendation[];
    basedOn: {
      userSkills: string[];
      careerLevel: string;
      preferences: {
        location: string;
        workType: string;
        industries: string[];
        salaryRange?: {
          min: number;
          max: number;
        };
      };
    };
  };
}

export interface JobFilters {
  title?: string;
  company?: string;
  industry?: string;
  careerLevel?: 'entry' | 'mid' | 'senior' | 'executive';
  workType?: 'remote' | 'onsite' | 'hybrid';
  employmentType?: 'full-time' | 'part-time' | 'contract' | 'internship' | 'freelance';
  location?: {
    country?: string;
    city?: string;
  };
  salary?: {
    min?: number;
    max?: number;
    currency?: string;
  };
  skills?: string[];
  postedWithin?: number; // days
  featured?: boolean;
  urgentHiring?: boolean;
}

export interface JobApplication {
  jobId: string;
  userId: string;
  status: 'pending' | 'reviewing' | 'interviewed' | 'accepted' | 'rejected';
  appliedAt: Date;
  notes?: string;
}

export interface JobApplicationResponse {
  success: boolean;
  message: string;
  data?: JobApplication;
}
