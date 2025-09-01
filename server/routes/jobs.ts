import { Router, Request, Response } from 'express';
import { Job } from '../models/Job';
import { User } from '../models/User';
import { optionalAuthenticate, AuthenticatedRequest } from '../middleware/auth';

const router = Router();

// Get all jobs
router.get('/', async (req: Request, res: Response) => {
  try {
    const {
      title,
      company,
      industry,
      careerLevel,
      workType,
      employmentType,
      country,
      city,
      skills,
      search,
      featured,
      urgentHiring,
      postedWithin,
      page = 1,
      limit = 20
    } = req.query;

    const query: any = { status: 'active' };

    // Search filters
    if (title) {
      query.title = { $regex: title, $options: 'i' };
    }

    if (company) {
      query['company.name'] = { $regex: company, $options: 'i' };
    }

    if (industry) {
      query['company.industry'] = { $regex: industry, $options: 'i' };
    }

    if (careerLevel) {
      query.careerLevel = careerLevel;
    }

    if (workType) {
      query['location.type'] = workType;
    }

    if (employmentType) {
      query['employment.type'] = employmentType;
    }

    if (country) {
      query['location.country'] = { $regex: country, $options: 'i' };
    }

    if (city) {
      query['location.city'] = { $regex: city, $options: 'i' };
    }

    if (skills) {
      const skillsArray = Array.isArray(skills) ? skills : [skills];
      query.$or = [
        { 'requirements.skills.required': { $in: skillsArray } },
        { 'requirements.skills.preferred': { $in: skillsArray } }
      ];
    }

    if (featured === 'true') {
      query.featured = true;
    }

    if (urgentHiring === 'true') {
      query.urgentHiring = true;
    }

    // Posted within filter (in days)
    if (postedWithin) {
      const days = parseInt(postedWithin as string);
      const dateThreshold = new Date();
      dateThreshold.setDate(dateThreshold.getDate() - days);
      query.postedDate = { $gte: dateThreshold };
    }

    // General search
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { 'company.name': { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    // Sort by featured, urgent, then by posted date
    const sortCriteria: any = { 
      featured: -1, 
      urgentHiring: -1, 
      postedDate: -1 
    };

    const [jobs, total] = await Promise.all([
      Job.find(query)
        .sort(sortCriteria)
        .skip(skip)
        .limit(limitNum),
      Job.countDocuments(query)
    ]);

    res.json({
      success: true,
      message: 'Jobs retrieved successfully',
      data: {
        jobs,
        total,
        page: pageNum,
        limit: limitNum
      }
    });
  } catch (error: any) {
    console.error('Get jobs error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get job by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const job = await Job.findById(id);
    if (!job || job.status !== 'active') {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Increment view count
    await Job.findByIdAndUpdate(id, { $inc: { viewCount: 1 } });

    res.json({
      success: true,
      message: 'Job retrieved successfully',
      data: job
    });
  } catch (error: any) {
    console.error('Get job error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get job recommendations for authenticated user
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
    const userPreferences = user.preferences || {};
    const userLocation = user.location || '';
    const userCareerInterests = user.careerInterests || [];

    // Determine user's career level based on experience
    let userCareerLevel = 'entry';
    if (user.experience && user.experience.length > 0) {
      userCareerLevel = user.experience.length >= 5 ? 'senior' : 
                      user.experience.length >= 2 ? 'mid' : 'entry';
    }

    // Get all active jobs
    const allJobs = await Job.find({ status: 'active' });

    // Calculate recommendations
    const recommendations = allJobs.map(job => {
      let matchScore = 0;
      const reasons = [];
      const matchingSkills: string[] = [];
      const missingSkills: string[] = [];

      // Check required skills match
      job.requirements.skills.required.forEach(reqSkill => {
        const hasSkill = userSkills.some(userSkill => 
          userSkill.toLowerCase().includes(reqSkill.toLowerCase()) ||
          reqSkill.toLowerCase().includes(userSkill.toLowerCase())
        );
        
        if (hasSkill) {
          matchingSkills.push(reqSkill);
          matchScore += 15;
        } else {
          missingSkills.push(reqSkill);
        }
      });

      // Check preferred skills match
      job.requirements.skills.preferred.forEach(prefSkill => {
        const hasSkill = userSkills.some(userSkill => 
          userSkill.toLowerCase().includes(prefSkill.toLowerCase()) ||
          prefSkill.toLowerCase().includes(userSkill.toLowerCase())
        );
        
        if (hasSkill) {
          if (!matchingSkills.includes(prefSkill)) {
            matchingSkills.push(prefSkill);
          }
          matchScore += 8;
        }
      });

      if (matchingSkills.length > 0) {
        const percentage = Math.round((matchingSkills.length / 
          (job.requirements.skills.required.length + job.requirements.skills.preferred.length)) * 100);
        reasons.push(`${percentage}% skills match (${matchingSkills.length} skills)`);
      }

      // Career level match
      const careerLevelMatch = job.careerLevel === userCareerLevel ||
        (job.careerLevel === 'entry' && userCareerLevel === 'mid') ||
        (job.careerLevel === 'mid' && ['entry', 'senior'].includes(userCareerLevel));

      if (careerLevelMatch) {
        matchScore += 20;
        reasons.push('Career level match');
      }

      // Location match
      let locationMatch = false;
      if (job.location.type === 'remote' && userPreferences.workType !== 'onsite') {
        matchScore += 15;
        locationMatch = true;
        reasons.push('Remote work available');
      } else if (userLocation && job.location.city && 
                userLocation.toLowerCase().includes(job.location.city.toLowerCase())) {
        matchScore += 10;
        locationMatch = true;
        reasons.push('Location match');
      } else if (userPreferences.workType === job.location.type) {
        matchScore += 10;
        locationMatch = true;
        reasons.push(`${job.location.type} work preference match`);
      }

      // Industry/interest match
      const interestMatch = userCareerInterests.some(interest =>
        job.company.industry.toLowerCase().includes(interest.toLowerCase()) ||
        job.title.toLowerCase().includes(interest.toLowerCase()) ||
        job.tags.some(tag => tag.toLowerCase().includes(interest.toLowerCase()))
      );

      if (interestMatch) {
        matchScore += 15;
        reasons.push('Industry interest match');
      }

      // Salary match
      let salaryMatch = false;
      if (userPreferences.salaryExpectation && job.salary.min) {
        if (job.salary.min >= userPreferences.salaryExpectation.min) {
          matchScore += 10;
          salaryMatch = true;
          reasons.push('Salary meets expectations');
        }
      }

      // Urgency and feature boost
      if (job.urgentHiring) {
        matchScore += 5;
        reasons.push('Urgent hiring');
      }

      if (job.featured) {
        matchScore += 3;
      }

      // Recent posting boost
      const daysSincePosted = Math.floor(
        (new Date().getTime() - job.postedDate.getTime()) / (1000 * 60 * 60 * 24)
      );
      if (daysSincePosted <= 7) {
        matchScore += 5;
        reasons.push('Recently posted');
      }

      return {
        job,
        matchScore: Math.min(matchScore, 100),
        matchingSkills,
        missingSkills: missingSkills.slice(0, 5), // Limit missing skills shown
        reasons: reasons.slice(0, 4), // Limit reasons
        salaryMatch,
        locationMatch
      };
    })
    .filter(rec => rec.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 20);

    res.json({
      success: true,
      message: 'Job recommendations retrieved successfully',
      data: {
        recommendations,
        basedOn: {
          userSkills,
          careerLevel: userCareerLevel,
          preferences: {
            location: userLocation,
            workType: userPreferences.workType || 'any',
            industries: userCareerInterests,
            salaryRange: userPreferences.salaryExpectation
          }
        }
      }
    });
  } catch (error: any) {
    console.error('Get job recommendations error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get job industries
router.get('/meta/industries', async (req: Request, res: Response) => {
  try {
    const industries = await Job.distinct('company.industry', { status: 'active' });
    
    res.json({
      success: true,
      message: 'Job industries retrieved successfully',
      data: industries.sort()
    });
  } catch (error: any) {
    console.error('Get job industries error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get job locations
router.get('/meta/locations', async (req: Request, res: Response) => {
  try {
    const [countries, cities] = await Promise.all([
      Job.distinct('location.country', { status: 'active' }),
      Job.distinct('location.city', { status: 'active' })
    ]);
    
    res.json({
      success: true,
      message: 'Job locations retrieved successfully',
      data: {
        countries: countries.filter(Boolean).sort(),
        cities: cities.filter(Boolean).sort()
      }
    });
  } catch (error: any) {
    console.error('Get job locations error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Apply to job (track application)
router.post('/:id/apply', optionalAuthenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    const { id } = req.params;
    const userId = req.user._id;

    // Verify job exists and is active
    const job = await Job.findById(id);
    if (!job || job.status !== 'active') {
      return res.status(404).json({
        success: false,
        message: 'Job not found or no longer active'
      });
    }

    // Increment applicant count
    await Job.findByIdAndUpdate(id, { $inc: { applicantCount: 1 } });

    // In a real application, you would store the application in a separate collection
    // For now, we'll just return success with application info
    const application = {
      jobId: id,
      userId,
      status: 'pending',
      appliedAt: new Date(),
      jobTitle: job.title,
      companyName: job.company.name
    };

    res.json({
      success: true,
      message: 'Application submitted successfully',
      data: application
    });
  } catch (error: any) {
    console.error('Job application error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get featured jobs
router.get('/meta/featured', async (req: Request, res: Response) => {
  try {
    const featuredJobs = await Job.find({
      status: 'active',
      featured: true
    })
    .sort({ postedDate: -1 })
    .limit(10);

    res.json({
      success: true,
      message: 'Featured jobs retrieved successfully',
      data: featuredJobs
    });
  } catch (error: any) {
    console.error('Get featured jobs error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;
