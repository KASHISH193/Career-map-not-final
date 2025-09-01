import { Router, Request, Response } from 'express';
import { CareerPath } from '../models/CareerPath';
import { User } from '../models/User';
import { optionalAuthenticate, AuthenticatedRequest } from '../middleware/auth';

const router = Router();

// Get all career paths
router.get('/', optionalAuthenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const {
      category,
      difficulty,
      search,
      skills,
      page = 1,
      limit = 20
    } = req.query;

    const query: any = { isActive: true };

    // Filter by category
    if (category) {
      query.category = { $regex: category, $options: 'i' };
    }

    // Filter by difficulty
    if (difficulty) {
      query.difficulty = difficulty;
    }

    // Search by title or description
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by required skills
    if (skills) {
      const skillsArray = Array.isArray(skills) ? skills : [skills];
      query['requiredSkills.skillName'] = { $in: skillsArray };
    }

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    const [careerPaths, total] = await Promise.all([
      CareerPath.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum),
      CareerPath.countDocuments(query)
    ]);

    res.json({
      success: true,
      message: 'Career paths retrieved successfully',
      data: {
        careerPaths,
        total,
        page: pageNum,
        limit: limitNum
      }
    });
  } catch (error: any) {
    console.error('Get career paths error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get career path by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const careerPath = await CareerPath.findById(id);
    if (!careerPath || !careerPath.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Career path not found'
      });
    }

    res.json({
      success: true,
      message: 'Career path retrieved successfully',
      data: careerPath
    });
  } catch (error: any) {
    console.error('Get career path error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get career path recommendations for authenticated user
router.get('/recommendations/for-me', optionalAuthenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required for personalized recommendations'
      });
    }

    const user = req.user;
    const userSkills = user.skills || [];
    const userInterests = user.careerInterests || [];

    // Get all active career paths
    const allCareerPaths = await CareerPath.find({ isActive: true });

    // Calculate match scores for each career path
    const recommendations = allCareerPaths.map(careerPath => {
      const requiredSkills = careerPath.requiredSkills.map(skill => skill.skillName);
      const pathTags = careerPath.tags || [];

      // Calculate skill match
      const matchingSkills = userSkills.filter(skill => 
        requiredSkills.some(reqSkill => 
          reqSkill.toLowerCase().includes(skill.toLowerCase()) ||
          skill.toLowerCase().includes(reqSkill.toLowerCase())
        )
      );

      // Calculate interest match
      const interestMatch = userInterests.filter(interest => 
        pathTags.some(tag => 
          tag.toLowerCase().includes(interest.toLowerCase()) ||
          interest.toLowerCase().includes(tag.toLowerCase())
        ) ||
        careerPath.category.toLowerCase().includes(interest.toLowerCase()) ||
        careerPath.title.toLowerCase().includes(interest.toLowerCase())
      );

      // Calculate missing skills
      const missingSkills = requiredSkills.filter(reqSkill => 
        !userSkills.some(skill => 
          skill.toLowerCase().includes(reqSkill.toLowerCase()) ||
          reqSkill.toLowerCase().includes(skill.toLowerCase())
        )
      );

      // Calculate match score (0-100)
      const skillScore = (matchingSkills.length / Math.max(requiredSkills.length, 1)) * 60;
      const interestScore = (interestMatch.length / Math.max(userInterests.length, 1)) * 40;
      const matchScore = Math.min(skillScore + interestScore, 100);

      // Generate reasons
      const reasons = [];
      if (matchingSkills.length > 0) {
        reasons.push(`You have ${matchingSkills.length} of the required skills`);
      }
      if (interestMatch.length > 0) {
        reasons.push(`Matches your career interests in ${interestMatch.join(', ')}`);
      }
      if (careerPath.difficulty === 'beginner' && userSkills.length < 3) {
        reasons.push('Good for beginners');
      }
      if (careerPath.industryDemand.level === 'high' || careerPath.industryDemand.level === 'very-high') {
        reasons.push('High industry demand');
      }

      return {
        careerPath,
        matchScore: Math.round(matchScore),
        matchingSkills,
        missingSkills,
        reasons
      };
    });

    // Sort by match score and take top recommendations
    const sortedRecommendations = recommendations
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 10);

    res.json({
      success: true,
      message: 'Career path recommendations retrieved successfully',
      data: {
        recommendations: sortedRecommendations,
        userSkills,
        userInterests
      }
    });
  } catch (error: any) {
    console.error('Get recommendations error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get career path categories
router.get('/meta/categories', async (req: Request, res: Response) => {
  try {
    const categories = await CareerPath.distinct('category', { isActive: true });
    
    res.json({
      success: true,
      message: 'Career path categories retrieved successfully',
      data: categories.sort()
    });
  } catch (error: any) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Mark career path as explored
router.post('/:id/explore', optionalAuthenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    const { id } = req.params;
    const userId = req.user._id;

    // Verify career path exists
    const careerPath = await CareerPath.findById(id);
    if (!careerPath || !careerPath.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Career path not found'
      });
    }

    // Add to user's explored career paths
    await User.findByIdAndUpdate(
      userId,
      { $addToSet: { 'progress.careerPathsExplored': id } },
      { new: true }
    );

    res.json({
      success: true,
      message: 'Career path marked as explored'
    });
  } catch (error: any) {
    console.error('Mark explored error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;
