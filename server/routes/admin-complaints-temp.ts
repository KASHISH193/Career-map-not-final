import { Router, Response } from 'express';
import { authenticate as authenticateTemp, AuthenticatedRequest as TempReq } from '../middleware/auth-temp';
import { requireAdmin } from '../middleware/admin';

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

import { tempComplaintsStore as complaints } from './complaints-temp';

const router = Router();
router.use(authenticateTemp);
router.use(requireAdmin);

router.get('/', (_req: TempReq, res: Response) => {
  res.json({ success: true, message: 'Complaints retrieved (temporary mode)', data: complaints });
});

router.patch('/:id', (req: TempReq, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;
  if (!['open', 'in_progress', 'resolved'].includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid status' });
  }
  const idx = complaints.findIndex(c => c._id === id);
  if (idx === -1) {
    return res.status(404).json({ success: false, message: 'Complaint not found' });
  }
  complaints[idx].status = status;
  complaints[idx].updatedAt = new Date().toISOString();
  res.json({ success: true, message: 'Complaint updated (temporary mode)', data: complaints[idx] });
});

export default router;
