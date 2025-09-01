import "dotenv/config";
import { connectDatabase, disconnectDatabase } from '../config/database';
import { User } from '../models/User';
import { CareerPath } from '../models/CareerPath';
import { Skill } from '../models/Skill';
import { Course } from '../models/Course';
import { Job } from '../models/Job';

async function seedDatabase() {
  try {
    await connectDatabase();
    console.log('Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      CareerPath.deleteMany({}),
      Skill.deleteMany({}),
      Course.deleteMany({}),
      Job.deleteMany({})
    ]);
    console.log('Cleared existing data');

    // Create the specific admin account for Kashish
    const adminUser = new User({
      email: 'kashish@gmail.com',
      password: 'admin123', // This will be hashed automatically
      firstName: 'Kashish',
      lastName: 'Nankani',
      role: 'admin',
      cnic: '1234567890123', // CNIC without dashes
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
      isVerified: true
    });

    await adminUser.save();
    console.log('Created admin account for kashish@gmail.com');

    // Seed Skills
    const skills = await Skill.insertMany([
      {
        name: 'JavaScript',
        description: 'A versatile programming language for web development',
        category: 'Frontend Development',
        type: 'technical',
        difficulty: 'beginner',
        prerequisites: ['HTML', 'CSS'],
        learningResources: [
          {
            type: 'course',
            title: 'JavaScript Fundamentals',
            provider: 'FreeCodeCamp',
            url: 'https://freecodecamp.org',
            price: 0,
            currency: 'USD',
            duration: 40,
            rating: 4.8
          }
        ],
        relatedSkills: ['React', 'Node.js', 'TypeScript'],
        careerPaths: ['Frontend Developer', 'Full Stack Developer'],
        demandLevel: 'very-high',
        marketValue: {
          salaryImpact: 25,
          jobOpenings: 15000,
          trendDirection: 'rapidly-growing'
        },
        assessmentCriteria: {
          knowledgeAreas: ['ES6+', 'DOM Manipulation', 'Async Programming'],
          practicalSkills: ['Building interactive web pages', 'API integration'],
          certifications: ['JavaScript Certification']
        },
        tags: ['programming', 'web', 'frontend']
      },
      {
        name: 'React',
        description: 'A popular JavaScript library for building user interfaces',
        category: 'Frontend Development',
        type: 'technical',
        difficulty: 'intermediate',
        prerequisites: ['JavaScript', 'HTML', 'CSS'],
        learningResources: [
          {
            type: 'course',
            title: 'React Complete Guide',
            provider: 'Udemy',
            url: 'https://udemy.com',
            price: 89.99,
            currency: 'USD',
            duration: 60,
            rating: 4.7
          }
        ],
        relatedSkills: ['JavaScript', 'Redux', 'Next.js'],
        careerPaths: ['Frontend Developer', 'React Developer'],
        demandLevel: 'very-high',
        marketValue: {
          salaryImpact: 35,
          jobOpenings: 8000,
          trendDirection: 'rapidly-growing'
        },
        assessmentCriteria: {
          knowledgeAreas: ['Components', 'Hooks', 'State Management'],
          practicalSkills: ['Building SPAs', 'Component composition'],
          certifications: ['React Developer Certification']
        },
        tags: ['library', 'frontend', 'ui']
      },
      {
        name: 'Python',
        description: 'A powerful, easy-to-learn programming language',
        category: 'Programming',
        type: 'technical',
        difficulty: 'beginner',
        prerequisites: [],
        learningResources: [
          {
            type: 'course',
            title: 'Python for Everybody',
            provider: 'Coursera',
            url: 'https://coursera.org',
            price: 49,
            currency: 'USD',
            duration: 50,
            rating: 4.9
          }
        ],
        relatedSkills: ['Django', 'Flask', 'Data Science'],
        careerPaths: ['Backend Developer', 'Data Scientist', 'Machine Learning Engineer'],
        demandLevel: 'very-high',
        marketValue: {
          salaryImpact: 30,
          jobOpenings: 12000,
          trendDirection: 'rapidly-growing'
        },
        assessmentCriteria: {
          knowledgeAreas: ['Syntax', 'OOP', 'Libraries'],
          practicalSkills: ['Scripting', 'Web development', 'Data analysis'],
          certifications: ['Python Institute Certification']
        },
        tags: ['programming', 'versatile', 'backend']
      }
    ]);
    console.log(`Seeded ${skills.length} skills`);

    // Seed Career Paths
    const careerPaths = await CareerPath.insertMany([
      {
        title: 'Frontend Developer',
        description: 'Build user interfaces and experiences for web applications',
        category: 'Software Development',
        difficulty: 'beginner',
        duration: { estimated: 6, unit: 'months' },
        requiredSkills: [
          { skillId: skills[0]._id.toString(), skillName: 'JavaScript', level: 'intermediate', isRequired: true },
          { skillId: skills[1]._id.toString(), skillName: 'React', level: 'intermediate', isRequired: true }
        ],
        learningPath: [
          {
            phase: 1,
            title: 'Web Fundamentals',
            description: 'Learn HTML, CSS, and JavaScript basics',
            estimatedDuration: 8,
            skills: ['HTML', 'CSS', 'JavaScript'],
            resources: ['Frontend Bootcamp', 'MDN Documentation']
          },
          {
            phase: 2,
            title: 'React Development',
            description: 'Master React and modern frontend tools',
            estimatedDuration: 12,
            skills: ['React', 'Redux', 'Webpack'],
            resources: ['React Official Tutorial', 'Redux Documentation']
          }
        ],
        careerRoles: [
          {
            title: 'Junior Frontend Developer',
            level: 'entry',
            averageSalary: { min: 50000, max: 70000, currency: 'USD' },
            responsibilities: ['Build UI components', 'Implement designs', 'Write tests'],
            requirements: ['React', 'JavaScript', 'CSS']
          }
        ],
        industryDemand: {
          level: 'very-high',
          growthRate: 15,
          description: 'High demand for frontend developers across all industries'
        },
        prerequisites: {
          education: ['High school diploma'],
          experience: [],
          certifications: []
        },
        successMetrics: {
          completionRate: 78,
          averageTimeToComplete: 6,
          jobPlacementRate: 85,
          salaryIncrease: 40
        },
        tags: ['web', 'ui', 'frontend', 'javascript']
      },
      {
        title: 'Data Scientist',
        description: 'Analyze data to derive insights and build predictive models',
        category: 'Data Science',
        difficulty: 'intermediate',
        duration: { estimated: 12, unit: 'months' },
        requiredSkills: [
          { skillId: skills[2]._id.toString(), skillName: 'Python', level: 'advanced', isRequired: true }
        ],
        learningPath: [
          {
            phase: 1,
            title: 'Programming Foundation',
            description: 'Learn Python and statistics',
            estimatedDuration: 16,
            skills: ['Python', 'Statistics', 'SQL'],
            resources: ['Python for Data Science', 'Statistics Course']
          },
          {
            phase: 2,
            title: 'Machine Learning',
            description: 'Master ML algorithms and tools',
            estimatedDuration: 20,
            skills: ['Machine Learning', 'Pandas', 'Scikit-learn'],
            resources: ['ML Coursera', 'Kaggle Learn']
          }
        ],
        careerRoles: [
          {
            title: 'Data Scientist',
            level: 'mid',
            averageSalary: { min: 90000, max: 130000, currency: 'USD' },
            responsibilities: ['Data analysis', 'Model building', 'Insights generation'],
            requirements: ['Python', 'Statistics', 'Machine Learning']
          }
        ],
        industryDemand: {
          level: 'very-high',
          growthRate: 22,
          description: 'Explosive growth in data science roles'
        },
        prerequisites: {
          education: ['Bachelor degree in STEM'],
          experience: ['Basic programming'],
          certifications: []
        },
        successMetrics: {
          completionRate: 65,
          averageTimeToComplete: 12,
          jobPlacementRate: 80,
          salaryIncrease: 60
        },
        tags: ['data', 'analytics', 'machine-learning', 'python']
      }
    ]);
    console.log(`Seeded ${careerPaths.length} career paths`);

    // Seed Courses
    const courses = await Course.insertMany([
      {
        title: 'Complete React Developer Course',
        description: 'Learn React from beginner to advanced level',
        provider: 'TechEd',
        instructor: {
          name: 'John Doe',
          bio: 'Senior React Developer with 8+ years experience',
          credentials: ['Meta React Certification'],
          rating: 4.8
        },
        category: 'Web Development',
        subcategory: 'Frontend',
        difficulty: 'intermediate',
        duration: { total: 40, weeks: 8, hoursPerWeek: 5 },
        format: 'online',
        price: { amount: 89.99, currency: 'USD', type: 'one-time' },
        skills: ['React', 'JavaScript', 'Redux'],
        prerequisites: ['Basic JavaScript', 'HTML/CSS'],
        curriculum: [
          {
            module: 1,
            title: 'React Fundamentals',
            description: 'Components, JSX, and Props',
            duration: 8,
            topics: ['Components', 'JSX', 'Props', 'State']
          },
          {
            module: 2,
            title: 'Advanced React',
            description: 'Hooks, Context, and Performance',
            duration: 12,
            topics: ['Hooks', 'Context API', 'Performance Optimization']
          }
        ],
        learningOutcomes: [
          'Build complete React applications',
          'Understand modern React patterns',
          'Deploy React apps to production'
        ],
        certification: {
          available: true,
          provider: 'TechEd',
          accredited: false,
          validityPeriod: 24
        },
        ratings: {
          overall: 4.7,
          difficulty: 3.5,
          quality: 4.8,
          value: 4.6,
          totalReviews: 1250
        },
        enrollment: {
          current: 5670,
          capacity: 10000,
          startDate: new Date('2024-01-15'),
          endDate: new Date('2024-12-31')
        },
        requirements: {
          technical: ['Computer with internet', 'Text editor'],
          timeCommitment: '5 hours per week',
          software: ['Node.js', 'VS Code']
        },
        careerPaths: ['Frontend Developer', 'Full Stack Developer'],
        tags: ['react', 'javascript', 'frontend'],
        isFeatured: true
      },
      {
        title: 'Python for Data Science Bootcamp',
        description: 'Comprehensive Python course for data science',
        provider: 'DataLearn',
        instructor: {
          name: 'Jane Smith',
          bio: 'Data Scientist at Google with PhD in Statistics',
          credentials: ['Google Data Analytics Certificate', 'PhD Statistics'],
          rating: 4.9
        },
        category: 'Data Science',
        subcategory: 'Programming',
        difficulty: 'beginner',
        duration: { total: 60, weeks: 12, hoursPerWeek: 5 },
        format: 'online',
        price: { amount: 0, currency: 'USD', type: 'free' },
        skills: ['Python', 'Pandas', 'NumPy', 'Data Analysis'],
        prerequisites: ['Basic math'],
        curriculum: [
          {
            module: 1,
            title: 'Python Basics',
            description: 'Variables, loops, and functions',
            duration: 15,
            topics: ['Variables', 'Control Flow', 'Functions', 'Data Structures']
          },
          {
            module: 2,
            title: 'Data Analysis',
            description: 'Pandas and NumPy for data manipulation',
            duration: 25,
            topics: ['Pandas', 'NumPy', 'Data Cleaning', 'Visualization']
          }
        ],
        learningOutcomes: [
          'Master Python programming',
          'Analyze real-world datasets',
          'Create data visualizations'
        ],
        certification: {
          available: true,
          provider: 'DataLearn',
          accredited: true,
          validityPeriod: 36
        },
        ratings: {
          overall: 4.9,
          difficulty: 2.5,
          quality: 4.9,
          value: 5.0,
          totalReviews: 2100
        },
        enrollment: {
          current: 15000,
          startDate: new Date('2024-01-01'),
          endDate: new Date('2024-12-31')
        },
        requirements: {
          technical: ['Computer', 'Internet connection'],
          timeCommitment: '5 hours per week',
          software: ['Python', 'Jupyter Notebook']
        },
        careerPaths: ['Data Scientist', 'Data Analyst'],
        tags: ['python', 'data-science', 'free'],
        isFeatured: true
      }
    ]);
    console.log(`Seeded ${courses.length} courses`);

    // Seed Jobs
    const jobs = await Job.insertMany([
      {
        title: 'Frontend React Developer',
        company: {
          name: 'TechCorp Inc.',
          logo: 'https://example.com/logo.png',
          size: 'medium',
          industry: 'Technology',
          location: 'San Francisco, CA',
          website: 'https://techcorp.com',
          description: 'Leading tech company building innovative solutions'
        },
        description: 'We are looking for a passionate React developer to join our frontend team.',
        requirements: {
          experience: { min: 2, max: 4, unit: 'years' },
          education: ['Bachelor degree in Computer Science or related field'],
          skills: {
            required: ['React', 'JavaScript', 'CSS', 'Git'],
            preferred: ['TypeScript', 'Redux', 'Testing']
          },
          certifications: ['React Certification'],
          languages: ['English']
        },
        responsibilities: [
          'Develop responsive web applications',
          'Collaborate with design team',
          'Write clean, maintainable code',
          'Participate in code reviews'
        ],
        benefits: [
          'Health insurance',
          'Flexible working hours',
          'Remote work options',
          'Professional development budget'
        ],
        salary: {
          min: 80000,
          max: 120000,
          currency: 'USD',
          period: 'yearly',
          negotiable: true
        },
        location: {
          type: 'hybrid',
          city: 'San Francisco',
          state: 'California',
          country: 'United States',
          timezone: 'PST'
        },
        employment: {
          type: 'full-time',
          startDate: new Date('2024-02-01')
        },
        applicationInfo: {
          deadline: new Date('2024-01-31'),
          process: ['Application review', 'Technical interview', 'Final interview'],
          contactEmail: 'careers@techcorp.com',
          applicationUrl: 'https://techcorp.com/careers',
          howToApply: 'Apply through our website with resume and portfolio'
        },
        postedDate: new Date('2024-01-01'),
        careerLevel: 'mid',
        careerPaths: ['Frontend Developer'],
        tags: ['react', 'frontend', 'javascript'],
        featured: true,
        urgentHiring: false
      },
      {
        title: 'Data Scientist - Machine Learning',
        company: {
          name: 'DataMind Solutions',
          size: 'startup',
          industry: 'Artificial Intelligence',
          location: 'Austin, TX',
          website: 'https://datamind.ai',
          description: 'AI startup focusing on enterprise solutions'
        },
        description: 'Join our team to build cutting-edge ML models for enterprise clients.',
        requirements: {
          experience: { min: 3, max: 6, unit: 'years' },
          education: ['Master degree in Data Science, Statistics, or related field'],
          skills: {
            required: ['Python', 'Machine Learning', 'SQL', 'Statistics'],
            preferred: ['TensorFlow', 'PyTorch', 'AWS', 'Docker']
          },
          languages: ['English']
        },
        responsibilities: [
          'Design and implement ML models',
          'Analyze large datasets',
          'Present findings to stakeholders',
          'Mentor junior data scientists'
        ],
        benefits: [
          'Equity participation',
          'Health and dental insurance',
          'Learning and development budget',
          'Flexible PTO'
        ],
        salary: {
          min: 120000,
          max: 160000,
          currency: 'USD',
          period: 'yearly',
          negotiable: true
        },
        location: {
          type: 'remote',
          country: 'United States'
        },
        employment: {
          type: 'full-time'
        },
        applicationInfo: {
          deadline: new Date('2024-02-15'),
          process: ['Resume screening', 'Technical assessment', 'Panel interview'],
          contactEmail: 'hiring@datamind.ai',
          howToApply: 'Send resume and cover letter to hiring email'
        },
        postedDate: new Date('2024-01-10'),
        careerLevel: 'senior',
        careerPaths: ['Data Scientist'],
        tags: ['machine-learning', 'python', 'remote'],
        featured: false,
        urgentHiring: true
      }
    ]);
    console.log(`Seeded ${jobs.length} jobs`);

    console.log('Database seeding completed successfully!');
    console.log('\nSeeded data summary:');
    console.log(`- ${skills.length} skills`);
    console.log(`- ${careerPaths.length} career paths`);
    console.log(`- ${courses.length} courses`);
    console.log(`- ${jobs.length} jobs`);

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await disconnectDatabase();
  }
}

// Run the seeding function
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase();
}

export { seedDatabase };
