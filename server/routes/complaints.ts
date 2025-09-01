import { Router, Response } from 'express';
import { authenticate, AuthenticatedRequest } from '../middleware/auth';
import { Complaint } from '../models/Complaint';

let socketIO: any = null;
export const setComplaintsSocketIO = (io: any) => { socketIO = io; };

const router = Router();

// Create a complaint
router.post('/', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { title, category, description } = req.body;
    if (!title || !description) {
      return res.status(400).json({ success: false, message: 'Title and description are required' });
    }

    const complaint = await Complaint.create({
      userId: req.user._id,
      userEmail: req.user.email,
      title: title.trim(),
      category: (category || 'general').toLowerCase(),
      description: description.trim()
    });

    if (socketIO) {
      socketIO.emit('admin:new-complaint', {
        type: 'user_complaint',
        user: { _id: req.user._id, email: req.user.email, firstName: req.user.firstName, lastName: req.user.lastName, role: req.user.role },
        complaint,
        timestamp: new Date(),
        message: `New complaint submitted by ${req.user.firstName} ${req.user.lastName}`
      });
    }

    res.status(201).json({ success: true, message: 'Complaint submitted', data: complaint });
  } catch (error: any) {
    console.error('Create complaint error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// Get current user's complaints
router.get('/', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const complaints = await Complaint.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, message: 'Complaints retrieved', data: complaints });
  } catch (error: any) {
    console.error('Get complaints error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

export default router;
