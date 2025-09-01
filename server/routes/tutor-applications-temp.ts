import { Router, Response } from 'express';
import { authenticate as authenticateTemp, AuthenticatedRequest as TempReq } from '../middleware/auth-temp';

interface TempQualification { degree: string; institution: string; year: number; field: string; }
interface TempAvailability { dayOfWeek: number; startTime: string; endTime: string; timezone: string; }
export interface TempTutorApplication {
  _id: string;
  userId: string;
  user?: any;
  subjects: string[];
  qualifications: TempQualification[];
  experience: number;
  hourlyRates?: Record<string, number>;
  availability: TempAvailability[];
  bio: string;
  languages: string[];
  teachingStyle?: string;
  certifications: string[];
  status: 'pending' | 'approved' | 'rejected';
  reviewNotes?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export const tempTutorApplicationsStore: TempTutorApplication[] = [];

let socketIO: any = null;
export const setTutorApplicationsSocketIOTemp = (io: any) => { socketIO = io; };

const router = Router();

router.post('/', authenticateTemp, (req: TempReq, res: Response) => {
  const { subjects, qualifications, experience, hourlyRates, availability, bio, languages, teachingStyle, certifications } = req.body;
  if (!subjects || !Array.isArray(subjects) || subjects.length === 0 || !bio || typeof experience !== 'number') {
    return res.status(400).json({ success: false, message: 'Invalid application data' });
  }

  const hasPending = tempTutorApplicationsStore.some(a => a.userId === req.user._id && a.status === 'pending');
  if (hasPending) {
    return res.status(400).json({ success: false, message: 'You already have a pending application' });
  }

  const now = new Date().toISOString();
  const app: TempTutorApplication = {
    _id: `tutor-app-${Date.now()}`,
    userId: req.user._id,
    user: req.user,
    subjects: subjects.map((s: string) => String(s).trim()),
    qualifications: Array.isArray(qualifications) ? qualifications : [],
    experience,
    hourlyRates: hourlyRates || {},
    availability: Array.isArray(availability) ? availability : [],
    bio: String(bio).trim(),
    languages: Array.isArray(languages) ? languages : [],
    teachingStyle: teachingStyle ? String(teachingStyle) : undefined,
    certifications: Array.isArray(certifications) ? certifications : [],
    status: 'pending',
    createdAt: now,
    updatedAt: now
  };

  tempTutorApplicationsStore.unshift(app);

  if (socketIO) {
    socketIO.emit('admin:new-tutor-application', {
      type: 'tutor_application',
      user: req.user,
      application: app,
      timestamp: new Date(),
      message: `New tutor application from ${req.user.firstName} ${req.user.lastName}`
    });
  }

  res.status(201).json({ success: true, message: 'Application submitted (temporary mode)', data: app });
});

router.get('/', authenticateTemp, (req: TempReq, res: Response) => {
  const mine = tempTutorApplicationsStore.filter(a => a.userId === req.user._id);
  res.json({ success: true, message: 'Applications retrieved (temporary mode)', data: mine });
});

export default router;
