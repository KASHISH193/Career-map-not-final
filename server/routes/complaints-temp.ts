import { Router, Response } from 'express';
import { authenticate as authenticateTemp, AuthenticatedRequest as TempReq } from '../middleware/auth-temp';

interface TempComplaint {
  _id: string;
  userId: string;
  userEmail: string;
  title: string;
  category: 'general' | 'technical' | 'billing' | 'abuse' | 'other';
  description: string;
  status: 'open' | 'in_progress' | 'resolved';
  createdAt: string;
  updatedAt: string;
}

export const tempComplaintsStore: TempComplaint[] = [];

let socketIO: any = null;
export const setComplaintsSocketIOTemp = (io: any) => { socketIO = io; };

const router = Router();

// Create complaint
router.post('/', authenticateTemp, (req: TempReq, res: Response) => {
  const { title, category, description } = req.body;
  if (!title || !description) {
    return res.status(400).json({ success: false, message: 'Title and description are required' });
  }

  const now = new Date().toISOString();
  const complaint: TempComplaint = {
    _id: `complaint-${Date.now()}`,
    userId: req.user._id,
    userEmail: req.user.email,
    title: String(title).trim(),
    category: (category || 'general').toLowerCase(),
    description: String(description).trim(),
    status: 'open',
    createdAt: now,
    updatedAt: now
  };

  tempComplaintsStore.unshift(complaint);

  if (socketIO) {
    socketIO.emit('admin:new-complaint', {
      type: 'user_complaint',
      user: req.user,
      complaint,
      timestamp: new Date(),
      message: `New complaint submitted by ${req.user.firstName} ${req.user.lastName}`
    });
  }

  res.status(201).json({ success: true, message: 'Complaint submitted (temporary mode)', data: complaint });
});

// Get current user's complaints
router.get('/', authenticateTemp, (req: TempReq, res: Response) => {
  const mine = tempComplaintsStore.filter(c => c.userId === req.user._id);
  res.json({ success: true, message: 'Complaints retrieved (temporary mode)', data: mine });
});

export default router;
