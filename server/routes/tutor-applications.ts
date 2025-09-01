import { Router, Response } from 'express';
import { authenticate, AuthenticatedRequest } from '../middleware/auth';
import { TutorApplication } from '../models/TutorApplication';

let socketIO: any = null;
export const setTutorApplicationsSocketIO = (io: any) => { socketIO = io; };

const router = Router();

// Submit a tutor application
router.post('/', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { subjects, qualifications, experience, hourlyRates, availability, bio, languages, teachingStyle, certifications } = req.body;

    if (!subjects || !Array.isArray(subjects) || subjects.length === 0 || !bio || typeof experience !== 'number') {
      return res.status(400).json({ success: false, message: 'Invalid application data' });
    }

    const existingPending = await TutorApplication.findOne({ userId: req.user._id, status: 'pending' });
    if (existingPending) {
      return res.status(400).json({ success: false, message: 'You already have a pending application' });
    }

    const app = await TutorApplication.create({
      userId: req.user._id,
      subjects: subjects.map((s: string) => String(s).trim()),
      qualifications: Array.isArray(qualifications) ? qualifications : [],
      experience,
      hourlyRates: hourlyRates || {},
      availability: Array.isArray(availability) ? availability : [],
      bio: String(bio).trim(),
      languages: Array.isArray(languages) ? languages : [],
      teachingStyle: teachingStyle ? String(teachingStyle) : undefined,
      certifications: Array.isArray(certifications) ? certifications : []
    });

    if (socketIO) {
      socketIO.emit('admin:new-tutor-application', {
        type: 'tutor_application',
        user: { _id: req.user._id, email: req.user.email, firstName: req.user.firstName, lastName: req.user.lastName, role: req.user.role },
        application: app,
        timestamp: new Date(),
        message: `New tutor application from ${req.user.firstName} ${req.user.lastName}`
      });
    }

    res.status(201).json({ success: true, message: 'Application submitted', data: app });
  } catch (error: any) {
    console.error('Submit tutor application error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// Get current user's applications
router.get('/', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const apps = await TutorApplication.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, message: 'Applications retrieved', data: apps });
  } catch (error: any) {
    console.error('List tutor applications error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

export default router;
