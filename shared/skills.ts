export interface Skill {
  _id: string;
  name: string;
  description: string;
  category: string;
  type: 'technical' | 'soft' | 'business' | 'creative';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  prerequisites: string[];
  learningResources: {
    type: 'course' | 'book' | 'tutorial' | 'practice' | 'certification';
    title: string;
    provider: string;
    url?: string;
    price?: number;
    currency?: string;
    duration?: number; // in hours
    rating?: number;
    description?: string;
  }[];
  relatedSkills: string[];
  careerPaths: string[];
  demandLevel: 'low' | 'medium' | 'high' | 'very-high';
  marketValue: {
    salaryImpact: number; // percentage increase
    jobOpenings: number;
    trendDirection: 'declining' | 'stable' | 'growing' | 'rapidly-growing';
  };
  assessmentCriteria: {
    knowledgeAreas: string[];
    practicalSkills: string[];
    certifications: string[];
  };
  tags: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface SkillsResponse {
  success: boolean;
  message: string;
  data?: {
    skills: Skill[];
    total: number;
    page: number;
    limit: number;
  };
}

export interface SkillResponse {
  success: boolean;
  message: string;
  data?: Skill;
}

export interface SkillRecommendation {
  skill: Skill;
  relevanceScore: number;
  reasons: string[];
  learningPriority: 'high' | 'medium' | 'low';
}

export interface SkillRecommendationsResponse {
  success: boolean;
  message: string;
  data?: {
    recommendations: SkillRecommendation[];
    basedOn: {
      currentSkills: string[];
      careerInterests: string[];
      targetCareerPaths: string[];
    };
  };
}

export interface SkillCategories {
  technical: string[];
  soft: string[];
  business: string[];
  creative: string[];
}

export interface SkillCategoriesResponse {
  success: boolean;
  message: string;
  data?: SkillCategories;
}
