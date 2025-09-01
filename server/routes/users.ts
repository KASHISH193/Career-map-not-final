import { Router, Request, Response } from 'express';
import { User } from '../models/User';
import { authenticate, AuthenticatedRequest } from '../middleware/auth';
import { updateProfileSchema, updateProgressSchema } from '../../shared/user';

const router = Router();

// Get user profile by ID
router.get('/:id', async (req: Request, res: Response) => {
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
      message: 'User retrieved successfully',
      data: user
    });
  } catch (error: any) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Update user profile
router.put('/profile', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const validationResult = updateProfileSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: validationResult.error.errors
      });
    }

    const userId = req.user._id;
    const updateData = validationResult.data;

    // Update user profile
    const updatedUser = await User.findByIdAndUpdate(
      userId,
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
      message: 'Profile updated successfully',
      data: updatedUser
    });
  } catch (error: any) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Update user progress
router.put('/progress', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const validationResult = updateProgressSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: validationResult.error.errors
      });
    }

    const userId = req.user._id;
    const progressData = validationResult.data;

    // Update user progress
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: { progress: progressData } },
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
      message: 'Progress updated successfully',
      data: updatedUser.progress
    });
  } catch (error: any) {
    console.error('Update progress error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Add skill to user profile
router.post('/skills', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { skill } = req.body;

    if (!skill || typeof skill !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Skill name is required'
      });
    }

    const userId = req.user._id;

    // Add skill if not already present
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $addToSet: { skills: skill.trim() } },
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
      message: 'Skill added successfully',
      data: updatedUser.skills
    });
  } catch (error: any) {
    console.error('Add skill error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Remove skill from user profile
router.delete('/skills/:skill', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { skill } = req.params;
    const userId = req.user._id;

    // Remove skill
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $pull: { skills: skill } },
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
      message: 'Skill removed successfully',
      data: updatedUser.skills
    });
  } catch (error: any) {
    console.error('Remove skill error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Mark course as completed
router.post('/courses/:courseId/complete', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { courseId } = req.params;
    const userId = req.user._id;

    // Add course to completed list
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $addToSet: { 'progress.coursesCompleted': courseId } },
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
      message: 'Course marked as completed',
      data: updatedUser.progress.coursesCompleted
    });
  } catch (error: any) {
    console.error('Complete course error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Search users (for networking/mentorship)
router.get('/', async (req: Request, res: Response) => {
  try {
    const {
      search,
      skills,
      location,
      page = 1,
      limit = 20
    } = req.query;

    const query: any = {};

    // Search by name or bio
    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { bio: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by skills
    if (skills) {
      const skillsArray = Array.isArray(skills) ? skills : [skills];
      query.skills = { $in: skillsArray };
    }

    // Filter by location
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    const [users, total] = await Promise.all([
      User.find(query)
        .select('-password')
        .sort({ lastActive: -1 })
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
        limit: limitNum
      }
    });
  } catch (error: any) {
    console.error('Search users error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;
