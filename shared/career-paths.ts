export interface CareerPath {
  _id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: {
    estimated: number; // in months
    unit: 'months' | 'years';
  };
  requiredSkills: {
    skillId: string;
    skillName: string;
    level: 'basic' | 'intermediate' | 'advanced';
    isRequired: boolean;
  }[];
  learningPath: {
    phase: number;
    title: string;
    description: string;
    estimatedDuration: number; // in weeks
    skills: string[];
    resources: string[];
  }[];
  careerRoles: {
    title: string;
    level: 'entry' | 'mid' | 'senior' | 'lead';
    averageSalary: {
      min: number;
      max: number;
      currency: string;
    };
    responsibilities: string[];
    requirements: string[];
  }[];
  industryDemand: {
    level: 'low' | 'medium' | 'high' | 'very-high';
    growthRate: number; // percentage
    description: string;
  };
  prerequisites: {
    education: string[];
    experience: string[];
    certifications: string[];
  };
  successMetrics: {
    completionRate: number;
    averageTimeToComplete: number;
    jobPlacementRate: number;
    salaryIncrease: number;
  };
  tags: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CareerPathsResponse {
  success: boolean;
  message: string;
  data?: {
    careerPaths: CareerPath[];
    total: number;
    page: number;
    limit: number;
  };
}

export interface CareerPathResponse {
  success: boolean;
  message: string;
  data?: CareerPath;
}

export interface CareerPathRecommendation {
  careerPath: CareerPath;
  matchScore: number;
  matchingSkills: string[];
  missingSkills: string[];
  reasons: string[];
}

export interface CareerPathRecommendationsResponse {
  success: boolean;
  message: string;
  data?: {
    recommendations: CareerPathRecommendation[];
    userSkills: string[];
    userInterests: string[];
  };
}
