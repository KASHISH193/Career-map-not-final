// Tutoring Agreement and Payment System Types

export interface TutoringAgreement {
  _id: string;
  tutorId: string;
  studentId: string;
  subject: string;
  hourlyRate: number;
  totalHours: number;
  totalAmount: number;
  startDate: Date;
  endDate: Date;
  terms: AgreementTerms;
  status: 'draft' | 'pending' | 'active' | 'completed' | 'cancelled' | 'disputed';
  paymentStatus: 'pending' | 'paid' | 'escrowed' | 'released' | 'refunded';
  signatures: {
    tutor?: DigitalSignature;
    student?: DigitalSignature;
  };
  createdAt: Date;
  updatedAt: Date;
  // Populated fields
  tutor?: TutorProfile;
  student?: StudentProfile;
  sessions?: TutoringSession[];
  payments?: PaymentTransaction[];
}

export interface AgreementTerms {
  sessionDuration: number; // minutes per session
  sessionsPerWeek: number;
  cancellationPolicy: string;
  reschedulePolicy: string;
  refundPolicy: string;
  expectations: string[];
  deliverables: string[];
  specialRequirements?: string;
  meetingType: 'online' | 'in-person' | 'hybrid';
  timezone: string;
}

export interface DigitalSignature {
  signedAt: Date;
  ipAddress: string;
  deviceInfo: string;
  signatureData: string; // Base64 encoded signature
}

export interface TutoringSession {
  _id: string;
  agreementId: string;
  sessionNumber: number;
  scheduledDate: Date;
  duration: number; // minutes
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled' | 'no-show-tutor' | 'no-show-student';
  meetingLink?: string;
  sessionNotes?: string;
  materials?: SessionMaterial[];
  attendance: {
    tutorPresent: boolean;
    studentPresent: boolean;
    joinedAt?: Date;
    leftAt?: Date;
  };
  feedback?: {
    tutorFeedback?: string;
    studentFeedback?: string;
    tutorRating?: number; // 1-5
    studentRating?: number; // 1-5
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface SessionMaterial {
  type: 'document' | 'video' | 'audio' | 'link' | 'assignment';
  name: string;
  url: string;
  uploadedBy: 'tutor' | 'student';
  uploadedAt: Date;
}

export interface PaymentTransaction {
  _id: string;
  agreementId: string;
  type: 'payment' | 'refund' | 'fee' | 'payout';
  amount: number;
  currency: string;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';
  paymentMethod: PaymentMethod;
  escrowDetails?: EscrowDetails;
  gatewayResponse?: any;
  createdAt: Date;
  processedAt?: Date;
}

export interface PaymentMethod {
  type: 'card' | 'bank_transfer' | 'digital_wallet' | 'mobile_banking';
  provider: 'stripe' | 'paypal' | 'jazzcash' | 'easypaisa' | 'sadapay';
  last4?: string; // Last 4 digits for cards
  holderName?: string;
}

export interface EscrowDetails {
  escrowId: string;
  heldAmount: number;
  releaseConditions: ReleaseCondition[];
  disputeDeadline: Date;
  status: 'held' | 'released' | 'disputed' | 'refunded';
  releaseDate?: Date;
  disputeReason?: string;
}

export interface ReleaseCondition {
  type: 'session_completion' | 'time_based' | 'manual_approval';
  description: string;
  met: boolean;
  metAt?: Date;
}

export interface TutorProfile {
  _id: string;
  userId: string;
  subjects: string[];
  qualifications: Qualification[];
  experience: number; // years
  hourlyRates: { [subject: string]: number };
  availability: AvailabilitySlot[];
  bio: string;
  languages: string[];
  teachingStyle: string;
  certifications: string[];
  rating: number;
  totalSessions: number;
  isVerified: boolean;
  verificationDocuments: string[];
  user?: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    avatar?: string;
    dateOfBirth?: Date;
    gender?: 'male' | 'female' | 'other';
    address?: {
      street: string;
      city: string;
      state: string;
      country: string;
      zipCode: string;
    };
    emergencyContact?: {
      name: string;
      relationship: string;
      phone: string;
    };
    createdAt: Date;
    updatedAt: Date;
  };
}

export interface StudentProfile {
  _id: string;
  userId: string;
  academicLevel: string; // 'high_school' | 'undergraduate' | 'graduate' | 'professional'
  institution: string;
  learningGoals: string[];
  preferredLearningStyle: string;
  subjectsOfInterest: string[];
  budget: {
    min: number;
    max: number;
    currency: string;
  };
  timezone: string;
  preferredLanguages: string[];
}

export interface Qualification {
  degree: string;
  institution: string;
  year: number;
  field: string;
  verified: boolean;
}

export interface AvailabilitySlot {
  dayOfWeek: number; // 0 = Sunday, 1 = Monday, etc.
  startTime: string; // HH:MM format
  endTime: string; // HH:MM format
  timezone: string;
}

export interface AgreementRequest {
  tutorId: string;
  subject: string;
  sessionDuration: number;
  sessionsPerWeek: number;
  totalWeeks: number;
  proposedRate: number;
  message: string;
  preferredSchedule: PreferredSchedule[];
  specialRequirements?: string;
}

export interface PreferredSchedule {
  dayOfWeek: number;
  timeSlot: string; // "morning" | "afternoon" | "evening"
  specificTime?: string; // HH:MM if specific time preferred
}

export interface DisputeCase {
  _id: string;
  agreementId: string;
  raisedBy: 'tutor' | 'student';
  reason: string;
  description: string;
  evidence: DisputeEvidence[];
  status: 'open' | 'investigating' | 'resolved' | 'escalated';
  resolution?: string;
  createdAt: Date;
  resolvedAt?: Date;
  adminNotes?: string;
}

export interface DisputeEvidence {
  type: 'text' | 'image' | 'document' | 'session_recording';
  content: string;
  uploadedAt: Date;
}

// API Response Types
export interface AgreementResponse {
  success: boolean;
  message: string;
  data?: TutoringAgreement;
  errors?: string[];
}

export interface PaymentResponse {
  success: boolean;
  message: string;
  data?: {
    transaction: PaymentTransaction;
    redirectUrl?: string;
  };
  errors?: string[];
}

export interface SessionResponse {
  success: boolean;
  message: string;
  data?: TutoringSession | TutoringSession[];
  errors?: string[];
}

// Form Validation Schemas (for Zod)
export interface CreateAgreementForm {
  tutorId: string;
  subject: string;
  hourlyRate: number;
  totalHours: number;
  sessionDuration: number;
  sessionsPerWeek: number;
  startDate: string;
  meetingType: 'online' | 'in-person' | 'hybrid';
  specialRequirements?: string;
  terms: {
    cancellationPolicy: string;
    reschedulePolicy: string;
    refundPolicy: string;
    expectations: string[];
  };
}

export interface PaymentForm {
  agreementId: string;
  paymentMethod: {
    type: string;
    provider: string;
  };
  billingAddress?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
}

export interface SessionBookingForm {
  agreementId: string;
  date: string;
  time: string;
  duration: number;
  notes?: string;
}

// Statistics and Analytics Types
export interface AgreementStats {
  total: number;
  active: number;
  completed: number;
  cancelled: number;
  disputed: number;
  totalRevenue: number;
  averageRating: number;
}

export interface TutorEarnings {
  totalEarned: number;
  pending: number;
  thisMonth: number;
  lastMonth: number;
  sessionsCompleted: number;
  averageRating: number;
  topSubjects: { subject: string; sessions: number; earnings: number }[];
}

export interface PlatformMetrics {
  totalAgreements: number;
  activeUsers: number;
  totalRevenue: number;
  averageSessionRating: number;
  disputeRate: number;
  topSubjects: string[];
  monthlyGrowth: number;
}
