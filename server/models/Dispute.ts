import mongoose from 'mongoose';

const disputeEvidenceSchema = new mongoose.Schema({
  type: { 
    type: String, 
    enum: ['text', 'image', 'document', 'session_recording'],
    required: true 
  },
  content: { type: String, required: true },
  uploadedAt: { type: Date, default: Date.now }
});

const disputeSchema = new mongoose.Schema({
  agreementId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Agreement', 
    required: true 
  },
  raisedBy: { 
    type: String, 
    enum: ['tutor', 'student'],
    required: true 
  },
  reason: { type: String, required: true },
  description: { type: String, required: true },
  evidence: [disputeEvidenceSchema],
  status: { 
    type: String, 
    enum: ['open', 'investigating', 'resolved', 'escalated'],
    default: 'open'
  },
  resolution: { type: String },
  adminNotes: { type: String },
  resolvedAt: { type: Date },
  assignedTo: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' // Admin who is handling the dispute
  }
}, {
  timestamps: true
});

// Indexes for performance
disputeSchema.index({ agreementId: 1 });
disputeSchema.index({ status: 1, createdAt: -1 });
disputeSchema.index({ assignedTo: 1, status: 1 });

export const Dispute = (mongoose.models.Dispute as mongoose.Model<any>) || mongoose.model('Dispute', disputeSchema);
