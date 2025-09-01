import { Router, Request, Response } from 'express';
import { Skill } from '../models/Skill';
import { User } from '../models/User';
import { optionalAuthenticate, AuthenticatedRequest } from '../middleware/auth';

const router = Router();

// Get all skills
router.get('/', async (req: Request, res: Response) => {
  try {
    const {
      category,
      type,
      difficulty,
      demandLevel,
      search,
      page = 1,
      limit = 20
    } = req.query;

    const query: any = { isActive: true };

    // Filter by category
    if (category) {
      query.category = { $regex: category, $options: 'i' };
    }

    // Filter by type
    if (type) {
      query.type = type;
    }

    // Filter by difficulty
    if (difficulty) {
      query.difficulty = difficulty;
    }

    // Filter by demand level
    if (demandLevel) {
      query.demandLevel = demandLevel;
    }

    // Search by name or description
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    const [skills, total] = await Promise.all([
      Skill.find(query)
        .sort({ demandLevel: -1, name: 1 })
        .skip(skip)
        .limit(limitNum),
      Skill.countDocuments(query)
    ]);

    res.json({
      success: true,
      message: 'Skills retrieved successfully',
      data: {
        skills,
        total,
        page: pageNum,
        limit: limitNum
      }
    });
  } catch (error: any) {
    console.error('Get skills error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get skill by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const skill = await Skill.findById(id);
    if (!skill || !skill.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found'
      });
    }

    res.json({
      success: true,
      message: 'Skill retrieved successfully',
      data: skill
    });
  } catch (error: any) {
    console.error('Get skill error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get skill recommendations for authenticated user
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
    const userCareerInterests = user.careerInterests || [];
    const userCareerPaths = user.progress?.careerPathsExplored || [];

    // Get all active skills
    const allSkills = await Skill.find({ isActive: true });

    // Calculate recommendations
    const recommendations = allSkills
      .filter(skill => 
        // Exclude skills user already has
        !userSkills.some(userSkill => 
          userSkill.toLowerCase() === skill.name.toLowerCase()
        )
      )
      .map(skill => {
        let relevanceScore = 0;
        const reasons = [];

        // Check if skill is related to user's current skills
        const relatedToUserSkills = skill.relatedSkills.some(relatedSkill =>
          userSkills.some(userSkill =>
            userSkill.toLowerCase().includes(relatedSkill.toLowerCase()) ||
            relatedSkill.toLowerCase().includes(userSkill.toLowerCase())
          )
        );

        if (relatedToUserSkills) {
          relevanceScore += 30;
          reasons.push('Related to your current skills');
        }

        // Check if skill matches career interests
        const matchesInterests = userCareerInterests.some(interest =>
          skill.category.toLowerCase().includes(interest.toLowerCase()) ||
          skill.careerPaths.some(path => path.toLowerCase().includes(interest.toLowerCase())) ||
          skill.tags.some(tag => tag.toLowerCase().includes(interest.toLowerCase()))
        );

        if (matchesInterests) {
          relevanceScore += 25;
          reasons.push('Matches your career interests');
        }

        // Check if skill is in user's explored career paths
        const inCareerPaths = skill.careerPaths.some(path =>
          userCareerPaths.includes(path)
        );

        if (inCareerPaths) {
          relevanceScore += 20;
          reasons.push('Required for your career path');
        }

        // Boost score for high-demand skills
        if (skill.demandLevel === 'very-high') {
          relevanceScore += 15;
          reasons.push('Very high market demand');
        } else if (skill.demandLevel === 'high') {
          relevanceScore += 10;
          reasons.push('High market demand');
        }

        // Boost score for trending skills
        if (skill.marketValue.trendDirection === 'rapidly-growing') {
          relevanceScore += 10;
          reasons.push('Rapidly growing field');
        } else if (skill.marketValue.trendDirection === 'growing') {
          relevanceScore += 5;
          reasons.push('Growing field');
        }

        // Determine learning priority
        let learningPriority: 'high' | 'medium' | 'low' = 'low';
        if (relevanceScore >= 50) learningPriority = 'high';
        else if (relevanceScore >= 25) learningPriority = 'medium';

        return {
          skill,
          relevanceScore,
          reasons,
          learningPriority
        };
      })
      .filter(rec => rec.relevanceScore > 0)
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      .slice(0, 15);

    res.json({
      success: true,
      message: 'Skill recommendations retrieved successfully',
      data: {
        recommendations,
        basedOn: {
          currentSkills: userSkills,
          careerInterests: userCareerInterests,
          targetCareerPaths: userCareerPaths
        }
      }
    });
  } catch (error: any) {
    console.error('Get skill recommendations error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get skill categories
router.get('/meta/categories', async (req: Request, res: Response) => {
  try {
    const [technical, soft, business, creative] = await Promise.all([
      Skill.distinct('category', { type: 'technical', isActive: true }),
      Skill.distinct('category', { type: 'soft', isActive: true }),
      Skill.distinct('category', { type: 'business', isActive: true }),
      Skill.distinct('category', { type: 'creative', isActive: true })
    ]);

    res.json({
      success: true,
      message: 'Skill categories retrieved successfully',
      data: {
        technical: technical.sort(),
        soft: soft.sort(),
        business: business.sort(),
        creative: creative.sort()
      }
    });
  } catch (error: any) {
    console.error('Get skill categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get trending skills
router.get('/meta/trending', async (req: Request, res: Response) => {
  try {
    const trendingSkills = await Skill.find({
      isActive: true,
      'marketValue.trendDirection': { $in: ['growing', 'rapidly-growing'] }
    })
    .sort({ 
      'marketValue.trendDirection': -1, 
      demandLevel: -1,
      'marketValue.salaryImpact': -1 
    })
    .limit(20);

    res.json({
      success: true,
      message: 'Trending skills retrieved successfully',
      data: trendingSkills
    });
  } catch (error: any) {
    console.error('Get trending skills error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get skills by demand level
router.get('/meta/by-demand', async (req: Request, res: Response) => {
  try {
    const { level } = req.query;
    
    if (!level || !['low', 'medium', 'high', 'very-high'].includes(level as string)) {
      return res.status(400).json({
        success: false,
        message: 'Valid demand level is required (low, medium, high, very-high)'
      });
    }

    const skills = await Skill.find({
      isActive: true,
      demandLevel: level
    }).sort({ name: 1 });

    res.json({
      success: true,
      message: `Skills with ${level} demand retrieved successfully`,
      data: skills
    });
  } catch (error: any) {
    console.error('Get skills by demand error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;
