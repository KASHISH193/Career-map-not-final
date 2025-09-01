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

export interface Program {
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

export interface Scholarship {
  name: string;
  type: 'merit' | 'need' | 'sports' | 'other';
  amount: string;
  eligibility: string;
}

export interface Review {
  id: string;
  studentName: string;
  program: string;
  year: number;
  rating: number;
  comment: string;
  date: string;
}

export interface UniversitiesResponse {
  universities: University[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalUniversities: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
  filters: {
    cities: string[];
    types: string[];
    fields: string[];
  };
}

export interface UniversityFilters {
  city?: string;
  type?: 'public' | 'private';
  field?: string;
  minFee?: number;
  maxFee?: number;
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: 'ranking' | 'rating' | 'name' | 'established';
}
