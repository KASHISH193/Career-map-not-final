export interface Hostel {
  id: string;
  name: string;
  description: string;
  images: string[];
  virtualTour?: string;
  type: 'boys' | 'girls' | 'co-ed';
  category: 'university' | 'private' | 'pg' | 'apartment';
  
  // Location Details
  location: {
    address: string;
    city: string;
    area: string;
    nearbyUniversities: NearbyUniversity[];
    coordinates: {
      lat: number;
      lng: number;
    };
    landmarks: string[];
  };
  
  // Accommodation Details
  accommodation: {
    totalRooms: number;
    capacity: number;
    currentOccupancy: number;
    roomTypes: RoomType[];
  };
  
  // Pricing
  pricing: {
    monthlyRent: number;
    securityDeposit: number;
    admissionFee: number;
    otherCharges?: OtherCharge[];
    priceIncludes: string[];
    priceExcludes: string[];
  };
  
  // Amenities & Facilities
  amenities: {
    basic: string[];
    security: string[];
    study: string[];
    recreation: string[];
    dining: string[];
    transport: string[];
  };
  
  // Rules & Policies
  rules: {
    curfewTime?: string;
    guestPolicy: string;
    smokingAllowed: boolean;
    petsAllowed: boolean;
    otherRules: string[];
  };
  
  // Management & Contact
  management: {
    ownerName: string;
    contactPerson: string;
    phone: string[];
    email: string;
    whatsapp?: string;
    officeHours: string;
    wardenName?: string;
    wardenContact?: string;
  };
  
  // Ratings & Reviews
  ratings: {
    overall: number;
    cleanliness: number;
    safety: number;
    food: number;
    management: number;
    location: number;
    facilities: number;
    totalReviews: number;
    reviews: HostelReview[];
  };
  
  // Additional Information
  established: number;
  verified: boolean;
  featured: boolean;
  lastInspection?: string;
  safetyRating: 'A' | 'B' | 'C' | 'D';
  occupancyStatus: 'available' | 'limited' | 'full' | 'waiting-list';
  bookingStatus: 'open' | 'closed' | 'by-appointment';
  
  // Special Features
  specialFeatures: string[];
  nearbyFacilities: string[];
  transportOptions: string[];
}

export interface NearbyUniversity {
  name: string;
  distance: number; // in km
  travelTime: string;
  transportMode: string[];
}

export interface RoomType {
  type: 'single' | 'double' | 'triple' | 'quad' | 'dormitory';
  description: string;
  monthlyRent: number;
  capacity: number;
  available: number;
  amenities: string[];
  images: string[];
}

export interface OtherCharge {
  name: string;
  amount: number;
  frequency: 'monthly' | 'one-time' | 'annual';
  mandatory: boolean;
}

export interface HostelReview {
  id: string;
  studentName: string;
  studentAvatar: string;
  university: string;
  rating: number;
  review: string;
  pros: string[];
  cons: string[];
  stayDuration: string;
  roomType: string;
  wouldRecommend: boolean;
  createdAt: string;
  helpful: number;
  verified: boolean;
}

export interface HostelsResponse {
  hostels: Hostel[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalHostels: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
  filters: {
    types: string[];
    cities: string[];
    universities: string[];
    categories: string[];
    occupancyStatuses: string[];
    safetyRatings: string[];
    priceRange: {
      min: number;
      max: number;
    };
  };
  stats: {
    totalHostels: number;
    averageRent: number;
    averageRating: string;
    verifiedHostels: number;
    featuredHostels: number;
  };
}

export interface HostelDetailResponse {
  hostel: Hostel;
  similarHostels: Hostel[];
}

export interface HostelComparison {
  hostels: Hostel[];
  comparisonDate: string;
}

export interface HostelFilters {
  type?: 'boys' | 'girls' | 'co-ed';
  city?: string;
  university?: string;
  category?: 'university' | 'private' | 'pg' | 'apartment';
  minPrice?: number;
  maxPrice?: number;
  occupancyStatus?: 'available' | 'limited' | 'full' | 'waiting-list';
  safetyRating?: 'A' | 'B' | 'C' | 'D';
  minRating?: number;
  amenities?: string[];
  page?: number;
  limit?: number;
  sortBy?: 'rating' | 'price-low' | 'price-high' | 'distance' | 'availability';
  search?: string;
}
