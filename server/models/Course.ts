import mongoose, { Document, Schema } from 'mongoose';

export interface ICourse extends Document {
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

const CourseSchema: Schema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  provider: {
    type: String,
    required: true,
    trim: true
  },
  instructor: {
    name: {
      type: String,
      required: true
    },
    bio: String,
    credentials: [String],
    rating: {
      type: Number,
      min: 0,
      max: 5
    }
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  subcategory: {
    type: String,
    trim: true
  },
  difficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    required: true
  },
  duration: {
    total: {
      type: Number,
      required: true
    },
    weeks: Number,
    hoursPerWeek: Number
  },
  format: {
    type: String,
    enum: ['online', 'offline', 'hybrid', 'self-paced'],
    required: true
  },
  price: {
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    currency: {
      type: String,
      default: 'USD'
    },
    type: {
      type: String,
      enum: ['free', 'paid', 'subscription', 'one-time'],
      required: true
    }
  },
  skills: [{
    type: String,
    trim: true
  }],
  prerequisites: [String],
  curriculum: [{
    module: {
      type: Number,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    description: String,
    duration: Number,
    topics: [String]
  }],
  learningOutcomes: [String],
  certification: {
    available: {
      type: Boolean,
      default: false
    },
    provider: String,
    accredited: Boolean,
    validityPeriod: Number
  },
  ratings: {
    overall: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },
    difficulty: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },
    quality: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },
    value: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },
    totalReviews: {
      type: Number,
      default: 0
    }
  },
  enrollment: {
    current: {
      type: Number,
      default: 0
    },
    capacity: Number,
    startDate: Date,
    endDate: Date,
    applicationDeadline: Date
  },
  requirements: {
    technical: [String],
    timeCommitment: String,
    hardware: [String],
    software: [String]
  },
  careerPaths: [String],
  tags: [String],
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Index for better performance
CourseSchema.index({ title: 1 });
CourseSchema.index({ provider: 1 });
CourseSchema.index({ category: 1, difficulty: 1 });
CourseSchema.index({ 'price.type': 1, 'price.amount': 1 });
CourseSchema.index({ tags: 1 });
CourseSchema.index({ skills: 1 });
CourseSchema.index({ isFeatured: 1, isActive: 1 });

export const Course = (mongoose.models.Course as mongoose.Model<ICourse>) || mongoose.model<ICourse>('Course', CourseSchema);
