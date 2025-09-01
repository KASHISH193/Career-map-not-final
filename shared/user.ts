import { z } from 'zod';

// Update profile schema
export const updateProfileSchema = z.object({
  firstName: z.string().min(1, 'First name is required').optional(),
  lastName: z.string().min(1, 'Last name is required').optional(),
  bio: z.string().max(500, 'Bio must be less than 500 characters').optional(),
  location: z.string().optional(),
  education: z.object({
    degree: z.string().optional(),
    institution: z.string().optional(),
    graduationYear: z.number().optional(),
    currentYear: z.number().optional()
  }).optional(),
  skills: z.array(z.string()).optional(),
  careerInterests: z.array(z.string()).optional(),
  experience: z.array(z.object({
    title: z.string().optional(),
    company: z.string().optional(),
    duration: z.string().optional(),
    description: z.string().optional()
  })).optional(),
  preferences: z.object({
    preferredIndustries: z.array(z.string()).optional(),
    workType: z.enum(['remote', 'hybrid', 'onsite', 'any']).optional(),
    salaryExpectation: z.object({
      min: z.number().optional(),
      max: z.number().optional(),
      currency: z.string().optional()
    }).optional()
  }).optional()
});

// Progress update schema
export const updateProgressSchema = z.object({
  skillsCompleted: z.array(z.string()).optional(),
  coursesCompleted: z.array(z.string()).optional(),
  certificationsEarned: z.array(z.string()).optional(),
  careerPathsExplored: z.array(z.string()).optional()
});

// Response types
export interface UserResponse {
  success: boolean;
  message: string;
  data?: any;
}

export interface UsersListResponse {
  success: boolean;
  message: string;
  data?: {
    users: UserProfile[];
    total: number;
    page: number;
    limit: number;
  };
}

export interface UserProfile {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  bio?: string;
  location?: string;
  education: {
    degree?: string;
    institution?: string;
    graduationYear?: number;
    currentYear?: number;
  };
  skills: string[];
  careerInterests: string[];
  experience: {
    title?: string;
    company?: string;
    duration?: string;
    description?: string;
  }[];
  progress: {
    skillsCompleted: string[];
    coursesCompleted: string[];
    certificationsEarned: string[];
    careerPathsExplored: string[];
  };
  preferences: {
    preferredIndustries: string[];
    workType: 'remote' | 'hybrid' | 'onsite' | 'any';
    salaryExpectation?: {
      min: number;
      max: number;
      currency: string;
    };
  };
  isVerified: boolean;
  lastActive: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Type exports for requests
export type UpdateProfileRequest = z.infer<typeof updateProfileSchema>;
export type UpdateProgressRequest = z.infer<typeof updateProgressSchema>;
