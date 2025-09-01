import mongoose from 'mongoose';

const sessionMaterialSchema = new mongoose.Schema({
  type: { 
    type: String, 
    enum: ['document', 'video', 'audio', 'link', 'assignment'],
    required: true 
  },
  name: { type: String, required: true },
  url: { type: String, required: true },
  uploadedBy: { 
    type: String, 
    enum: ['tutor', 'student'],
    required: true 
  },
  uploadedAt: { type: Date, default: Date.now }
});

const attendanceSchema = new mongoose.Schema({
  tutorPresent: { type: Boolean, default: false },
  studentPresent: { type: Boolean, default: false },
  joinedAt: { type: Date },
  leftAt: { type: Date }
});

const feedbackSchema = new mongoose.Schema({
  tutorFeedback: { type: String },
  studentFeedback: { type: String },
  tutorRating: { type: Number, min: 1, max: 5 },
  studentRating: { type: Number, min: 1, max: 5 }
});

const sessionSchema = new mongoose.Schema({
  agreementId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Agreement', 
    required: true 
  },
  sessionNumber: { type: Number, required: true },
  scheduledDate: { type: Date, required: true },
  duration: { type: Number, required: true }, // minutes
  status: { 
    type: String, 
    enum: ['scheduled', 'ongoing', 'completed', 'cancelled', 'no-show-tutor', 'no-show-student'],
    default: 'scheduled'
  },
  meetingLink: { type: String },
  sessionNotes: { type: String },
  materials: [sessionMaterialSchema],
  attendance: { type: attendanceSchema, default: () => ({}) },
  feedback: feedbackSchema
}, {
  timestamps: true
});

// Indexes for performance
sessionSchema.index({ agreementId: 1, scheduledDate: 1 });
sessionSchema.index({ status: 1, scheduledDate: 1 });
sessionSchema.index({ scheduledDate: 1 });

export const Session = (mongoose.models.Session as mongoose.Model<any>) || mongoose.model('Session', sessionSchema);
