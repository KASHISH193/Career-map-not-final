import { z } from 'zod';

// Request schemas
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters')
});

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  role: z.enum(['user', 'admin']).optional().default('user'),
  cnic: z.string().optional()
});

export const resetPasswordSchema = z.object({
  email: z.string().email('Invalid email address')
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(6, 'Current password is required'),
  newPassword: z.string().min(6, 'New password must be at least 6 characters')
});

// Response types
export interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    user: UserProfile;
    token: string;
  };
}

export interface UserProfile {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'user' | 'admin';
  cnic?: string;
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
export type LoginRequest = z.infer<typeof loginSchema>;
export type RegisterRequest = z.infer<typeof registerSchema>;
export type ResetPasswordRequest = z.infer<typeof resetPasswordSchema>;
export type ChangePasswordRequest = z.infer<typeof changePasswordSchema>;
