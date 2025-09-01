import mongoose, { Schema, Document } from 'mongoose';

export interface IComplaint extends Document {
  userId: string;
  userEmail: string;
  title: string;
  category: 'general' | 'technical' | 'billing' | 'abuse' | 'other';
  description: string;
  status: 'open' | 'in_progress' | 'resolved';
  createdAt: Date;
  updatedAt: Date;
}

const ComplaintSchema: Schema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    userEmail: { type: String, required: true },
    title: { type: String, required: true, maxlength: 200 },
    category: {
      type: String,
      enum: ['general', 'technical', 'billing', 'abuse', 'other'],
      default: 'general',
      index: true
    },
    description: { type: String, required: true, maxlength: 2000 },
    status: { type: String, enum: ['open', 'in_progress', 'resolved'], default: 'open', index: true }
  },
  { timestamps: true }
);

export const Complaint = (mongoose.models.Complaint as mongoose.Model<IComplaint>) || mongoose.model<IComplaint>('Complaint', ComplaintSchema);
