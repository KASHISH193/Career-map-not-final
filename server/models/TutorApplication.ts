import mongoose from 'mongoose';

const qualificationSchema = new mongoose.Schema({
  degree: { type: String, required: true },
  institution: { type: String, required: true },
  year: { type: Number, required: true },
  field: { type: String, required: true }
});

const availabilitySlotSchema = new mongoose.Schema({
  dayOfWeek: { type: Number, required: true, min: 0, max: 6 },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  timezone: { type: String, required: true }
});

const tutorApplicationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  subjects: [{ type: String, required: true }],
  qualifications: [qualificationSchema],
  experience: { type: Number, required: true },
  hourlyRates: {
    type: Map,
    of: Number
  },
  availability: [availabilitySlotSchema],
  bio: { type: String, required: true },
  languages: [{ type: String }],
  teachingStyle: { type: String },
  certifications: [{ type: String }],
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending', index: true },
  reviewNotes: { type: String },
  reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  reviewedAt: { type: Date }
}, { timestamps: true });

// Populate user
(tutorApplicationSchema as any).virtual('user', {
  ref: 'User',
  localField: 'userId',
  foreignField: '_id',
  justOne: true
});

tutorApplicationSchema.set('toJSON', { virtuals: true });

export const TutorApplication = (mongoose.models.TutorApplication as mongoose.Model<any>) || mongoose.model('TutorApplication', tutorApplicationSchema);
