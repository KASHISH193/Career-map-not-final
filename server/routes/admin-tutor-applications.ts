import { Router, Response } from 'express';
import { authenticate, AuthenticatedRequest } from '../middleware/auth';
import { requireAdmin } from '../middleware/admin';
import { TutorApplication } from '../models/TutorApplication';
import { TutorProfile } from '../models/TutorProfile';

const router = Router();
router.use(authenticate);
router.use(requireAdmin);

// List all applications
router.get('/', async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const apps = await TutorApplication.find({}).sort({ createdAt: -1 }).populate('user');
    res.json({ success: true, message: 'Applications retrieved', data: apps });
  } catch (error: any) {
    console.error('Admin list tutor applications error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// Update application status (approve/reject)
router.patch('/:id', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status, reviewNotes } = req.body as { status: 'approved' | 'rejected' | 'pending'; reviewNotes?: string };

    if (!['approved', 'rejected', 'pending'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const app = await TutorApplication.findById(id);
    if (!app) return res.status(404).json({ success: false, message: 'Application not found' });

    app.status = status;
    app.reviewNotes = reviewNotes;
    app.reviewedBy = req.user._id;
    app.reviewedAt = new Date();
    await app.save();

    if (status === 'approved') {
      const existingProfile = await TutorProfile.findOne({ userId: app.userId });
      if (!existingProfile) {
        await TutorProfile.create({
          userId: app.userId,
          subjects: app.subjects,
          qualifications: app.qualifications,
          experience: app.experience,
          hourlyRates: app.hourlyRates,
          availability: app.availability,
          bio: app.bio,
          languages: app.languages,
          teachingStyle: app.teachingStyle,
          certifications: app.certifications,
          isVerified: true
        });
      } else {
        existingProfile.subjects = app.subjects;
        existingProfile.qualifications = app.qualifications as any;
        existingProfile.experience = app.experience as any;
        (existingProfile as any).hourlyRates = app.hourlyRates as any;
        existingProfile.availability = app.availability as any;
        existingProfile.bio = app.bio as any;
        existingProfile.languages = app.languages as any;
        existingProfile.teachingStyle = app.teachingStyle as any;
        existingProfile.certifications = app.certifications as any;
        existingProfile.isVerified = true;
        await existingProfile.save();
      }
    }

    res.json({ success: true, message: 'Application updated', data: app });
  } catch (error: any) {
    console.error('Admin update tutor application error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

export default router;
