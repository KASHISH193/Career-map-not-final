import { Router, Response } from 'express';
import { authenticate as authenticateTemp, AuthenticatedRequest as TempReq } from '../middleware/auth-temp';
import { requireAdmin } from '../middleware/admin';
import { tempTutorApplicationsStore as apps } from './tutor-applications-temp';

const router = Router();
router.use(authenticateTemp);
router.use(requireAdmin);

router.get('/', (_req: TempReq, res: Response) => {
  res.json({ success: true, message: 'Applications retrieved (temporary mode)', data: apps });
});

router.patch('/:id', (req: TempReq, res: Response) => {
  const { id } = req.params;
  const { status, reviewNotes } = req.body as { status: 'approved' | 'rejected' | 'pending'; reviewNotes?: string };
  if (!['approved', 'rejected', 'pending'].includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid status' });
  }
  const idx = apps.findIndex(a => a._id === id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Application not found' });

  apps[idx].status = status;
  apps[idx].reviewNotes = reviewNotes;
  apps[idx].reviewedBy = req.user._id;
  apps[idx].reviewedAt = new Date().toISOString();
  apps[idx].updatedAt = new Date().toISOString();

  res.json({ success: true, message: 'Application updated (temporary mode)', data: apps[idx] });
});

export default router;
