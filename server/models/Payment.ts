import mongoose from 'mongoose';

const paymentMethodSchema = new mongoose.Schema({
  type: { 
    type: String, 
    enum: ['card', 'bank_transfer', 'digital_wallet', 'mobile_banking'],
    required: true 
  },
  provider: { 
    type: String, 
    enum: ['stripe', 'paypal', 'jazzcash', 'easypaisa', 'sadapay'],
    required: true 
  },
  last4: { type: String },
  holderName: { type: String }
});

const releaseConditionSchema = new mongoose.Schema({
  type: { 
    type: String, 
    enum: ['session_completion', 'time_based', 'manual_approval'],
    required: true 
  },
  description: { type: String, required: true },
  met: { type: Boolean, default: false },
  metAt: { type: Date }
});

const escrowDetailsSchema = new mongoose.Schema({
  escrowId: { type: String, required: true },
  heldAmount: { type: Number, required: true },
  releaseConditions: [releaseConditionSchema],
  disputeDeadline: { type: Date, required: true },
  status: { 
    type: String, 
    enum: ['held', 'released', 'disputed', 'refunded'],
    default: 'held'
  },
  releaseDate: { type: Date },
  disputeReason: { type: String }
});

const paymentSchema = new mongoose.Schema({
  agreementId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Agreement', 
    required: true 
  },
  type: { 
    type: String, 
    enum: ['payment', 'refund', 'fee', 'payout'],
    required: true 
  },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'PKR' },
  status: { 
    type: String, 
    enum: ['pending', 'processing', 'completed', 'failed', 'cancelled'],
    default: 'pending'
  },
  paymentMethod: { type: paymentMethodSchema, required: true },
  escrowDetails: escrowDetailsSchema,
  gatewayResponse: { type: mongoose.Schema.Types.Mixed },
  processedAt: { type: Date }
}, {
  timestamps: true
});

// Indexes for performance
paymentSchema.index({ agreementId: 1, type: 1 });
paymentSchema.index({ status: 1, createdAt: -1 });
paymentSchema.index({ 'escrowDetails.status': 1 });

export const Payment = (mongoose.models.Payment as mongoose.Model<any>) || mongoose.model('Payment', paymentSchema);
