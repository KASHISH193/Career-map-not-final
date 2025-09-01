import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  _id: string;
  email: string;
  password: string;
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
  isOnline: boolean;
  lastActive: Date;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const UserSchema: Schema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  cnic: {
    type: String,
    sparse: true,
    unique: true,
    trim: true
  },
  avatar: {
    type: String,
    default: null
  },
  bio: {
    type: String,
    maxlength: 500
  },
  location: {
    type: String,
    trim: true
  },
  education: {
    degree: String,
    institution: String,
    graduationYear: Number,
    currentYear: Number
  },
  skills: [{
    type: String,
    trim: true
  }],
  careerInterests: [{
    type: String,
    trim: true
  }],
  experience: [{
    title: String,
    company: String,
    duration: String,
    description: String
  }],
  progress: {
    skillsCompleted: [{
      type: String
    }],
    coursesCompleted: [{
      type: String
    }],
    certificationsEarned: [{
      type: String
    }],
    careerPathsExplored: [{
      type: String
    }]
  },
  preferences: {
    preferredIndustries: [{
      type: String
    }],
    workType: {
      type: String,
      enum: ['remote', 'hybrid', 'onsite', 'any'],
      default: 'any'
    },
    salaryExpectation: {
      min: Number,
      max: Number,
      currency: {
        type: String,
        default: 'USD'
      }
    }
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  isOnline: {
    type: Boolean,
    default: false
  },
  lastActive: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Hash password before saving
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error: any) {
    next(error);
  }
});

// Compare password method
UserSchema.methods.comparePassword = async function(candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

// Remove password from JSON output
UserSchema.methods.toJSON = function() {
  const userObject = this.toObject();
  delete userObject.password;
  return userObject;
};

export const User = (mongoose.models.User as mongoose.Model<IUser>) || mongoose.model<IUser>('User', UserSchema);
