import { Router, Request, Response } from 'express';
import { User } from '../models/User';
import { generateToken } from '../utils/jwt';
import { authenticate, AuthenticatedRequest } from '../middleware/auth';
import { loginSchema, registerSchema, changePasswordSchema } from '../../shared/auth';

// Socket.IO instance for real-time events
let socketIO: any = null;
export const setSocketIO = (io: any) => {
  socketIO = io;
};

const router = Router();

// Register
router.post('/register', async (req: Request, res: Response) => {
  try {
    const validationResult = registerSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: validationResult.error.errors
      });
    }

    const { email, password, firstName, lastName, role, cnic } = validationResult.data;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }

    // If registering as admin, check specific email and CNIC
    if (role === 'admin') {
      // Only allow admin registration for specific email and CNIC
      const allowedAdminEmail = 'kashish@gmail.com';
      const allowedAdminCNIC = '1234567890123';

      if (email !== allowedAdminEmail) {
        return res.status(400).json({
          success: false,
          message: 'Admin registration is only allowed for authorized email addresses.'
        });
      }

      if (!cnic || cnic.replace(/[-\s]/g, '') !== allowedAdminCNIC) {
        return res.status(400).json({
          success: false,
          message: 'Unauthorized CNIC. Admin access is restricted to authorized personnel only.'
        });
      }

      // Check if admin account already exists
      const existingAdmin = await User.findOne({
        email: allowedAdminEmail,
        role: 'admin',
        cnic: allowedAdminCNIC
      });

      if (existingAdmin) {
        return res.status(400).json({
          success: false,
          message: 'Admin account already exists. Please use login instead of registration.',
          data: {
            suggestion: 'Use the login form with your existing credentials',
            email: allowedAdminEmail
          }
        });
      }

      // For kashish@gmail.com, remove any existing regular user first
      await User.deleteOne({
        email: allowedAdminEmail,
        role: { $ne: 'admin' }
      });
    }

    // Create user
    const user = new User({
      email,
      password,
      firstName,
      lastName,
      role: role || 'user',
      cnic: role === 'admin' ? cnic : undefined,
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
      }
    });

    await user.save();

    // Emit real-time event for new user registration
    if (socketIO) {
      socketIO.emit('admin:new-user', {
        type: 'user_registered',
        user: user.toJSON(),
        timestamp: new Date(),
        message: `New ${user.role} registered: ${user.firstName} ${user.lastName}`
      });
    }

    // Generate token
    const token = generateToken(user);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: user.toJSON(),
        token
      }
    });
  } catch (error: any) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const validationResult = loginSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: validationResult.error.errors
      });
    }

    const { email, password } = validationResult.data;

    // Find user and include password for comparison
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // If admin login, verify this is Kashish's account
    if (user.role === 'admin') {
      const allowedAdminEmail = 'kashish@gmail.com';
      const allowedAdminCNIC = '1234567890123';

      // Verify this is the authorized admin (Kashish)
      if (user.email !== allowedAdminEmail || user.cnic !== allowedAdminCNIC) {
        return res.status(403).json({
          success: false,
          message: 'Unauthorized admin access. Only Kashish Nankani can access admin functions.'
        });
      }

      // For Kashish's account, allow login and clear any other admin sessions
      await User.updateMany(
        {
          role: 'admin',
          _id: { $ne: user._id }
        },
        {
          lastActive: new Date(Date.now() - 25 * 60 * 60 * 1000) // Set to 25 hours ago to clear session
        }
      );
    }

    // Generate token
    const token = generateToken(user);

    // Update last active and mark as online
    await User.findByIdAndUpdate(user._id, {
      lastActive: new Date(),
      isOnline: true
    });

    // Emit real-time event for user login
    if (socketIO) {
      socketIO.emit('admin:user-activity', {
        type: 'user_login',
        user: user.toJSON(),
        timestamp: new Date(),
        message: `${user.firstName} ${user.lastName} logged in`
      });
    }

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: user.toJSON(),
        token
      }
    });
  } catch (error: any) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get current user
router.get('/me', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    res.json({
      success: true,
      message: 'User retrieved successfully',
      data: req.user
    });
  } catch (error: any) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Change password
router.put('/change-password', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const validationResult = changePasswordSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: validationResult.error.errors
      });
    }

    const { currentPassword, newPassword } = validationResult.data;
    const userId = req.user._id;

    // Get user with password
    const user = await User.findById(userId).select('+password');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Verify current password
    const isCurrentPasswordValid = await user.comparePassword(currentPassword);
    if (!isCurrentPasswordValid) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect'
      });
    }

    // Update password
    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error: any) {
    console.error('Change password error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Logout (client-side token removal)
router.post('/logout', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    // Mark user as offline
    await User.findByIdAndUpdate(req.user._id, {
      isOnline: false,
      lastActive: new Date()
    });

    res.json({
      success: true,
      message: 'Logged out successfully'
    });
  } catch (error: any) {
    console.error('Logout error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;
