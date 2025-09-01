// Shared temporary user storage for development mode
// This ensures both auth and admin routes use the same user data

interface SharedUser {
  _id: string;
  email: string;
  password?: string;
  firstName: string;
  lastName: string;
  role: 'user' | 'admin';
  cnic?: string;
  phone?: string;
  dateOfBirth?: string;
  city?: string;
  country?: string;
  education?: {
    degree: string;
    institution: string;
    graduationYear: number;
  };
  skills: string[];
  careerInterests: string[];
  experience: Array<{
    company: string;
    position: string;
    duration: string;
    description: string;
  }>;
  progress: {
    skillsCompleted: string[];
    coursesCompleted: string[];
    certificationsEarned: string[];
    careerPathsExplored: string[];
  };
  preferences: {
    preferredIndustries: string[];
    workType: string;
  };
  isVerified: boolean;
  lastActive: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Shared user storage - initialized with admin and sample users
let sharedUsers: SharedUser[] = [
  {
    _id: 'admin-1',
    email: 'kashish@gmail.com',
    password: 'admin123',
    firstName: 'Kashish',
    lastName: 'Nankani',
    role: 'admin',
    cnic: '1234567890123',
    phone: '+923001234569',
    dateOfBirth: '1990-12-10',
    city: 'Islamabad',
    country: 'Pakistan',
    education: {
      degree: 'Master of Business Administration',
      institution: 'IBA Karachi',
      graduationYear: 2018
    },
    skills: ['Leadership', 'Project Management', 'Strategy'],
    careerInterests: ['Management', 'Technology Leadership'],
    experience: [
      {
        company: 'Career Map Platform',
        position: 'Platform Administrator',
        duration: '2022-Present',
        description: 'Managing platform operations and user experience'
      }
    ],
    progress: {
      skillsCompleted: ['Leadership', 'Management'],
      coursesCompleted: ['Strategic Management', 'Digital Leadership'],
      certificationsEarned: ['PMP Certification'],
      careerPathsExplored: ['Technology Leader']
    },
    preferences: {
      preferredIndustries: ['Technology', 'Education'],
      workType: 'office'
    },
    isVerified: true,
    lastActive: new Date(),
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date()
  },
  {
    _id: 'user-1',
    email: 'john.doe@example.com',
    firstName: 'John',
    lastName: 'Doe',
    role: 'user',
    cnic: '1234567890124',
    phone: '+923001234567',
    dateOfBirth: '1995-06-15',
    city: 'Karachi',
    country: 'Pakistan',
    education: {
      degree: 'Bachelor of Computer Science',
      institution: 'University of Karachi',
      graduationYear: 2020
    },
    skills: ['JavaScript', 'React', 'Node.js'],
    careerInterests: ['Frontend Development', 'Full Stack Development'],
    experience: [
      {
        company: 'Tech Solutions',
        position: 'Junior Developer',
        duration: '2020-2022',
        description: 'Worked on web applications'
      }
    ],
    progress: {
      skillsCompleted: ['JavaScript', 'React'],
      coursesCompleted: ['React Basics', 'Advanced JavaScript'],
      certificationsEarned: ['React Developer Certification'],
      careerPathsExplored: ['Frontend Developer']
    },
    preferences: {
      preferredIndustries: ['Technology', 'Startups'],
      workType: 'remote'
    },
    lastActive: new Date('2024-01-15'),
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15'),
    isVerified: true
  },
  {
    _id: 'user-2',
    email: 'jane.smith@example.com',
    firstName: 'Jane',
    lastName: 'Smith',
    role: 'user',
    cnic: '1234567890125',
    phone: '+923001234568',
    dateOfBirth: '1993-08-22',
    city: 'Lahore',
    country: 'Pakistan',
    education: {
      degree: 'Master of Data Science',
      institution: 'LUMS',
      graduationYear: 2019
    },
    skills: ['Python', 'Data Science', 'Machine Learning'],
    careerInterests: ['Data Science', 'AI Research'],
    experience: [
      {
        company: 'Data Analytics Corp',
        position: 'Data Scientist',
        duration: '2019-2024',
        description: 'Built ML models for business insights'
      }
    ],
    progress: {
      skillsCompleted: ['Python', 'Statistics'],
      coursesCompleted: ['Python for Data Science', 'ML Fundamentals'],
      certificationsEarned: ['Google Data Analytics Certificate'],
      careerPathsExplored: ['Data Scientist']
    },
    preferences: {
      preferredIndustries: ['Healthcare', 'Finance'],
      workType: 'hybrid'
    },
    lastActive: new Date('2024-01-14'),
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-14'),
    isVerified: true
  }
];

// Export functions to interact with shared storage
export const getAllUsers = (): SharedUser[] => {
  return sharedUsers;
};

export const getUserById = (id: string): SharedUser | undefined => {
  return sharedUsers.find(user => user._id === id);
};

export const getUserByEmail = (email: string): SharedUser | undefined => {
  return sharedUsers.find(user => user.email === email);
};

export const addUser = (user: SharedUser): void => {
  sharedUsers.push(user);
};

export const updateUser = (id: string, updates: Partial<SharedUser>): SharedUser | null => {
  const index = sharedUsers.findIndex(user => user._id === id);
  if (index === -1) return null;
  
  sharedUsers[index] = { ...sharedUsers[index], ...updates, updatedAt: new Date() };
  return sharedUsers[index];
};

export const deleteUser = (id: string): boolean => {
  const index = sharedUsers.findIndex(user => user._id === id);
  if (index === -1) return false;
  
  sharedUsers.splice(index, 1);
  return true;
};

export const searchUsers = (query: string, role?: string): SharedUser[] => {
  let filteredUsers = sharedUsers;

  // Filter by role if specified
  if (role && role !== 'all') {
    filteredUsers = filteredUsers.filter(user => user.role === role);
  }

  // Search by name or email if query provided
  if (query) {
    const searchTerm = query.toLowerCase();
    filteredUsers = filteredUsers.filter(user => 
      user.firstName.toLowerCase().includes(searchTerm) ||
      user.lastName.toLowerCase().includes(searchTerm) ||
      user.email.toLowerCase().includes(searchTerm)
    );
  }

  return filteredUsers;
};

export const clearAllUsers = (): void => {
  sharedUsers = [];
};

export { SharedUser };
