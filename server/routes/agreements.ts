import express from 'express';
import { verifyToken, JwtPayload } from '../utils/jwt';
import { TutoringAgreement, CreateAgreementForm } from '../../shared/agreements';
import { agreementStorage } from '../utils/shared-agreement-storage';

const router = express.Router();

// Token-only authentication that works with both temp and persistent users
const authenticate = (req: any, res: any, next: any) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Access denied. No token provided.' });
    }
    const token = authHeader.substring(7);
    const decoded: JwtPayload = verifyToken(token);
    req.user = { id: decoded.userId };
    next();
  } catch (e) {
    return res.status(401).json({ success: false, message: 'Invalid token.' });
  }
};

// Create a new agreement
router.post('/', authenticate, async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    const agreementData: CreateAgreementForm = req.body;

    // Validate required fields
    if (!agreementData.tutorId || !agreementData.subject || !agreementData.hourlyRate || !agreementData.totalHours) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: tutorId, subject, hourlyRate, totalHours'
      });
    }

    // Ensure the tutor is an approved/verified tutor
    try {
      const { TutorProfile } = await import('../models/TutorProfile');
      const profile: any = await (TutorProfile as any).findOne({ $or: [{ userId: agreementData.tutorId }, { _id: agreementData.tutorId }], isVerified: true });
      if (!profile) {
        return res.status(403).json({ success: false, message: 'Selected tutor is not approved yet' });
      }
    } catch (e) {
      // If DB not available, proceed only if tutorId looks like known mentor ids from demo
      const allowedIds = ['mentor-1','mentor-2','mentor-3','mentor-4'];
      if (!allowedIds.includes(String(agreementData.tutorId))) {
        return res.status(403).json({ success: false, message: 'Tutor not approved' });
      }
    }

    // Calculate total amount if not provided
    const totalAmount = agreementData.totalAmount || (agreementData.hourlyRate * agreementData.totalHours);

    // Create agreement using temporary storage
    const savedAgreement = agreementStorage.create({
      tutorId: agreementData.tutorId,
      studentId: userId,
      subject: agreementData.subject,
      hourlyRate: agreementData.hourlyRate,
      totalHours: agreementData.totalHours,
      totalAmount: totalAmount,
      startDate: new Date(agreementData.startDate || Date.now()),
      endDate: new Date(Date.now() + (30 * 24 * 60 * 60 * 1000)), // 30 days from now as default
      terms: {
        sessionDuration: agreementData.sessionDuration || 60,
        sessionsPerWeek: agreementData.sessionsPerWeek || 1,
        cancellationPolicy: agreementData.terms?.cancellationPolicy || '24h',
        reschedulePolicy: agreementData.terms?.reschedulePolicy || 'unlimited',
        refundPolicy: agreementData.terms?.refundPolicy || '7-days',
        expectations: agreementData.terms?.expectations || [],
        deliverables: [],
        specialRequirements: agreementData.specialRequirements || '',
        meetingType: agreementData.meetingType || 'online',
        timezone: 'Asia/Karachi'
      },
      status: 'pending',
      paymentStatus: 'pending',
      signatures: {}
    });

    res.status(201).json({
      success: true,
      message: 'Agreement created successfully',
      data: savedAgreement
    });

  } catch (error: any) {
    console.error('Error creating agreement:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to create agreement'
    });
  }
});

// Get agreements for the current user
router.get('/', authenticate, async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    // Get agreements where user is either tutor or student
    const agreements = agreementStorage.find({
      $or: [
        { tutorId: userId },
        { studentId: userId }
      ]
    });

    res.json({
      success: true,
      data: agreements
    });

  } catch (error: any) {
    console.error('Error fetching agreements:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch agreements'
    });
  }
});

// Get a specific agreement
router.get('/:id', authenticate, async (req, res) => {
  try {
    const userId = req.user?.id;
    const agreementId = req.params.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    const agreement = agreementStorage.findById(agreementId);

    if (!agreement) {
      return res.status(404).json({
        success: false,
        message: 'Agreement not found'
      });
    }

    // Check if user is part of this agreement
    if (agreement.tutorId !== userId && agreement.studentId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.json({
      success: true,
      data: agreement
    });

  } catch (error: any) {
    console.error('Error fetching agreement:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch agreement'
    });
  }
});

// Update agreement status
router.patch('/:id/status', authenticate, async (req, res) => {
  try {
    const userId = req.user?.id;
    const agreementId = req.params.id;
    const { status } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    const agreement = agreementStorage.findById(agreementId);

    if (!agreement) {
      return res.status(404).json({
        success: false,
        message: 'Agreement not found'
      });
    }

    // Check if user is part of this agreement
    if (agreement.tutorId !== userId && agreement.studentId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Update status using temporary storage
    const updatedAgreement = agreementStorage.update(agreementId, {
      status: status
    });

    if (!updatedAgreement) {
      return res.status(500).json({
        success: false,
        message: 'Failed to update agreement'
      });
    }

    res.json({
      success: true,
      message: 'Agreement status updated successfully',
      data: updatedAgreement
    });

  } catch (error: any) {
    console.error('Error updating agreement status:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to update agreement status'
    });
  }
});

export default router;
