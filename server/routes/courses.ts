import { Router, Request, Response } from 'express';
import { Course } from '../models/Course';
import { User } from '../models/User';
import { optionalAuthenticate, AuthenticatedRequest } from '../middleware/auth';

const router = Router();

// Get all courses
router.get('/', async (req: Request, res: Response) => {
  try {
    const {
      category,
      difficulty,
      priceType,
      format,
      provider,
      skills,
      search,
      featured,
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

    // Filter by price type
    if (priceType) {
      query['price.type'] = priceType;
    }

    // Filter by format
    if (format) {
      query.format = format;
    }

    // Filter by provider
    if (provider) {
      query.provider = { $regex: provider, $options: 'i' };
    }

    // Filter by skills
    if (skills) {
      const skillsArray = Array.isArray(skills) ? skills : [skills];
      query.skills = { $in: skillsArray };
    }

    // Filter featured courses
    if (featured === 'true') {
      query.isFeatured = true;
    }

    // Search by title or description
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { 'instructor.name': { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    // Sort by featured first, then by rating
    const sortCriteria: any = { isFeatured: -1, 'ratings.overall': -1, createdAt: -1 };

    const [courses, total] = await Promise.all([
      Course.find(query)
        .sort(sortCriteria)
        .skip(skip)
        .limit(limitNum),
      Course.countDocuments(query)
    ]);

    res.json({
      success: true,
      message: 'Courses retrieved successfully',
      data: {
        courses,
        total,
        page: pageNum,
        limit: limitNum
      }
    });
  } catch (error: any) {
    console.error('Get courses error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get course by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const course = await Course.findById(id);
    if (!course || !course.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    res.json({
      success: true,
      message: 'Course retrieved successfully',
      data: course
    });
  } catch (error: any) {
    console.error('Get course error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get course recommendations for authenticated user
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
    const completedCourses = user.progress?.coursesCompleted || [];
    const userPreferences = user.preferences || {};

    // Get all active courses
    const allCourses = await Course.find({ isActive: true });

    // Calculate recommendations
    const recommendations = allCourses
      .filter(course => 
        // Exclude already completed courses
        !completedCourses.includes(course._id.toString())
      )
      .map(course => {
        let relevanceScore = 0;
        const reasons = [];
        const matchingSkills: string[] = [];

        // Check skills match
        course.skills.forEach(courseSkill => {
          if (userSkills.some(userSkill => 
            userSkill.toLowerCase().includes(courseSkill.toLowerCase()) ||
            courseSkill.toLowerCase().includes(userSkill.toLowerCase())
          )) {
            matchingSkills.push(courseSkill);
            relevanceScore += 15;
          }
        });

        if (matchingSkills.length > 0) {
          reasons.push(`Builds on your skills: ${matchingSkills.slice(0, 3).join(', ')}`);
        }

        // Check career interests match
        const interestMatch = userCareerInterests.some(interest =>
          course.category.toLowerCase().includes(interest.toLowerCase()) ||
          course.tags.some(tag => tag.toLowerCase().includes(interest.toLowerCase())) ||
          course.careerPaths.some(path => path.toLowerCase().includes(interest.toLowerCase()))
        );

        if (interestMatch) {
          relevanceScore += 25;
          reasons.push('Matches your career interests');
        }

        // Check if course teaches skills user needs
        const teachesNewSkills = course.skills.some(skill => 
          !userSkills.some(userSkill => 
            userSkill.toLowerCase().includes(skill.toLowerCase())
          )
        );

        if (teachesNewSkills) {
          relevanceScore += 20;
          reasons.push('Teaches new valuable skills');
        }

        // Budget considerations
        if (userPreferences.salaryExpectation) {
          if (course.price.type === 'free') {
            relevanceScore += 10;
            reasons.push('Free course');
          } else if (course.price.amount <= 100) {
            relevanceScore += 5;
            reasons.push('Affordable pricing');
          }
        }

        // High rating boost
        if (course.ratings.overall >= 4.5) {
          relevanceScore += 10;
          reasons.push('Highly rated course');
        } else if (course.ratings.overall >= 4.0) {
          relevanceScore += 5;
          reasons.push('Well-rated course');
        }

        // Certification bonus
        if (course.certification.available) {
          relevanceScore += 8;
          reasons.push('Offers certification');
        }

        // Difficulty match
        let difficultyMatch = false;
        if (userSkills.length <= 2 && course.difficulty === 'beginner') {
          relevanceScore += 10;
          difficultyMatch = true;
          reasons.push('Perfect for beginners');
        } else if (userSkills.length > 2 && userSkills.length <= 5 && course.difficulty === 'intermediate') {
          relevanceScore += 10;
          difficultyMatch = true;
          reasons.push('Intermediate level match');
        } else if (userSkills.length > 5 && course.difficulty === 'advanced') {
          relevanceScore += 10;
          difficultyMatch = true;
          reasons.push('Advanced level content');
        }

        return {
          course,
          relevanceScore,
          matchingSkills,
          reasons: reasons.slice(0, 4), // Limit reasons
          difficultyMatch
        };
      })
      .filter(rec => rec.relevanceScore > 0)
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      .slice(0, 15);

    res.json({
      success: true,
      message: 'Course recommendations retrieved successfully',
      data: {
        recommendations,
        basedOn: {
          userSkills,
          careerGoals: userCareerInterests,
          preferredDifficulty: userSkills.length <= 2 ? 'beginner' : 
                              userSkills.length <= 5 ? 'intermediate' : 'advanced',
          budget: userPreferences.salaryExpectation
        }
      }
    });
  } catch (error: any) {
    console.error('Get course recommendations error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get featured courses
router.get('/meta/featured', async (req: Request, res: Response) => {
  try {
    const featuredCourses = await Course.find({
      isActive: true,
      isFeatured: true
    })
    .sort({ 'ratings.overall': -1, createdAt: -1 })
    .limit(10);

    res.json({
      success: true,
      message: 'Featured courses retrieved successfully',
      data: featuredCourses
    });
  } catch (error: any) {
    console.error('Get featured courses error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get course categories
router.get('/meta/categories', async (req: Request, res: Response) => {
  try {
    const categories = await Course.distinct('category', { isActive: true });
    
    res.json({
      success: true,
      message: 'Course categories retrieved successfully',
      data: categories.sort()
    });
  } catch (error: any) {
    console.error('Get course categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get course providers
router.get('/meta/providers', async (req: Request, res: Response) => {
  try {
    const providers = await Course.distinct('provider', { isActive: true });
    
    res.json({
      success: true,
      message: 'Course providers retrieved successfully',
      data: providers.sort()
    });
  } catch (error: any) {
    console.error('Get course providers error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Enroll in course (mark as in progress)
router.post('/:id/enroll', optionalAuthenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    const { id } = req.params;
    const userId = req.user._id;

    // Verify course exists
    const course = await Course.findById(id);
    if (!course || !course.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    // Check if already completed
    if (req.user.progress?.coursesCompleted?.includes(id)) {
      return res.status(400).json({
        success: false,
        message: 'Course already completed'
      });
    }

    // In a real application, you might want to track enrollment separately
    // For now, we'll just acknowledge the enrollment
    res.json({
      success: true,
      message: 'Successfully enrolled in course',
      data: {
        courseId: id,
        courseTitle: course.title,
        enrolledAt: new Date()
      }
    });
  } catch (error: any) {
    console.error('Course enrollment error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;
