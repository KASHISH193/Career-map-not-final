import mongoose, { Document, Schema } from 'mongoose';

export interface ICareerPath extends Document {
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

const CareerPathSchema: Schema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  difficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    required: true
  },
  duration: {
    estimated: {
      type: Number,
      required: true
    },
    unit: {
      type: String,
      enum: ['months', 'years'],
      default: 'months'
    }
  },
  requiredSkills: [{
    skillId: {
      type: String,
      required: true
    },
    skillName: {
      type: String,
      required: true
    },
    level: {
      type: String,
      enum: ['basic', 'intermediate', 'advanced'],
      required: true
    },
    isRequired: {
      type: Boolean,
      default: true
    }
  }],
  learningPath: [{
    phase: {
      type: Number,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    description: String,
    estimatedDuration: {
      type: Number,
      required: true
    },
    skills: [String],
    resources: [String]
  }],
  careerRoles: [{
    title: {
      type: String,
      required: true
    },
    level: {
      type: String,
      enum: ['entry', 'mid', 'senior', 'lead'],
      required: true
    },
    averageSalary: {
      min: Number,
      max: Number,
      currency: {
        type: String,
        default: 'USD'
      }
    },
    responsibilities: [String],
    requirements: [String]
  }],
  industryDemand: {
    level: {
      type: String,
      enum: ['low', 'medium', 'high', 'very-high'],
      required: true
    },
    growthRate: Number,
    description: String
  },
  prerequisites: {
    education: [String],
    experience: [String],
    certifications: [String]
  },
  successMetrics: {
    completionRate: {
      type: Number,
      min: 0,
      max: 100
    },
    averageTimeToComplete: Number,
    jobPlacementRate: {
      type: Number,
      min: 0,
      max: 100
    },
    salaryIncrease: Number
  },
  tags: [String],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for better performance
CareerPathSchema.index({ category: 1, difficulty: 1 });
CareerPathSchema.index({ tags: 1 });
CareerPathSchema.index({ 'requiredSkills.skillName': 1 });

export const CareerPath = (mongoose.models.CareerPath as mongoose.Model<ICareerPath>) || mongoose.model<ICareerPath>('CareerPath', CareerPathSchema);
