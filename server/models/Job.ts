import mongoose, { Document, Schema } from 'mongoose';

export interface IJob extends Document {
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

const JobSchema: Schema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  company: {
    name: {
      type: String,
      required: true,
      trim: true
    },
    logo: String,
    size: {
      type: String,
      enum: ['startup', 'small', 'medium', 'large', 'enterprise'],
      required: true
    },
    industry: {
      type: String,
      required: true,
      trim: true
    },
    location: {
      type: String,
      required: true
    },
    website: String,
    description: String
  },
  description: {
    type: String,
    required: true
  },
  requirements: {
    experience: {
      min: {
        type: Number,
        required: true,
        min: 0
      },
      max: Number,
      unit: {
        type: String,
        enum: ['months', 'years'],
        required: true
      }
    },
    education: [String],
    skills: {
      required: [{
        type: String,
        required: true
      }],
      preferred: [String]
    },
    certifications: [String],
    languages: [String]
  },
  responsibilities: [{
    type: String,
    required: true
  }],
  benefits: [String],
  salary: {
    min: Number,
    max: Number,
    currency: {
      type: String,
      default: 'USD'
    },
    period: {
      type: String,
      enum: ['hourly', 'monthly', 'yearly'],
      required: true
    },
    negotiable: {
      type: Boolean,
      default: false
    }
  },
  location: {
    type: {
      type: String,
      enum: ['remote', 'onsite', 'hybrid'],
      required: true
    },
    city: String,
    state: String,
    country: {
      type: String,
      required: true
    },
    timezone: String
  },
  employment: {
    type: {
      type: String,
      enum: ['full-time', 'part-time', 'contract', 'internship', 'freelance'],
      required: true
    },
    duration: String,
    startDate: Date
  },
  applicationInfo: {
    deadline: Date,
    process: [String],
    contactEmail: String,
    applicationUrl: String,
    howToApply: String
  },
  postedDate: {
    type: Date,
    default: Date.now
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['active', 'closed', 'filled', 'paused'],
    default: 'active'
  },
  featured: {
    type: Boolean,
    default: false
  },
  urgentHiring: {
    type: Boolean,
    default: false
  },
  careerLevel: {
    type: String,
    enum: ['entry', 'mid', 'senior', 'executive'],
    required: true
  },
  careerPaths: [String],
  tags: [String],
  applicantCount: {
    type: Number,
    default: 0
  },
  viewCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for better performance
JobSchema.index({ title: 1 });
JobSchema.index({ 'company.name': 1 });
JobSchema.index({ 'company.industry': 1 });
JobSchema.index({ 'location.type': 1, 'location.country': 1 });
JobSchema.index({ 'employment.type': 1 });
JobSchema.index({ careerLevel: 1 });
JobSchema.index({ status: 1, featured: 1 });
JobSchema.index({ postedDate: -1 });
JobSchema.index({ tags: 1 });
JobSchema.index({ 'requirements.skills.required': 1 });

export const Job = (mongoose.models.Job as mongoose.Model<IJob>) || mongoose.model<IJob>('Job', JobSchema);
