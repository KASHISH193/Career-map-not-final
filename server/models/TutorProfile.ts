import mongoose from 'mongoose';

const qualificationSchema = new mongoose.Schema({
  degree: { type: String, required: true },
  institution: { type: String, required: true },
  year: { type: Number, required: true },
  field: { type: String, required: true },
  verified: { type: Boolean, default: false }
});

const availabilitySlotSchema = new mongoose.Schema({
  dayOfWeek: { type: Number, required: true, min: 0, max: 6 }, // 0 = Sunday
  startTime: { type: String, required: true }, // HH:MM format
  endTime: { type: String, required: true }, // HH:MM format
  timezone: { type: String, required: true }
});

const tutorProfileSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true,
    unique: true 
  },
  subjects: [{ type: String, required: true }],
  qualifications: [qualificationSchema],
  experience: { type: Number, required: true }, // years
  hourlyRates: { 
    type: Map, 
    of: Number // subject -> rate mapping
  },
  availability: [availabilitySlotSchema],
  bio: { type: String, required: true },
  languages: [{ type: String }],
  teachingStyle: { type: String },
  certifications: [{ type: String }],
  rating: { type: Number, default: 0, min: 0, max: 5 },
  totalSessions: { type: Number, default: 0 },
  isVerified: { type: Boolean, default: false },
  verificationDocuments: [{ type: String }], // URLs to uploaded documents
  profileImage: { type: String },
  videoIntroduction: { type: String }, // URL to video
  achievements: [{ type: String }],
  specializations: [{ type: String }]
}, {
  timestamps: true
});

// Virtual for populating user data
tutorProfileSchema.virtual('user', {
  ref: 'User',
  localField: 'userId',
  foreignField: '_id',
  justOne: true
});

// Ensure virtual fields are serialized
tutorProfileSchema.set('toJSON', { virtuals: true });

// Indexes for performance
tutorProfileSchema.index({ subjects: 1 });
tutorProfileSchema.index({ isVerified: 1, rating: -1 });
tutorProfileSchema.index({ 'hourlyRates': 1 });

export const TutorProfile = (mongoose.models.TutorProfile as mongoose.Model<any>) || mongoose.model('TutorProfile', tutorProfileSchema);
