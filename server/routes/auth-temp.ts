import { Router, Request, Response } from 'express';
import { generateToken } from '../utils/jwt';
import { loginSchema, registerSchema } from '../../shared/auth';
import {
  getAllUsers,
  getUserByEmail,
  addUser,
  updateUser,
  SharedUser
} from '../utils/shared-user-storage';

// We'll get the io instance from the main server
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
    const existingUser = getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }

    // If registering as admin, check specific email and CNIC
    if (role === 'admin') {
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
      const allUsers = getAllUsers();
      const existingAdmin = allUsers.find(u =>
        u.email === allowedAdminEmail &&
        u.role === 'admin' &&
        u.cnic === allowedAdminCNIC
      );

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
    }

    // Create user object
    const user: SharedUser = {
      _id: `user-${Date.now()}`,
      email,
      password, // In real app this would be hashed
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
      },
      isVerified: true,
      lastActive: new Date(),
      createdAt: new Date(),
      updatedAt: new Date()
    };

    addUser(user);

    // Emit real-time event for new user registration
    if (socketIO) {
      socketIO.emit('admin:new-user', {
        type: 'user_registered',
        user: { ...user, password: undefined },
        timestamp: new Date(),
        message: `New ${user.role} registered: ${user.firstName} ${user.lastName}`
      });
    }

    // Generate token
    const token = generateToken(user);

    res.status(201).json({
      success: true,
      message: 'User registered successfully (temporary mode)',
      data: {
        user: { ...user, password: undefined }, // Don't send password back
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

    // Find user
    const user = getUserByEmail(email);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check password (simplified for temp mode)
    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Update user's last active time
    updateUser(user._id, {
      lastActive: new Date()
    });

    // Emit real-time event for user login
    if (socketIO) {
      socketIO.emit('admin:user-activity', {
        type: 'user_login',
        user: { ...user, password: undefined },
        timestamp: new Date(),
        message: `${user.firstName} ${user.lastName} logged in`
      });
    }

    // Generate token
    const token = generateToken(user);

    res.json({
      success: true,
      message: 'Login successful (temporary mode)',
      data: {
        user: { ...user, password: undefined },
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

// Get current user (mock)
router.get('/me', (req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'User retrieved successfully (temporary mode)',
    data: {
      _id: '1',
      email: 'kashish@gmail.com',
      firstName: 'Kashish',
      lastName: 'Nankani',
      role: 'admin'
    }
  });
});

// Clear all users (for reset)
router.post('/clear', (req: Request, res: Response) => {
  tempUsers = [];
  res.json({
    success: true,
    message: 'All temporary users cleared'
  });
});

export default router;
