import { Router, Response } from 'express';
import { authenticate, AuthenticatedRequest } from '../middleware/auth-temp';
import { requireAdmin } from '../middleware/admin';
import {
  getAllUsers,
  getUserById,
  addUser,
  updateUser,
  deleteUser,
  searchUsers,
  SharedUser
} from '../utils/shared-user-storage';

// Socket.IO instance for real-time events
let socketIO: any = null;
export const setAdminSocketIO = (io: any) => {
  socketIO = io;
};

const router = Router();

// Apply authentication and admin requirement to all routes
router.use(authenticate);
router.use(requireAdmin);

// Mock data for development
// Mock data for verification systems (keeping these separate as they're not user data)

const mockUniversities = [
  {
    _id: 'uni-1',
    name: 'University of Technology',
    location: 'Karachi, Pakistan',
    status: 'pending',
    submittedBy: 'user-1',
    submittedAt: new Date('2024-01-10'),
    description: 'Leading technology university in Pakistan'
  },
  {
    _id: 'uni-2',
    name: 'National University of Sciences',
    location: 'Islamabad, Pakistan',
    status: 'verified',
    submittedBy: 'user-2',
    submittedAt: new Date('2024-01-08'),
    description: 'Top research university'
  }
];

const mockHostels = [
  {
    _id: 'hostel-1',
    name: 'Student Plaza',
    location: 'Near University of Technology',
    rent: 15000,
    status: 'pending',
    submittedBy: 'user-1',
    submittedAt: new Date('2024-01-12'),
    amenities: ['WiFi', 'AC', 'Mess']
  },
  {
    _id: 'hostel-2',
    name: 'Scholar Heights',
    location: 'University Town',
    rent: 18000,
    status: 'verified',
    submittedBy: 'user-2',
    submittedAt: new Date('2024-01-09'),
    amenities: ['WiFi', 'AC', 'Gym', 'Library']
  }
];

const mockMentors = [
  {
    _id: 'mentor-1',
    name: 'Ali Hassan',
    expertise: 'Software Engineering',
    experience: '5 years',
    status: 'pending',
    submittedBy: 'user-1',
    submittedAt: new Date('2024-01-11')
  },
  {
    _id: 'mentor-2',
    name: 'Sara Ahmed',
    expertise: 'Data Science',
    experience: '7 years',
    status: 'verified',
    submittedBy: 'user-2',
    submittedAt: new Date('2024-01-07')
  }
];

const mockMarketplace = [
  {
    _id: 'item-1',
    title: 'Programming Books Bundle',
    price: 2000,
    seller: 'John Doe',
    status: 'pending',
    submittedBy: 'user-1',
    submittedAt: new Date('2024-01-13'),
    category: 'Books'
  },
  {
    _id: 'item-2',
    title: 'Laptop - MacBook Pro',
    price: 150000,
    seller: 'Jane Smith',
    status: 'verified',
    submittedBy: 'user-2',
    submittedAt: new Date('2024-01-06'),
    category: 'Electronics'
  }
];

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

    // Get filtered users using shared storage
    let filteredUsers = searchUsers(search as string, role as string);

    // Sort
    filteredUsers.sort((a, b) => {
      const aValue = a[sortBy as keyof typeof a];
      const bValue = b[sortBy as keyof typeof b];

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    // Pagination
    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;

    const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

    // Remove passwords from response
    const safeUsers = paginatedUsers.map(user => {
      const { password, ...safeUser } = user;
      return safeUser;
    });

    res.json({
      success: true,
      message: 'Users retrieved successfully (temporary mode)',
      data: {
        users: safeUsers,
        pagination: {
          currentPage: pageNum,
          totalPages: Math.ceil(filteredUsers.length / limitNum),
          totalUsers: filteredUsers.length,
          hasNextPage: endIndex < filteredUsers.length,
          hasPrevPage: pageNum > 1
        }
      }
    });
  } catch (error: any) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get user by ID
router.get('/users/:id', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const user = getUserById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Remove password from response
    const { password, ...safeUser } = user;

    res.json({
      success: true,
      message: 'User retrieved successfully (temporary mode)',
      data: safeUser
    });
  } catch (error: any) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Create user
router.post('/users', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userData = req.body;

    // Check if user already exists
    const existingUser = getAllUsers().find(u => u.email === userData.email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }

    // Create new user
    const newUser: SharedUser = {
      _id: `user-${Date.now()}`,
      email: userData.email,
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
      experience: [],
      progress: {
        skillsCompleted: [],
        coursesCompleted: [],
        certificationsEarned: [],
        careerPathsExplored: []
      },
      preferences: {
        preferredIndustries: userData.preferredIndustries || [],
        workType: userData.workType || 'any'
      },
      isVerified: true,
      lastActive: new Date(),
      createdAt: new Date(),
      updatedAt: new Date()
    };

    addUser(newUser);

    // Emit real-time event for new user creation
    if (socketIO) {
      socketIO.emit('admin:new-user', {
        type: 'user_registered',
        user: { ...newUser, password: undefined },
        timestamp: new Date(),
        message: `New ${newUser.role} created by admin: ${newUser.firstName} ${newUser.lastName}`
      });
    }

    res.status(201).json({
      success: true,
      message: 'User created successfully (temporary mode)',
      data: { ...newUser, password: undefined }
    });
  } catch (error: any) {
    console.error('Create user error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Update user
router.put('/users/:id', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userData = req.body;

    const updatedUser = updateUser(id, {
      email: userData.email,
      firstName: userData.firstName,
      lastName: userData.lastName,
      role: userData.role,
      cnic: userData.cnic,
      phone: userData.phone,
      dateOfBirth: userData.dateOfBirth,
      city: userData.city,
      country: userData.country,
      education: userData.education,
      skills: userData.skills || [],
      careerInterests: userData.careerInterests || [],
      preferences: {
        preferredIndustries: userData.preferredIndustries || [],
        workType: userData.workType || 'any'
      }
    });

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      message: 'User updated successfully (temporary mode)',
      data: { ...updatedUser, password: undefined }
    });
  } catch (error: any) {
    console.error('Update user error:', error);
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
    const user = getUserById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Prevent admin from deleting themselves or other admins
    if (user.role === 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Cannot delete admin accounts'
      });
    }

    // Delete user from shared storage
    const deleted = deleteUser(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      message: 'User deleted successfully (temporary mode)'
    });
  } catch (error: any) {
    console.error('Delete user error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Dashboard statistics
router.get('/dashboard/stats', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const allUsers = getAllUsers();
    const totalUsers = allUsers.length;
    const totalAdmins = allUsers.filter(u => u.role === 'admin').length;
    const activeUsers = allUsers.filter(u => {
      const lastActiveDate = new Date(u.lastActive);
      const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      return lastActiveDate > sevenDaysAgo;
    }).length;

    const newSignups = allUsers.filter(u => {
      const createdDate = new Date(u.createdAt);
      const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      return createdDate > thirtyDaysAgo;
    }).length;

    const pendingVerifications = {
      universities: mockUniversities.filter(u => u.status === 'pending').length,
      hostels: mockHostels.filter(h => h.status === 'pending').length,
      mentors: mockMentors.filter(m => m.status === 'pending').length,
      marketplace: mockMarketplace.filter(m => m.status === 'pending').length
    };

    res.json({
      success: true,
      message: 'Dashboard statistics retrieved successfully (temporary mode)',
      data: {
        users: {
          total: totalUsers,
          admins: totalAdmins,
          active: activeUsers,
          newSignups: newSignups
        },
        pendingVerifications,
        content: {
          careerPaths: 2,
          skills: 3,
          courses: 2,
          jobs: 2
        }
      }
    });
  } catch (error: any) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get universities for verification
router.get('/verification/universities', async (req: AuthenticatedRequest, res: Response) => {
  try {
    res.json({
      success: true,
      message: 'Universities retrieved successfully (temporary mode)',
      data: mockUniversities
    });
  } catch (error: any) {
    console.error('Get universities error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get hostels for verification
router.get('/verification/hostels', async (req: AuthenticatedRequest, res: Response) => {
  try {
    res.json({
      success: true,
      message: 'Hostels retrieved successfully (temporary mode)',
      data: mockHostels
    });
  } catch (error: any) {
    console.error('Get hostels error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get mentors for verification
router.get('/verification/mentors', async (req: AuthenticatedRequest, res: Response) => {
  try {
    res.json({
      success: true,
      message: 'Mentors retrieved successfully (temporary mode)',
      data: mockMentors
    });
  } catch (error: any) {
    console.error('Get mentors error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get marketplace items for verification
router.get('/verification/marketplace', async (req: AuthenticatedRequest, res: Response) => {
  try {
    res.json({
      success: true,
      message: 'Marketplace items retrieved successfully (temporary mode)',
      data: mockMarketplace
    });
  } catch (error: any) {
    console.error('Get marketplace error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Verify/reject university
router.patch('/verification/universities/:id', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status, rejectionReason } = req.body;

    const university = mockUniversities.find(u => u._id === id);
    if (!university) {
      return res.status(404).json({
        success: false,
        message: 'University not found'
      });
    }

    university.status = status;
    if (rejectionReason) {
      (university as any).rejectionReason = rejectionReason;
    }

    res.json({
      success: true,
      message: `University ${status} successfully (temporary mode)`,
      data: university
    });
  } catch (error: any) {
    console.error('Verify university error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Verify/reject hostel
router.patch('/verification/hostels/:id', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status, rejectionReason } = req.body;

    const hostel = mockHostels.find(h => h._id === id);
    if (!hostel) {
      return res.status(404).json({
        success: false,
        message: 'Hostel not found'
      });
    }

    hostel.status = status;
    if (rejectionReason) {
      (hostel as any).rejectionReason = rejectionReason;
    }

    res.json({
      success: true,
      message: `Hostel ${status} successfully (temporary mode)`,
      data: hostel
    });
  } catch (error: any) {
    console.error('Verify hostel error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Verify/reject mentor
router.patch('/verification/mentors/:id', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status, rejectionReason } = req.body;

    const mentor = mockMentors.find(m => m._id === id);
    if (!mentor) {
      return res.status(404).json({
        success: false,
        message: 'Mentor not found'
      });
    }

    mentor.status = status;
    if (rejectionReason) {
      (mentor as any).rejectionReason = rejectionReason;
    }

    res.json({
      success: true,
      message: `Mentor ${status} successfully (temporary mode)`,
      data: mentor
    });
  } catch (error: any) {
    console.error('Verify mentor error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Verify/reject marketplace item
router.patch('/verification/marketplace/:id', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status, rejectionReason } = req.body;

    const item = mockMarketplace.find(m => m._id === id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Marketplace item not found'
      });
    }

    item.status = status;
    if (rejectionReason) {
      (item as any).rejectionReason = rejectionReason;
    }

    res.json({
      success: true,
      message: `Marketplace item ${status} successfully (temporary mode)`,
      data: item
    });
  } catch (error: any) {
    console.error('Verify marketplace item error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;
