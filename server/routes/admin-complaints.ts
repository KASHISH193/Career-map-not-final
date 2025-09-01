import { Router, Response } from 'express';
import { authenticate, AuthenticatedRequest } from '../middleware/auth';
import { requireAdmin } from '../middleware/admin';
import { Complaint } from '../models/Complaint';

const router = Router();

router.use(authenticate);
router.use(requireAdmin);

// List complaints
router.get('/', async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const complaints = await Complaint.find({}).sort({ createdAt: -1 });
    res.json({ success: true, message: 'Complaints retrieved', data: complaints });
  } catch (error: any) {
    console.error('Admin list complaints error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// Update complaint status
router.patch('/:id', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['open', 'in_progress', 'resolved'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const updated = await Complaint.findByIdAndUpdate(
      id,
      { $set: { status } },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    res.json({ success: true, message: 'Complaint updated', data: updated });
  } catch (error: any) {
    console.error('Admin update complaint error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

export default router;
