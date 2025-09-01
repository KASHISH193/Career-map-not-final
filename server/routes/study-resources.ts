import express from 'express';

const router = express.Router();

// Sample study resources data
const studyResources = [
  {
    id: "res-001",
    title: "Complete Calculus Notes - Functions and Limits",
    description: "Comprehensive notes covering functions, limits, continuity, and derivatives. Perfect for entry test preparation.",
    type: "notes",
    subject: "Mathematics",
    topic: "Calculus",
    level: "intermediate",
    
    author: {
      name: "Ahmad Hassan",
      avatar: "/api/placeholder/40/40",
      university: "NUST",
      year: "3rd Year",
      verified: true,
      rating: 4.8
    },
    
    content: {
      fileUrl: "/resources/calculus-notes.pdf",
      previewUrl: "/resources/previews/calculus-notes.jpg",
      pages: 45,
      size: "2.3 MB",
      format: "pdf"
    },
    
    metadata: {
      uploadedAt: "2024-01-15T10:30:00Z",
      lastUpdated: "2024-01-20T14:45:00Z",
      views: 1245,
      downloads: 387,
      likes: 156,
      bookmarks: 89,
      comments: 23,
      rating: 4.7,
      totalRatings: 87
    },
    
    tags: ["calculus", "limits", "derivatives", "entry-test", "mathematics"],
    difficulty: 3,
    quality: 5,
    isPublic: true,
    isPremium: false,
    isVerified: true,
    
    relatedResources: ["res-002", "res-015"],
    prerequisites: ["Basic Algebra", "Functions"],
    learningObjectives: [
      "Understand concept of limits",
      "Calculate derivatives",
      "Solve optimization problems"
    ],
    
    reviews: [
      {
        id: "rev-001",
        userId: "user-001",
        userName: "Fatima Ali",
        userAvatar: "/api/placeholder/30/30",
        rating: 5,
        review: "Excellent notes! Very clear explanations and great examples. Helped me ace my calculus exam.",
        helpful: 12,
        createdAt: "2024-01-18T09:15:00Z",
        verified: true
      }
    ]
  },
  {
    id: "res-002",
    title: "Physics Mechanics Video Lectures",
    description: "Complete video series on classical mechanics including Newton's laws, motion, and energy conservation.",
    type: "video",
    subject: "Physics",
    topic: "Mechanics",
    level: "beginner",
    
    author: {
      name: "Dr. Sarah Khan",
      avatar: "/api/placeholder/40/40",
      university: "LUMS",
      year: "Professor",
      verified: true,
      rating: 4.9
    },
    
    content: {
      fileUrl: "/resources/mechanics-lectures.mp4",
      previewUrl: "/resources/previews/mechanics.jpg",
      duration: 180, // minutes
      size: "1.2 GB",
      format: "mp4"
    },
    
    metadata: {
      uploadedAt: "2024-01-10T16:20:00Z",
      lastUpdated: "2024-01-12T11:30:00Z",
      views: 2156,
      downloads: 445,
      likes: 234,
      bookmarks: 178,
      comments: 45,
      rating: 4.8,
      totalRatings: 156
    },
    
    tags: ["physics", "mechanics", "newton-laws", "energy", "video-lectures"],
    difficulty: 2,
    quality: 5,
    isPublic: true,
    isPremium: true,
    isVerified: true,
    
    relatedResources: ["res-003", "res-016"],
    prerequisites: ["Basic Mathematics"],
    learningObjectives: [
      "Understand Newton's laws",
      "Analyze motion problems",
      "Apply energy conservation"
    ],
    
    reviews: [
      {
        id: "rev-002",
        userId: "user-002",
        userName: "Ali Raza",
        userAvatar: "/api/placeholder/30/30",
        rating: 5,
        review: "Best physics lectures I've ever watched. Dr. Khan explains everything so clearly!",
        helpful: 28,
        createdAt: "2024-01-14T14:22:00Z",
        verified: true
      }
    ]
  },
  {
    id: "res-003",
    title: "Organic Chemistry Practice Problems",
    description: "Extensive collection of organic chemistry problems with detailed solutions and mechanisms.",
    type: "document",
    subject: "Chemistry",
    topic: "Organic Chemistry",
    level: "advanced",
    
    author: {
      name: "Zainab Ahmed",
      avatar: "/api/placeholder/40/40",
      university: "AKU",
      year: "4th Year",
      verified: true,
      rating: 4.7
    },
    
    content: {
      fileUrl: "/resources/organic-chemistry-problems.pdf",
      previewUrl: "/resources/previews/organic-chem.jpg",
      pages: 67,
      size: "3.1 MB",
      format: "pdf"
    },
    
    metadata: {
      uploadedAt: "2024-01-08T13:45:00Z",
      lastUpdated: "2024-01-10T09:15:00Z",
      views: 987,
      downloads: 234,
      likes: 123,
      bookmarks: 67,
      comments: 18,
      rating: 4.6,
      totalRatings: 54
    },
    
    tags: ["chemistry", "organic", "mechanisms", "reactions", "practice"],
    difficulty: 4,
    quality: 4,
    isPublic: true,
    isPremium: false,
    isVerified: true,
    
    relatedResources: ["res-004", "res-017"],
    prerequisites: ["General Chemistry", "Basic Organic Chemistry"],
    learningObjectives: [
      "Master reaction mechanisms",
      "Solve complex problems",
      "Understand stereochemistry"
    ],
    
    reviews: []
  },
  {
    id: "res-004",
    title: "Computer Programming Fundamentals Slides",
    description: "Interactive slides covering programming basics, data structures, and algorithms with Python examples.",
    type: "slides",
    subject: "Computer Science",
    topic: "Programming",
    level: "beginner",
    
    author: {
      name: "Hassan Ali",
      avatar: "/api/placeholder/40/40",
      university: "FAST-NU",
      year: "2nd Year",
      verified: false,
      rating: 4.5
    },
    
    content: {
      fileUrl: "/resources/programming-slides.pptx",
      previewUrl: "/resources/previews/programming.jpg",
      pages: 89,
      size: "4.5 MB",
      format: "pptx"
    },
    
    metadata: {
      uploadedAt: "2024-01-05T11:20:00Z",
      lastUpdated: "2024-01-07T16:30:00Z",
      views: 1567,
      downloads: 345,
      likes: 189,
      bookmarks: 123,
      comments: 34,
      rating: 4.4,
      totalRatings: 76
    },
    
    tags: ["programming", "python", "algorithms", "data-structures", "basics"],
    difficulty: 2,
    quality: 4,
    isPublic: true,
    isPremium: false,
    isVerified: false,
    
    relatedResources: ["res-005", "res-018"],
    prerequisites: ["Basic Computer Knowledge"],
    learningObjectives: [
      "Learn programming concepts",
      "Understand data structures",
      "Write simple algorithms"
    ],
    
    reviews: []
  },
  {
    id: "res-005",
    title: "Business Statistics Audio Lectures",
    description: "Audio lectures covering descriptive statistics, probability distributions, and hypothesis testing for business applications.",
    type: "audio",
    subject: "Business",
    topic: "Statistics",
    level: "intermediate",
    
    author: {
      name: "Prof. Ayesha Malik",
      avatar: "/api/placeholder/40/40",
      university: "IBA Karachi",
      year: "Professor",
      verified: true,
      rating: 4.8
    },
    
    content: {
      fileUrl: "/resources/business-stats-audio.mp3",
      duration: 240, // minutes
      size: "156 MB",
      format: "mp3"
    },
    
    metadata: {
      uploadedAt: "2024-01-12T08:30:00Z",
      lastUpdated: "2024-01-14T12:45:00Z",
      views: 678,
      downloads: 156,
      likes: 89,
      bookmarks: 45,
      comments: 12,
      rating: 4.5,
      totalRatings: 34
    },
    
    tags: ["business", "statistics", "probability", "hypothesis-testing", "audio"],
    difficulty: 3,
    quality: 4,
    isPublic: true,
    isPremium: true,
    isVerified: true,
    
    relatedResources: ["res-006"],
    prerequisites: ["Basic Mathematics"],
    learningObjectives: [
      "Understand statistical concepts",
      "Analyze business data",
      "Make data-driven decisions"
    ],
    
    reviews: []
  },
  {
    id: "res-006",
    title: "English Literature Quiz Collection",
    description: "Interactive quizzes on major English literary works, authors, and literary devices for comprehensive assessment.",
    type: "quiz",
    subject: "English",
    topic: "Literature",
    level: "intermediate",
    
    author: {
      name: "Rabia Shah",
      avatar: "/api/placeholder/40/40",
      university: "PU",
      year: "Graduate",
      verified: true,
      rating: 4.6
    },
    
    content: {
      fileUrl: "/resources/literature-quiz.pdf",
      pages: 25,
      size: "890 KB",
      format: "pdf"
    },
    
    metadata: {
      uploadedAt: "2024-01-18T15:10:00Z",
      lastUpdated: "2024-01-19T10:20:00Z",
      views: 445,
      downloads: 123,
      likes: 67,
      bookmarks: 34,
      comments: 8,
      rating: 4.3,
      totalRatings: 23
    },
    
    tags: ["english", "literature", "quiz", "assessment", "authors"],
    difficulty: 3,
    quality: 4,
    isPublic: true,
    isPremium: false,
    isVerified: true,
    
    relatedResources: ["res-007"],
    prerequisites: ["Basic English Literature"],
    learningObjectives: [
      "Test literature knowledge",
      "Understand literary devices",
      "Analyze literary works"
    ],
    
    reviews: []
  }
];

// Sample study guides data
const studyGuides = [
  {
    id: "guide-001",
    title: "Complete Guide to Calculus for Entry Tests",
    description: "Step-by-step guide covering all calculus topics required for NUST, FAST, and other engineering entry tests.",
    subject: "Mathematics",
    chapter: "Calculus",
    level: "Advanced",
    
    author: {
      name: "Dr. Muhammad Tariq",
      avatar: "/api/placeholder/40/40",
      university: "NUST"
    },
    
    content: {
      sections: [
        {
          title: "Introduction to Limits",
          content: "Understanding the concept of limits and their applications...",
          resources: ["res-001", "res-015"],
          exercises: ["Calculate limit of x approaching 0", "Solve continuity problems"]
        },
        {
          title: "Derivatives and Applications",
          content: "Learning to find derivatives and their real-world applications...",
          resources: ["res-001"],
          exercises: ["Find derivatives of polynomials", "Optimization problems"]
        }
      ],
      totalPages: 45,
      estimatedTime: 180
    },
    
    stats: {
      views: 1245,
      likes: 189,
      bookmarks: 67,
      completions: 234,
      rating: 4.7
    },
    
    createdAt: "2024-01-10T09:00:00Z",
    lastUpdated: "2024-01-15T14:30:00Z",
    tags: ["calculus", "entry-test", "mathematics", "nust", "fast"],
    isVerified: true
  },
  {
    id: "guide-002",
    title: "Physics Mechanics Mastery",
    description: "Comprehensive guide to understanding classical mechanics with practical examples and problem-solving techniques.",
    subject: "Physics",
    chapter: "Mechanics",
    level: "Intermediate",
    
    author: {
      name: "Prof. Sarah Ahmed",
      avatar: "/api/placeholder/40/40",
      university: "LUMS"
    },
    
    content: {
      sections: [
        {
          title: "Newton's Laws of Motion",
          content: "Understanding the three fundamental laws of motion...",
          resources: ["res-002"],
          exercises: ["Apply Newton's laws to real scenarios", "Calculate forces"]
        }
      ],
      totalPages: 38,
      estimatedTime: 150
    },
    
    stats: {
      views: 987,
      likes: 145,
      bookmarks: 89,
      completions: 156,
      rating: 4.6
    },
    
    createdAt: "2024-01-12T11:00:00Z",
    lastUpdated: "2024-01-18T16:45:00Z",
    tags: ["physics", "mechanics", "newton", "motion", "forces"],
    isVerified: true
  }
];

// GET /api/study-resources
router.get('/', (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      search = '',
      type = '',
      subject = '',
      level = '',
      format = '',
      sortBy = 'popularity'
    } = req.query;

    let filteredResources = [...studyResources];

    // Apply filters
    if (search) {
      const searchLower = search.toString().toLowerCase();
      filteredResources = filteredResources.filter(resource =>
        resource.title.toLowerCase().includes(searchLower) ||
        resource.description.toLowerCase().includes(searchLower) ||
        resource.tags.some(tag => tag.toLowerCase().includes(searchLower)) ||
        resource.author.name.toLowerCase().includes(searchLower)
      );
    }

    if (type && type !== 'all') {
      filteredResources = filteredResources.filter(resource => resource.type === type);
    }

    if (subject && subject !== 'all') {
      filteredResources = filteredResources.filter(resource => resource.subject === subject);
    }

    if (level && level !== 'all') {
      filteredResources = filteredResources.filter(resource => resource.level === level);
    }

    if (format && format !== 'all') {
      filteredResources = filteredResources.filter(resource => resource.content.format === format);
    }

    // Apply sorting
    switch (sortBy) {
      case 'recent':
        filteredResources.sort((a, b) => new Date(b.metadata.uploadedAt).getTime() - new Date(a.metadata.uploadedAt).getTime());
        break;
      case 'rating':
        filteredResources.sort((a, b) => b.metadata.rating - a.metadata.rating);
        break;
      case 'downloads':
        filteredResources.sort((a, b) => b.metadata.downloads - a.metadata.downloads);
        break;
      case 'views':
        filteredResources.sort((a, b) => b.metadata.views - a.metadata.views);
        break;
      case 'popularity':
      default:
        filteredResources.sort((a, b) => (b.metadata.views + b.metadata.downloads + b.metadata.likes) - (a.metadata.views + a.metadata.downloads + a.metadata.likes));
        break;
    }

    // Pagination
    const pageNum = parseInt(page.toString());
    const limitNum = parseInt(limit.toString());
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    const paginatedResources = filteredResources.slice(startIndex, endIndex);

    // Generate filters data
    const subjects = [...new Set(studyResources.map(r => r.subject))];
    const types = [...new Set(studyResources.map(r => r.type))];
    const levels = [...new Set(studyResources.map(r => r.level))];
    const formats = [...new Set(studyResources.map(r => r.content.format))];

    // Calculate stats
    const stats = {
      totalResources: studyResources.length,
      verifiedResources: studyResources.filter(r => r.isVerified).length,
      activeContributors: new Set(studyResources.map(r => r.author.name)).size,
      totalDownloads: studyResources.reduce((sum, r) => sum + r.metadata.downloads, 0)
    };

    const response = {
      resources: paginatedResources,
      studyGuides: studyGuides.slice(0, 6), // Include some study guides
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil(filteredResources.length / limitNum),
        totalResources: filteredResources.length,
        hasNextPage: endIndex < filteredResources.length,
        hasPrevPage: pageNum > 1
      },
      filters: {
        subjects,
        types,
        levels,
        formats
      },
      stats
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching study resources:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/study-resources/:id
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const resource = studyResources.find(r => r.id === id);
    
    if (!resource) {
      return res.status(404).json({ error: 'Resource not found' });
    }

    // Get related resources
    const relatedResources = studyResources.filter(r => 
      resource.relatedResources.includes(r.id) || 
      (r.subject === resource.subject && r.id !== resource.id)
    ).slice(0, 3);

    res.json({
      resource,
      relatedResources
    });
  } catch (error) {
    console.error('Error fetching resource:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/study-resources/guides/:id
router.get('/guides/:id', (req, res) => {
  try {
    const { id } = req.params;
    const guide = studyGuides.find(g => g.id === id);
    
    if (!guide) {
      return res.status(404).json({ error: 'Study guide not found' });
    }

    res.json({ guide });
  } catch (error) {
    console.error('Error fetching study guide:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/study-resources (Upload new resource)
router.post('/', (req, res) => {
  try {
    const {
      title,
      description,
      type,
      subject,
      topic,
      level,
      tags,
      isPublic = true
    } = req.body;

    // Validate required fields
    if (!title || !description || !type || !subject) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Create new resource (simplified for demo)
    const newResource = {
      id: `res-${Date.now()}`,
      title,
      description,
      type,
      subject,
      topic,
      level,
      author: {
        name: "Current User", // Would get from auth
        avatar: "/api/placeholder/40/40",
        university: "NUST",
        year: "3rd Year",
        verified: false,
        rating: 4.0
      },
      content: {
        fileUrl: "/temp/upload", // Would be actual upload URL
        size: "1.2 MB",
        format: "pdf"
      },
      metadata: {
        uploadedAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
        views: 0,
        downloads: 0,
        likes: 0,
        bookmarks: 0,
        comments: 0,
        rating: 0,
        totalRatings: 0
      },
      tags: tags || [],
      difficulty: 3,
      quality: 4,
      isPublic,
      isPremium: false,
      isVerified: false,
      relatedResources: [],
      prerequisites: [],
      learningObjectives: [],
      reviews: []
    };

    // In real app, would save to database
    studyResources.push(newResource);

    res.status(201).json({
      message: 'Resource uploaded successfully',
      resource: newResource
    });
  } catch (error) {
    console.error('Error uploading resource:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
