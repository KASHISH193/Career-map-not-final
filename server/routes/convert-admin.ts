import { Router, Request, Response } from 'express';
import { User } from '../models/User';

const router = Router();

// Special endpoint to convert Kashish's account to admin
router.post('/convert-kashish-to-admin', async (req: Request, res: Response) => {
  try {
    const { email, cnic } = req.body;

    // Verify this is for Kashish's account
    if (email !== 'kashish@gmail.com' || cnic !== '1234567890123') {
      return res.status(403).json({
        success: false,
        message: 'This conversion is only for Kashish Nankani'
      });
    }

    // Remove any existing user with this email
    await User.deleteOne({ email: 'kashish@gmail.com' });

    // Remove any existing admin accounts
    await User.deleteMany({ role: 'admin' });

    // Create the admin account
    const adminUser = new User({
      email: 'kashish@gmail.com',
      password: 'admin123', // Will be hashed automatically
      firstName: 'Kashish',
      lastName: 'Nankani',
      role: 'admin',
      cnic: '1234567890123',
      skills: [],
      careerInterests: [],
      experience: [],
      progress: {
        skillsCompleted: [],
        coursesCompleted: [],
        certificationsEarned: [],
        careerPathsExplored: []
      },
      preferences: {
        preferredIndustries: [],
        workType: 'any'
      },
      isVerified: true
    });

    await adminUser.save();

    res.json({
      success: true,
      message: 'Kashish admin account created successfully',
      data: {
        email: 'kashish@gmail.com',
        name: 'Kashish Nankani',
        role: 'admin',
        cnic: '1234567890123'
      }
    });

  } catch (error: any) {
    console.error('Admin conversion error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create admin account'
    });
  }
});

export default router;
