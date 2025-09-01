import { Router, Request, Response } from 'express';
import { User } from '../models/User';
import { CareerPath } from '../models/CareerPath';
import { Skill } from '../models/Skill';
import { Course } from '../models/Course';
import { Job } from '../models/Job';
import { authenticate, AuthenticatedRequest } from '../middleware/auth';
import { requireAdmin } from '../middleware/admin';

// Socket.IO instance for real-time events
let socketIO: any = null;
export const setAdminSocketIO = (io: any) => {
  socketIO = io;
};

const router = Router();

// Apply authentication and admin requirement to all routes
router.use(authenticate);
router.use(requireAdmin);

// Get all users with detailed information
router.get('/users', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const {
      search,
      role,
      page = 1,
      limit = 20,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const query: any = {};

    // Search by name or email
    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by role
    if (role && ['user', 'admin'].includes(role as string)) {
      query.role = role;
    }

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    const sortCriteria: any = {};
    sortCriteria[sortBy as string] = sortOrder === 'asc' ? 1 : -1;

    const [users, total] = await Promise.all([
      User.find(query)
        .select('-password')
        .sort(sortCriteria)
        .skip(skip)
        .limit(limitNum),
      User.countDocuments(query)
    ]);

    res.json({
      success: true,
      message: 'Users retrieved successfully',
      data: {
        users,
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum)
      }
    });
  } catch (error: any) {
    console.error('Admin get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get specific user details
router.get('/users/:id', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id).select('-password');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      message: 'User details retrieved successfully',
      data: user
    });
  } catch (error: any) {
    console.error('Admin get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Create new user
router.post('/users', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userData = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }

    // If creating admin, enforce restrictions
    if (userData.role === 'admin') {
      const allowedAdminEmail = 'kashish@gmail.com';
      const allowedAdminCNIC = '1234567890123';

      if (userData.email !== allowedAdminEmail) {
        return res.status(400).json({
          success: false,
          message: 'Admin registration is only allowed for authorized email addresses.'
        });
      }

      if (!userData.cnic || userData.cnic.replace(/[-\s]/g, '') !== allowedAdminCNIC) {
        return res.status(400).json({
          success: false,
          message: 'Unauthorized CNIC. Admin access is restricted to authorized personnel only.'
        });
      }

      // Check if admin already exists
      const existingAdmin = await User.findOne({
        email: allowedAdminEmail,
        role: 'admin'
      });

      if (existingAdmin) {
        return res.status(400).json({
          success: false,
          message: 'Admin account already exists.'
        });
      }
    }

    // Create user
    const user = new User({
      email: userData.email,
      password: userData.password || 'DefaultPassword123!',
      firstName: userData.firstName,
      lastName: userData.lastName,
      role: userData.role || 'user',
      cnic: userData.cnic,
      phone: userData.phone,
      dateOfBirth: userData.dateOfBirth,
      city: userData.city,
      country: userData.country,
      education: userData.education,
      skills: userData.skills || [],
      careerInterests: userData.careerInterests || [],
      experience: userData.experience || [],
      progress: {
        skillsCompleted: [],
        coursesCompleted: [],
        certificationsEarned: [],
        careerPathsExplored: []
      },
      preferences: {
        preferredIndustries: userData.preferredIndustries || [],
        workType: userData.workType || 'any'
      }
    });

    await user.save();

    // Emit real-time event for new user creation
    if (socketIO) {
      socketIO.emit('admin:new-user', {
        type: 'user_registered',
        user: user.toJSON(),
        timestamp: new Date(),
        message: `New ${user.role} created by admin: ${user.firstName} ${user.lastName}`
      });
    }

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: user.toJSON()
    });
  } catch (error: any) {
    console.error('Admin create user error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Update user details
router.put('/users/:id', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Remove sensitive fields that admin shouldn't modify directly
    delete updateData.password; // Password changes should be separate

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    ).select('-password');

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      message: 'User updated successfully',
      data: updatedUser
    });
  } catch (error: any) {
    console.error('Admin update user error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Delete user
router.delete('/users/:id', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;

    // Prevent admin from deleting themselves
    if (id === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'Admin cannot delete their own account'
      });
    }

    // Prevent deleting other admins
    const userToDelete = await User.findById(id);
    if (!userToDelete) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (userToDelete.role === 'admin') {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete admin accounts'
      });
    }

    await User.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error: any) {
    console.error('Admin delete user error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get dashboard statistics
router.get('/dashboard/stats', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const [
      totalUsers,
      totalAdmins,
      totalCareerPaths,
      totalSkills,
      totalCourses,
      totalJobs,
      recentUsers,
      activeUsers
    ] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      User.countDocuments({ role: 'admin' }),
      CareerPath.countDocuments({ isActive: true }),
      Skill.countDocuments({ isActive: true }),
      Course.countDocuments({ isActive: true }),
      Job.countDocuments({ status: 'active' }),
      User.countDocuments({
        createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) }
      }),
      User.countDocuments({
        lastActive: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
      })
    ]);

    res.json({
      success: true,
      message: 'Dashboard statistics retrieved successfully',
      data: {
        users: {
          total: totalUsers,
          admins: totalAdmins,
          recentSignups: recentUsers,
          activeLastWeek: activeUsers
        },
        content: {
          careerPaths: totalCareerPaths,
          skills: totalSkills,
          courses: totalCourses,
          jobs: totalJobs
        }
      }
    });
  } catch (error: any) {
    console.error('Admin dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get recent user activities
router.get('/users/recent-activities', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const recentUsers = await User.find({})
      .select('-password')
      .sort({ lastActive: -1 })
      .limit(10);

    const newUsers = await User.find({
      createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
    })
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      success: true,
      message: 'Recent activities retrieved successfully',
      data: {
        recentActive: recentUsers,
        newUsers: newUsers
      }
    });
  } catch (error: any) {
    console.error('Admin recent activities error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Bulk operations
router.post('/users/bulk-action', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { action, userIds } = req.body;

    if (!action || !userIds || !Array.isArray(userIds)) {
      return res.status(400).json({
        success: false,
        message: 'Action and user IDs array are required'
      });
    }

    // Filter out admin IDs to prevent bulk operations on admins
    const usersToUpdate = await User.find({
      _id: { $in: userIds },
      role: 'user'
    });

    const validUserIds = usersToUpdate.map(user => user._id);

    let result;
    switch (action) {
      case 'delete':
        result = await User.deleteMany({ _id: { $in: validUserIds } });
        break;
      default:
        return res.status(400).json({
          success: false,
          message: 'Invalid action'
        });
    }

    res.json({
      success: true,
      message: `Bulk ${action} completed successfully`,
      data: {
        affected: result.deletedCount || 0,
        requested: userIds.length,
        processed: validUserIds.length
      }
    });
  } catch (error: any) {
    console.error('Admin bulk action error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// University Management
router.get('/universities', async (req: AuthenticatedRequest, res: Response) => {
  try {
    // For now, returning mock data - you can replace with actual university model
    const universities = [
      {
        id: 1,
        name: 'University of Karachi',
        location: 'Karachi',
        status: 'verified',
        programs: 45,
        students: 35000,
        submittedAt: new Date(),
        verified: true
      },
      {
        id: 2,
        name: 'LUMS',
        location: 'Lahore',
        status: 'pending',
        programs: 25,
        students: 5000,
        submittedAt: new Date(),
        verified: false
      }
    ];

    res.json({
      success: true,
      message: 'Universities retrieved successfully',
      data: universities
    });
  } catch (error: any) {
    console.error('Get universities error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

router.put('/universities/:id/verify', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { verified, notes } = req.body;

    // Mock verification - replace with actual university model update
    res.json({
      success: true,
      message: `University ${verified ? 'verified' : 'rejected'} successfully`,
      data: { id, verified, notes, verifiedBy: req.user._id, verifiedAt: new Date() }
    });
  } catch (error: any) {
    console.error('Verify university error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Hostel Management
router.get('/hostels', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const hostels = [
      {
        id: 1,
        name: 'Green Valley Hostel',
        location: 'Lahore',
        owner: 'John Doe',
        contact: '03001234567',
        status: 'pending',
        rooms: 50,
        rent: 15000,
        submittedAt: new Date(),
        verified: false
      },
      {
        id: 2,
        name: 'Sunrise Boys Hostel',
        location: 'Karachi',
        owner: 'Ali Ahmad',
        contact: '03009876543',
        status: 'verified',
        rooms: 30,
        rent: 12000,
        submittedAt: new Date(),
        verified: true
      }
    ];

    res.json({
      success: true,
      message: 'Hostels retrieved successfully',
      data: hostels
    });
  } catch (error: any) {
    console.error('Get hostels error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

router.put('/hostels/:id/verify', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { verified, notes } = req.body;

    res.json({
      success: true,
      message: `Hostel ${verified ? 'verified' : 'rejected'} successfully`,
      data: { id, verified, notes, verifiedBy: req.user._id, verifiedAt: new Date() }
    });
  } catch (error: any) {
    console.error('Verify hostel error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Peer Mentors Management
router.get('/mentors', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const mentors = [
      {
        id: 1,
        name: 'Sarah Khan',
        field: 'Computer Science',
        university: 'LUMS',
        experience: '3 years',
        status: 'pending',
        applications: 15,
        rating: 0,
        submittedAt: new Date(),
        verified: false
      },
      {
        id: 2,
        name: 'Ahmed Ali',
        field: 'Engineering',
        university: 'NUST',
        experience: '5 years',
        status: 'verified',
        applications: 25,
        rating: 4.8,
        submittedAt: new Date(),
        verified: true
      }
    ];

    res.json({
      success: true,
      message: 'Mentors retrieved successfully',
      data: mentors
    });
  } catch (error: any) {
    console.error('Get mentors error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

router.put('/mentors/:id/verify', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { verified, notes } = req.body;

    res.json({
      success: true,
      message: `Mentor ${verified ? 'verified' : 'rejected'} successfully`,
      data: { id, verified, notes, verifiedBy: req.user._id, verifiedAt: new Date() }
    });
  } catch (error: any) {
    console.error('Verify mentor error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Marketplace Management
router.get('/marketplace', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const posts = [
      {
        id: 1,
        title: 'Engineering Books for Sale',
        seller: 'Student123',
        category: 'Books',
        price: 2500,
        status: 'pending',
        condition: 'Good',
        images: 3,
        submittedAt: new Date(),
        verified: false
      },
      {
        id: 2,
        title: 'Calculator HP-35s',
        seller: 'MathStudent',
        category: 'Electronics',
        price: 8000,
        status: 'verified',
        condition: 'Excellent',
        images: 2,
        submittedAt: new Date(),
        verified: true
      }
    ];

    res.json({
      success: true,
      message: 'Marketplace posts retrieved successfully',
      data: posts
    });
  } catch (error: any) {
    console.error('Get marketplace posts error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

router.put('/marketplace/:id/verify', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { verified, notes } = req.body;

    res.json({
      success: true,
      message: `Marketplace post ${verified ? 'verified' : 'rejected'} successfully`,
      data: { id, verified, notes, verifiedBy: req.user._id, verifiedAt: new Date() }
    });
  } catch (error: any) {
    console.error('Verify marketplace post error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Reports and Abuse Management
router.get('/reports', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const reports = [
      {
        id: 1,
        type: 'inappropriate_content',
        reportedItem: 'Marketplace Post #123',
        reportedBy: 'user456',
        reason: 'Misleading information',
        status: 'pending',
        priority: 'medium',
        submittedAt: new Date(),
        resolved: false
      },
      {
        id: 2,
        type: 'spam',
        reportedItem: 'User Profile: spammer123',
        reportedBy: 'user789',
        reason: 'Spam messages',
        status: 'resolved',
        priority: 'high',
        submittedAt: new Date(),
        resolved: true
      }
    ];

    res.json({
      success: true,
      message: 'Reports retrieved successfully',
      data: reports
    });
  } catch (error: any) {
    console.error('Get reports error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

router.put('/reports/:id/resolve', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { action, notes } = req.body;

    res.json({
      success: true,
      message: `Report resolved with action: ${action}`,
      data: { id, action, notes, resolvedBy: req.user._id, resolvedAt: new Date() }
    });
  } catch (error: any) {
    console.error('Resolve report error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Currently logged-in users (online now)
router.get('/dashboard/logged-in-users', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const loggedInUsers = await User.find({
      isOnline: true,
      role: 'user' // Exclude admin from the list
    })
    .select('-password')
    .sort({ lastActive: -1 });

    res.json({
      success: true,
      message: 'Currently logged-in users retrieved successfully',
      data: loggedInUsers
    });
  } catch (error: any) {
    console.error('Get logged-in users error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Enhanced dashboard with active users and detailed stats
router.get('/dashboard/active-users', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const activeUsers = await User.find({
      lastActive: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }, // Last 24 hours
      role: 'user'
    })
    .select('-password')
    .sort({ lastActive: -1 })
    .limit(50);

    res.json({
      success: true,
      message: 'Active users retrieved successfully',
      data: activeUsers
    });
  } catch (error: any) {
    console.error('Get active users error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

router.get('/dashboard/detailed-stats', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const [
      totalUsers,
      onlineUsers,
      activeUsers24h,
      activeUsers7d,
      newUsersToday,
      newUsersWeek,
      totalPendingVerifications
    ] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      User.countDocuments({
        isOnline: true,
        role: 'user'
      }),
      User.countDocuments({
        lastActive: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
        role: 'user'
      }),
      User.countDocuments({
        lastActive: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
        role: 'user'
      }),
      User.countDocuments({
        createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
        role: 'user'
      }),
      User.countDocuments({
        createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
        role: 'user'
      }),
      // Mock pending verifications count - replace with actual queries
      4 // Universities(2) + Hostels(1) + Mentors(1) pending
    ]);

    res.json({
      success: true,
      message: 'Detailed statistics retrieved successfully',
      data: {
        users: {
          total: totalUsers,
          online: onlineUsers,
          active24h: activeUsers24h,
          active7d: activeUsers7d,
          newToday: newUsersToday,
          newThisWeek: newUsersWeek
        },
        verification: {
          pendingTotal: totalPendingVerifications,
          universities: 2,
          hostels: 1,
          mentors: 1,
          marketplace: 1
        },
        engagement: {
          dailyActiveRate: totalUsers > 0 ? ((activeUsers24h / totalUsers) * 100).toFixed(1) : 0,
          weeklyActiveRate: totalUsers > 0 ? ((activeUsers7d / totalUsers) * 100).toFixed(1) : 0,
          growthRate: newUsersWeek
        }
      }
    });
  } catch (error: any) {
    console.error('Get detailed stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;
