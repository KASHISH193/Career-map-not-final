import mongoose, { Document, Schema } from 'mongoose';

export interface ISkill extends Document {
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

const SkillSchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true,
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
  type: {
    type: String,
    enum: ['technical', 'soft', 'business', 'creative'],
    required: true
  },
  difficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    required: true
  },
  prerequisites: [{
    type: String,
    trim: true
  }],
  learningResources: [{
    type: {
      type: String,
      enum: ['course', 'book', 'tutorial', 'practice', 'certification'],
      required: true
    },
    title: {
      type: String,
      required: true
    },
    provider: {
      type: String,
      required: true
    },
    url: String,
    price: Number,
    currency: {
      type: String,
      default: 'USD'
    },
    duration: Number,
    rating: {
      type: Number,
      min: 0,
      max: 5
    },
    description: String
  }],
  relatedSkills: [{
    type: String,
    trim: true
  }],
  careerPaths: [{
    type: String,
    trim: true
  }],
  demandLevel: {
    type: String,
    enum: ['low', 'medium', 'high', 'very-high'],
    required: true
  },
  marketValue: {
    salaryImpact: {
      type: Number,
      min: 0,
      max: 100
    },
    jobOpenings: {
      type: Number,
      default: 0
    },
    trendDirection: {
      type: String,
      enum: ['declining', 'stable', 'growing', 'rapidly-growing'],
      required: true
    }
  },
  assessmentCriteria: {
    knowledgeAreas: [String],
    practicalSkills: [String],
    certifications: [String]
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
SkillSchema.index({ name: 1 });
SkillSchema.index({ category: 1, type: 1 });
SkillSchema.index({ tags: 1 });
SkillSchema.index({ demandLevel: 1 });

export const Skill = (mongoose.models.Skill as mongoose.Model<ISkill>) || mongoose.model<ISkill>('Skill', SkillSchema);
