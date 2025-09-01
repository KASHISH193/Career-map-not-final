import mongoose from 'mongoose';

const digitalSignatureSchema = new mongoose.Schema({
  signedAt: { type: Date, required: true },
  ipAddress: { type: String, required: true },
  deviceInfo: { type: String, required: true },
  signatureData: { type: String, required: true }
});

const agreementTermsSchema = new mongoose.Schema({
  sessionDuration: { type: Number, required: true }, // minutes
  sessionsPerWeek: { type: Number, required: true },
  cancellationPolicy: { type: String, required: true },
  reschedulePolicy: { type: String, required: true },
  refundPolicy: { type: String, required: true },
  expectations: [{ type: String }],
  deliverables: [{ type: String }],
  specialRequirements: { type: String },
  meetingType: { 
    type: String, 
    enum: ['online', 'in-person', 'hybrid'], 
    required: true 
  },
  timezone: { type: String, required: true }
});

const agreementSchema = new mongoose.Schema({
  tutorId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  studentId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  subject: { type: String, required: true },
  hourlyRate: { type: Number, required: true },
  totalHours: { type: Number, required: true },
  totalAmount: { type: Number, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  terms: { type: agreementTermsSchema, required: true },
  status: { 
    type: String, 
    enum: ['draft', 'pending', 'active', 'completed', 'cancelled', 'disputed'],
    default: 'draft'
  },
  paymentStatus: { 
    type: String, 
    enum: ['pending', 'paid', 'escrowed', 'released', 'refunded'],
    default: 'pending'
  },
  signatures: {
    tutor: digitalSignatureSchema,
    student: digitalSignatureSchema
  }
}, {
  timestamps: true
});

// Virtual for populating related data
agreementSchema.virtual('tutor', {
  ref: 'User',
  localField: 'tutorId',
  foreignField: '_id',
  justOne: true
});

agreementSchema.virtual('student', {
  ref: 'User',
  localField: 'studentId',
  foreignField: '_id',
  justOne: true
});

agreementSchema.virtual('sessions', {
  ref: 'Session',
  localField: '_id',
  foreignField: 'agreementId'
});

agreementSchema.virtual('payments', {
  ref: 'Payment',
  localField: '_id',
  foreignField: 'agreementId'
});

// Ensure virtual fields are serialized
agreementSchema.set('toJSON', { virtuals: true });

// Indexes for performance
agreementSchema.index({ tutorId: 1, status: 1 });
agreementSchema.index({ studentId: 1, status: 1 });
agreementSchema.index({ status: 1, createdAt: -1 });
agreementSchema.index({ subject: 1 });

export const Agreement = (mongoose.models.Agreement as mongoose.Model<any>) || mongoose.model('Agreement', agreementSchema);
