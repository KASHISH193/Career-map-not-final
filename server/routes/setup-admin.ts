import { Router, Request, Response } from 'express';
import { User } from '../models/User';

const router = Router();

// Quick setup for Kashish admin account
router.post('/create-admin', async (req: Request, res: Response) => {
  try {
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
      isVerified: true,
      isOnline: false
    });

    await adminUser.save();

    res.json({
      success: true,
      message: 'Admin account created successfully',
      data: {
        email: 'kashish@gmail.com',
        password: 'admin123',
        name: 'Kashish Nankani',
        role: 'admin'
      }
    });

  } catch (error: any) {
    console.error('Admin creation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create admin account',
      error: error.message
    });
  }
});

// Check current admin accounts in database
router.get('/check-admin', async (req: Request, res: Response) => {
  try {
    // Find all admin accounts
    const adminAccounts = await User.find({ role: 'admin' }).select('-password');

    // Also check for kashish@gmail.com regardless of role
    const kashishAccount = await User.findOne({ email: 'kashish@gmail.com' }).select('-password');

    res.json({
      success: true,
      message: 'Admin accounts retrieved successfully',
      data: {
        adminAccounts: adminAccounts,
        kashishAccount: kashishAccount,
        adminCount: adminAccounts.length,
        hasKashishAccount: !!kashishAccount
      }
    });

  } catch (error: any) {
    console.error('Check admin error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to check admin accounts',
      error: error.message
    });
  }
});

// Delete admin account
router.delete('/delete-admin', async (req: Request, res: Response) => {
  try {
    // Delete all admin accounts
    const result = await User.deleteMany({ role: 'admin' });

    // Also delete the specific email if it exists
    await User.deleteOne({ email: 'kashish@gmail.com' });

    res.json({
      success: true,
      message: 'Admin accounts deleted successfully',
      data: {
        deletedCount: result.deletedCount,
        email: 'kashish@gmail.com cleared'
      }
    });

  } catch (error: any) {
    console.error('Admin deletion error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete admin accounts',
      error: error.message
    });
  }
});

export default router;
