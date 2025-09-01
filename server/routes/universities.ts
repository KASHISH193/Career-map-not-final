import { RequestHandler } from "express";

export interface University {
  id: string;
  name: string;
  shortName: string;
  type: 'public' | 'private';
  city: string;
  province: string;
  established: number;
  ranking: {
    national: number;
    hec: string; // HEC ranking category
  };
  campuses: string[];
  website: string;
  logo: string;
  image: string;
  description: string;
  
  // Academic Information
  faculties: string[];
  totalPrograms: number;
  totalStudents: number;
  facultyCount: number;
  
  // Admission Details
  admissionRequirements: {
    minimumMarks: {
      intermediate: number;
      matric: number;
    };
    entranceTest: string | null;
    applicationDeadline: string;
    semesterStart: string;
  };
  
  // Programs and Fees
  programs: {
    undergraduate: Program[];
    graduate: Program[];
    doctoral: Program[];
  };
  
  // Facilities and Features
  facilities: string[];
  hostelAvailable: boolean;
  scholarships: Scholarship[];
  
  // Contact and Location
  contact: {
    phone: string;
    email: string;
    address: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  
  // Reviews and Ratings
  rating: {
    overall: number;
    academics: number;
    faculty: number;
    facilities: number;
    placement: number;
    reviews: Review[];
  };
}

interface Program {
  name: string;
  department: string;
  duration: string;
  degree: string;
  feeStructure: {
    semesterFee: number;
    totalFee: number;
    currency: string;
  };
  eligibility: string;
  seats: number;
}

interface Scholarship {
  name: string;
  type: 'merit' | 'need' | 'sports' | 'other';
  amount: string;
  eligibility: string;
}

interface Review {
  id: string;
  studentName: string;
  program: string;
  year: number;
  rating: number;
  comment: string;
  date: string;
}

export const universities: University[] = [
  {
    id: "nust",
    name: "National University of Sciences and Technology",
    shortName: "NUST",
    type: "public",
    city: "Islamabad",
    province: "Islamabad Capital Territory",
    established: 1991,
    ranking: {
      national: 1,
      hec: "W"
    },
    campuses: ["Islamabad", "Karachi", "Risalpur"],
    website: "https://nust.edu.pk",
    logo: "/universities/nust-logo.png",
    image: "/universities/nust-campus.jpg",
    description: "NUST is Pakistan's leading technology university, offering world-class education in engineering, sciences, and business.",
    
    faculties: ["Engineering", "Computer Sciences", "Management Sciences", "Natural Sciences", "Architecture"],
    totalPrograms: 150,
    totalStudents: 25000,
    facultyCount: 800,
    
    admissionRequirements: {
      minimumMarks: {
        intermediate: 60,
        matric: 60
      },
      entranceTest: "NUST Entry Test (NET)",
      applicationDeadline: "2024-05-15",
      semesterStart: "2024-09-01"
    },
    
    programs: {
      undergraduate: [
        {
          name: "Computer Science",
          department: "School of Electrical Engineering & Computer Science",
          duration: "4 years",
          degree: "BS",
          feeStructure: {
            semesterFee: 65000,
            totalFee: 520000,
            currency: "PKR"
          },
          eligibility: "FSc Pre-Engineering/ICS with 60% marks",
          seats: 120
        },
        {
          name: "Electrical Engineering",
          department: "School of Electrical Engineering & Computer Science",
          duration: "4 years", 
          degree: "BE",
          feeStructure: {
            semesterFee: 65000,
            totalFee: 520000,
            currency: "PKR"
          },
          eligibility: "FSc Pre-Engineering with 60% marks",
          seats: 100
        }
      ],
      graduate: [
        {
          name: "Computer Science",
          department: "School of Electrical Engineering & Computer Science",
          duration: "2 years",
          degree: "MS",
          feeStructure: {
            semesterFee: 85000,
            totalFee: 340000,
            currency: "PKR"
          },
          eligibility: "16 years education in relevant field",
          seats: 50
        }
      ],
      doctoral: [
        {
          name: "Computer Science",
          department: "School of Electrical Engineering & Computer Science", 
          duration: "3-5 years",
          degree: "PhD",
          feeStructure: {
            semesterFee: 100000,
            totalFee: 600000,
            currency: "PKR"
          },
          eligibility: "MS/MPhil in relevant field",
          seats: 20
        }
      ]
    },
    
    facilities: ["Central Library", "Sports Complex", "Medical Center", "Hostels", "Cafeterias", "Labs", "Auditorium"],
    hostelAvailable: true,
    scholarships: [
      {
        name: "Merit Scholarship",
        type: "merit",
        amount: "50-100% fee waiver",
        eligibility: "Top 10% students in NET"
      },
      {
        name: "Need-based Financial Aid",
        type: "need",
        amount: "Up to 100% fee waiver",
        eligibility: "Family income less than Rs. 600,000/year"
      }
    ],
    
    contact: {
      phone: "+92-51-9085-0000",
      email: "info@nust.edu.pk",
      address: "H-12, Islamabad, Pakistan"
    },
    coordinates: {
      lat: 33.6412,
      lng: 72.9977
    },
    
    rating: {
      overall: 4.6,
      academics: 4.8,
      faculty: 4.5,
      facilities: 4.7,
      placement: 4.4,
      reviews: [
        {
          id: "1",
          studentName: "Ahmed Hassan",
          program: "Computer Science",
          year: 2023,
          rating: 5,
          comment: "Excellent faculty and cutting-edge facilities. The industry connections are outstanding.",
          date: "2024-01-15"
        }
      ]
    }
  },
  {
    id: "lums",
    name: "Lahore University of Management Sciences",
    shortName: "LUMS",
    type: "private",
    city: "Lahore",
    province: "Punjab",
    established: 1984,
    ranking: {
      national: 2,
      hec: "W"
    },
    campuses: ["Lahore"],
    website: "https://lums.edu.pk",
    logo: "/universities/lums-logo.png",
    image: "/universities/lums-campus.jpg",
    description: "LUMS is a leading private university known for business, engineering, and liberal arts education.",
    
    faculties: ["Business", "Engineering", "Liberal Arts", "Law", "Education"],
    totalPrograms: 80,
    totalStudents: 5000,
    facultyCount: 300,
    
    admissionRequirements: {
      minimumMarks: {
        intermediate: 70,
        matric: 70
      },
      entranceTest: "LUMS Admission Test (LAT)",
      applicationDeadline: "2024-04-30",
      semesterStart: "2024-08-15"
    },
    
    programs: {
      undergraduate: [
        {
          name: "Business Administration",
          department: "Suleman Dawood School of Business",
          duration: "4 years",
          degree: "BBA",
          feeStructure: {
            semesterFee: 320000,
            totalFee: 2560000,
            currency: "PKR"
          },
          eligibility: "A-Levels or FSc with 70% marks",
          seats: 200
        },
        {
          name: "Computer Science",
          department: "School of Science & Engineering",
          duration: "4 years",
          degree: "BS",
          feeStructure: {
            semesterFee: 320000,
            totalFee: 2560000,
            currency: "PKR"
          },
          eligibility: "A-Levels or FSc Pre-Engineering with 70% marks",
          seats: 80
        }
      ],
      graduate: [
        {
          name: "MBA",
          department: "Suleman Dawood School of Business",
          duration: "2 years",
          degree: "MBA",
          feeStructure: {
            semesterFee: 450000,
            totalFee: 1800000,
            currency: "PKR"
          },
          eligibility: "16 years education with work experience",
          seats: 150
        }
      ],
      doctoral: [
        {
          name: "Management Sciences",
          department: "Suleman Dawood School of Business",
          duration: "3-5 years",
          degree: "PhD",
          feeStructure: {
            semesterFee: 200000,
            totalFee: 1200000,
            currency: "PKR"
          },
          eligibility: "MS/MBA in relevant field",
          seats: 25
        }
      ]
    },
    
    facilities: ["Rausing Library", "Sports Complex", "Health Center", "Hostels", "Food Court", "Research Labs"],
    hostelAvailable: true,
    scholarships: [
      {
        name: "National Outreach Programme",
        type: "need",
        amount: "100% fee waiver + stipend",
        eligibility: "Talented students from underserved areas"
      },
      {
        name: "Merit Scholarship",
        type: "merit",
        amount: "25-100% fee waiver",
        eligibility: "Top performers in LAT"
      }
    ],
    
    contact: {
      phone: "+92-42-3560-8000",
      email: "admissions@lums.edu.pk",
      address: "DHA, Lahore Cantt, Lahore, Punjab"
    },
    coordinates: {
      lat: 31.4697,
      lng: 74.4194
    },
    
    rating: {
      overall: 4.5,
      academics: 4.7,
      faculty: 4.6,
      facilities: 4.8,
      placement: 4.5,
      reviews: [
        {
          id: "1",
          studentName: "Fatima Ali",
          program: "Business Administration",
          year: 2023,
          rating: 5,
          comment: "World-class business education with excellent networking opportunities.",
          date: "2024-01-10"
        }
      ]
    }
  },
  {
    id: "aku",
    name: "Aga Khan University",
    shortName: "AKU",
    type: "private",
    city: "Karachi", 
    province: "Sindh",
    established: 1983,
    ranking: {
      national: 3,
      hec: "W"
    },
    campuses: ["Karachi"],
    website: "https://aku.edu",
    logo: "/universities/aku-logo.png",
    image: "/universities/aku-campus.jpg",
    description: "AKU is renowned for medical education and healthcare, with international recognition.",
    
    faculties: ["Medicine", "Nursing & Midwifery", "Arts & Sciences", "Business", "Education"],
    totalPrograms: 45,
    totalStudents: 3000,
    facultyCount: 250,
    
    admissionRequirements: {
      minimumMarks: {
        intermediate: 80,
        matric: 80
      },
      entranceTest: "AKU Admission Test",
      applicationDeadline: "2024-03-31",
      semesterStart: "2024-09-01"
    },
    
    programs: {
      undergraduate: [
        {
          name: "Medicine",
          department: "Medical College",
          duration: "5 years",
          degree: "MBBS",
          feeStructure: {
            semesterFee: 650000,
            totalFee: 6500000,
            currency: "PKR"
          },
          eligibility: "FSc Pre-Medical with 80% marks",
          seats: 100
        }
      ],
      graduate: [
        {
          name: "Master of Public Health",
          department: "Medical College",
          duration: "2 years",
          degree: "MPH",
          feeStructure: {
            semesterFee: 400000,
            totalFee: 1600000,
            currency: "PKR"
          },
          eligibility: "MBBS or equivalent medical degree",
          seats: 30
        }
      ],
      doctoral: [
        {
          name: "Medicine",
          department: "Medical College",
          duration: "4-6 years",
          degree: "PhD",
          feeStructure: {
            semesterFee: 300000,
            totalFee: 1800000,
            currency: "PKR"
          },
          eligibility: "MS/MPhil in medical sciences",
          seats: 15
        }
      ]
    },
    
    facilities: ["University Hospital", "Medical Library", "Research Labs", "Hostels", "Sports Facilities"],
    hostelAvailable: true,
    scholarships: [
      {
        name: "Financial Aid Programme",
        type: "need",
        amount: "Up to 100% fee waiver",
        eligibility: "Based on financial need assessment"
      }
    ],
    
    contact: {
      phone: "+92-21-3493-0051",
      email: "admissions@aku.edu",
      address: "Stadium Road, Karachi, Sindh"
    },
    coordinates: {
      lat: 24.8928,
      lng: 67.0756
    },
    
    rating: {
      overall: 4.7,
      academics: 4.9,
      faculty: 4.8,
      facilities: 4.6,
      placement: 4.5,
      reviews: [
        {
          id: "1",
          studentName: "Dr. Sarah Khan",
          program: "Medicine",
          year: 2022,
          rating: 5,
          comment: "Excellent medical education with world-class faculty and facilities.",
          date: "2024-01-20"
        }
      ]
    }
  },
  {
    id: "uok",
    name: "University of Karachi",
    shortName: "KU",
    type: "public",
    city: "Karachi",
    province: "Sindh", 
    established: 1951,
    ranking: {
      national: 8,
      hec: "W"
    },
    campuses: ["Karachi"],
    website: "https://uok.edu.pk",
    logo: "/universities/ku-logo.png",
    image: "/universities/ku-campus.jpg",
    description: "One of Pakistan's largest universities offering diverse programs across multiple disciplines.",
    
    faculties: ["Arts", "Sciences", "Commerce", "Engineering", "Medicine", "Law", "Education"],
    totalPrograms: 300,
    totalStudents: 50000,
    facultyCount: 1200,
    
    admissionRequirements: {
      minimumMarks: {
        intermediate: 45,
        matric: 45
      },
      entranceTest: "University Entry Test",
      applicationDeadline: "2024-08-31",
      semesterStart: "2024-10-01"
    },
    
    programs: {
      undergraduate: [
        {
          name: "Computer Science",
          department: "Department of Computer Science",
          duration: "4 years",
          degree: "BS",
          feeStructure: {
            semesterFee: 15000,
            totalFee: 120000,
            currency: "PKR"
          },
          eligibility: "FSc Pre-Engineering/ICS with 45% marks",
          seats: 200
        }
      ],
      graduate: [
        {
          name: "Computer Science",
          department: "Department of Computer Science",
          duration: "2 years",
          degree: "MS",
          feeStructure: {
            semesterFee: 25000,
            totalFee: 100000,
            currency: "PKR"
          },
          eligibility: "16 years education in relevant field",
          seats: 50
        }
      ],
      doctoral: [
        {
          name: "Computer Science",
          department: "Department of Computer Science",
          duration: "3-5 years",
          degree: "PhD",
          feeStructure: {
            semesterFee: 35000,
            totalFee: 210000,
            currency: "PKR"
          },
          eligibility: "MS/MPhil in relevant field",
          seats: 25
        }
      ]
    },
    
    facilities: ["Central Library", "Computer Labs", "Sports Ground", "Medical Center", "Mosque"],
    hostelAvailable: true,
    scholarships: [
      {
        name: "Merit Scholarship",
        type: "merit",
        amount: "50% fee waiver",
        eligibility: "Top 5% students"
      }
    ],
    
    contact: {
      phone: "+92-21-9926-1300",
      email: "info@uok.edu.pk",
      address: "University Road, Karachi, Sindh"
    },
    coordinates: {
      lat: 24.9426,
      lng: 67.1329
    },
    
    rating: {
      overall: 3.8,
      academics: 3.9,
      faculty: 3.7,
      facilities: 3.6,
      placement: 3.5,
      reviews: [
        {
          id: "1",
          studentName: "Ali Raza",
          program: "Computer Science", 
          year: 2023,
          rating: 4,
          comment: "Good education at affordable fees. Large campus with diverse student body.",
          date: "2024-01-12"
        }
      ]
    }
  },
  {
    id: "uet",
    name: "University of Engineering and Technology",
    shortName: "UET Lahore",
    type: "public",
    city: "Lahore",
    province: "Punjab",
    established: 1921,
    ranking: {
      national: 5,
      hec: "W"
    },
    campuses: ["Lahore", "Taxila", "Faisalabad"],
    website: "https://uet.edu.pk",
    logo: "/universities/uet-logo.png", 
    image: "/universities/uet-campus.jpg",
    description: "UET is Pakistan's premier engineering university with a rich history of technical education.",
    
    faculties: ["Electrical Engineering", "Mechanical Engineering", "Civil Engineering", "Computer Science", "Architecture"],
    totalPrograms: 120,
    totalStudents: 15000,
    facultyCount: 600,
    
    admissionRequirements: {
      minimumMarks: {
        intermediate: 60,
        matric: 60
      },
      entranceTest: "UET Entry Test",
      applicationDeadline: "2024-07-15",
      semesterStart: "2024-09-15"
    },
    
    programs: {
      undergraduate: [
        {
          name: "Electrical Engineering",
          department: "Department of Electrical Engineering",
          duration: "4 years",
          degree: "BE",
          feeStructure: {
            semesterFee: 35000,
            totalFee: 280000,
            currency: "PKR"
          },
          eligibility: "FSc Pre-Engineering with 60% marks",
          seats: 150
        }
      ],
      graduate: [
        {
          name: "Electrical Engineering",
          department: "Department of Electrical Engineering", 
          duration: "2 years",
          degree: "MS",
          feeStructure: {
            semesterFee: 50000,
            totalFee: 200000,
            currency: "PKR"
          },
          eligibility: "BE in relevant field",
          seats: 40
        }
      ],
      doctoral: [
        {
          name: "Electrical Engineering",
          department: "Department of Electrical Engineering",
          duration: "3-5 years", 
          degree: "PhD",
          feeStructure: {
            semesterFee: 60000,
            totalFee: 360000,
            currency: "PKR"
          },
          eligibility: "MS in relevant field",
          seats: 20
        }
      ]
    },
    
    facilities: ["Engineering Labs", "Library", "Workshop", "Sports Complex", "Hostels", "Mosque"],
    hostelAvailable: true,
    scholarships: [
      {
        name: "Merit Scholarship",
        type: "merit",
        amount: "Fee waiver",
        eligibility: "Top performers in entry test"
      }
    ],
    
    contact: {
      phone: "+92-42-9902-9202",
      email: "registrar@uet.edu.pk", 
      address: "G.T. Road, Lahore, Punjab"
    },
    coordinates: {
      lat: 31.5777,
      lng: 74.3571
    },
    
    rating: {
      overall: 4.2,
      academics: 4.3,
      faculty: 4.1,
      facilities: 4.0,
      placement: 4.0,
      reviews: [
        {
          id: "1",
          studentName: "Muhammad Usman",
          program: "Electrical Engineering",
          year: 2023,
          rating: 4,
          comment: "Strong engineering program with experienced faculty and good lab facilities.",
          date: "2024-01-18"
        }
      ]
    }
  }
];

export const getUniversities: RequestHandler = (req, res) => {
  const { 
    city, 
    type, 
    field, 
    minFee, 
    maxFee, 
    search,
    page = 1,
    limit = 10,
    sortBy = 'ranking'
  } = req.query;

  let filteredUniversities = [...universities];

  // Apply filters
  if (city) {
    filteredUniversities = filteredUniversities.filter(uni => 
      uni.city.toLowerCase().includes((city as string).toLowerCase())
    );
  }

  if (type) {
    filteredUniversities = filteredUniversities.filter(uni => uni.type === type);
  }

  if (field) {
    filteredUniversities = filteredUniversities.filter(uni =>
      uni.faculties.some(faculty => 
        faculty.toLowerCase().includes((field as string).toLowerCase())
      )
    );
  }

  if (search) {
    const searchTerm = (search as string).toLowerCase();
    filteredUniversities = filteredUniversities.filter(uni =>
      uni.name.toLowerCase().includes(searchTerm) ||
      uni.shortName.toLowerCase().includes(searchTerm) ||
      uni.city.toLowerCase().includes(searchTerm) ||
      uni.faculties.some(faculty => faculty.toLowerCase().includes(searchTerm))
    );
  }

  if (minFee || maxFee) {
    filteredUniversities = filteredUniversities.filter(uni => {
      const programs = [...uni.programs.undergraduate, ...uni.programs.graduate];
      return programs.some(program => {
        const fee = program.feeStructure.semesterFee;
        const min = minFee ? parseInt(minFee as string) : 0;
        const max = maxFee ? parseInt(maxFee as string) : Infinity;
        return fee >= min && fee <= max;
      });
    });
  }

  // Apply sorting
  if (sortBy === 'ranking') {
    filteredUniversities.sort((a, b) => a.ranking.national - b.ranking.national);
  } else if (sortBy === 'rating') {
    filteredUniversities.sort((a, b) => b.rating.overall - a.rating.overall);
  } else if (sortBy === 'name') {
    filteredUniversities.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === 'established') {
    filteredUniversities.sort((a, b) => b.established - a.established);
  }

  // Apply pagination
  const pageNum = parseInt(page as string);
  const limitNum = parseInt(limit as string);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  
  const paginatedUniversities = filteredUniversities.slice(startIndex, endIndex);
  
  res.json({
    universities: paginatedUniversities,
    pagination: {
      currentPage: pageNum,
      totalPages: Math.ceil(filteredUniversities.length / limitNum),
      totalUniversities: filteredUniversities.length,
      hasNextPage: endIndex < filteredUniversities.length,
      hasPrevPage: pageNum > 1
    },
    filters: {
      cities: [...new Set(universities.map(uni => uni.city))],
      types: ['public', 'private'],
      fields: [...new Set(universities.flatMap(uni => uni.faculties))]
    }
  });
};

export const getUniversityById: RequestHandler = (req, res) => {
  const { id } = req.params;
  const university = universities.find(uni => uni.id === id);
  
  if (!university) {
    return res.status(404).json({ error: 'University not found' });
  }
  
  res.json(university);
};

export const getUniversityPrograms: RequestHandler = (req, res) => {
  const { id } = req.params;
  const { level, department } = req.query;

  const university = universities.find(uni => uni.id === id);

  if (!university) {
    return res.status(404).json({ error: 'University not found' });
  }

  let programs: Program[] = [];

  if (level === 'undergraduate' || !level) {
    programs = [...programs, ...university.programs.undergraduate];
  }
  if (level === 'graduate' || !level) {
    programs = [...programs, ...university.programs.graduate];
  }
  if (level === 'doctoral' || !level) {
    programs = [...programs, ...university.programs.doctoral];
  }

  if (department) {
    programs = programs.filter(program =>
      program.department.toLowerCase().includes((department as string).toLowerCase())
    );
  }

  res.json({
    universityName: university.name,
    programs: programs
  });
};

// Admin CRUD (in-memory)
export const createUniversity: RequestHandler = (req, res) => {
  try {
    const { name, shortName, city, type } = req.body as Partial<University>;
    if (!name || !shortName || !city || !type) {
      return res.status(400).json({ success: false, message: 'name, shortName, city and type are required' });
    }
    const id = shortName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    if (universities.some(u => u.id === id)) {
      return res.status(409).json({ success: false, message: 'University with same id already exists' });
    }
    const now = new Date();
    const uni: University = {
      id,
      name,
      shortName,
      type: (type as any) === 'private' ? 'private' : 'public',
      city,
      province: '',
      established: now.getFullYear(),
      ranking: { national: universities.length + 1, hec: 'W' },
      campuses: [],
      website: '',
      logo: '/placeholder.svg',
      image: '/placeholder.svg',
      description: '',
      faculties: [],
      totalPrograms: 0,
      totalStudents: 0,
      facultyCount: 0,
      admissionRequirements: {
        minimumMarks: { intermediate: 0, matric: 0 },
        entranceTest: null,
        applicationDeadline: now.toISOString().slice(0, 10),
        semesterStart: now.toISOString().slice(0, 10)
      },
      programs: { undergraduate: [], graduate: [], doctoral: [] },
      facilities: [],
      hostelAvailable: false,
      scholarships: [],
      contact: { phone: '', email: '', address: '' },
      coordinates: { lat: 0, lng: 0 },
      rating: {
        overall: 0,
        academics: 0,
        faculty: 0,
        facilities: 0,
        placement: 0,
        reviews: []
      }
    };
    universities.unshift(uni);
    res.status(201).json({ success: true, message: 'University created', data: uni });
  } catch (e: any) {
    res.status(500).json({ success: false, message: e?.message || 'Failed to create university' });
  }
};

export const updateUniversity: RequestHandler = (req, res) => {
  try {
    const { id } = req.params;
    const idx = universities.findIndex(u => u.id === id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'University not found' });
    const body = req.body as Partial<University>;
    const updated = { ...universities[idx], ...body } as University;
    universities[idx] = updated;
    res.json({ success: true, message: 'University updated', data: updated });
  } catch (e: any) {
    res.status(500).json({ success: false, message: e?.message || 'Failed to update university' });
  }
};

export const deleteUniversity: RequestHandler = (req, res) => {
  try {
    const { id } = req.params;
    const idx = universities.findIndex(u => u.id === id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'University not found' });
    const removed = universities.splice(idx, 1)[0];
    res.json({ success: true, message: 'University deleted', data: removed });
  } catch (e: any) {
    res.status(500).json({ success: false, message: e?.message || 'Failed to delete university' });
  }
};
