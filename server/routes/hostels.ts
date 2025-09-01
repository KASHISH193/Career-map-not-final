import { RequestHandler } from "express";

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

export interface HostelComparison {
  hostels: Hostel[];
  comparisonDate: string;
}

export const hostels: Hostel[] = [
  {
    id: "hostel-1",
    name: "NUST Elite Boys Hostel",
    description: "Premium hostel facility specifically designed for NUST students. Located within walking distance of the main campus with modern amenities and 24/7 security.",
    images: [
      "/hostels/nust-elite-exterior.jpg",
      "/hostels/nust-elite-room.jpg", 
      "/hostels/nust-elite-common.jpg",
      "/hostels/nust-elite-dining.jpg",
      "/hostels/nust-elite-study.jpg"
    ],
    virtualTour: "https://virtual-tour.example.com/nust-elite",
    type: "boys",
    category: "private",
    
    location: {
      address: "Street 5, H-12 Sector, Near NUST Main Gate",
      city: "Islamabad",
      area: "H-12",
      nearbyUniversities: [
        {
          name: "NUST",
          distance: 0.5,
          travelTime: "5 minutes",
          transportMode: ["walking", "bicycle"]
        },
        {
          name: "COMSATS Islamabad",
          distance: 3.2,
          travelTime: "15 minutes",
          transportMode: ["bus", "rickshaw"]
        }
      ],
      coordinates: {
        lat: 33.6412,
        lng: 72.9977
      },
      landmarks: ["NUST Main Gate", "Centaurus Mall", "F-9 Park", "Blue Area"]
    },
    
    accommodation: {
      totalRooms: 80,
      capacity: 160,
      currentOccupancy: 145,
      roomTypes: [
        {
          type: "single",
          description: "Spacious single occupancy room with attached bathroom, study desk, and wardrobe",
          monthlyRent: 25000,
          capacity: 1,
          available: 5,
          amenities: ["AC", "Wi-Fi", "Study Table", "Wardrobe", "Attached Bathroom", "Mini Fridge"],
          images: ["/hostels/nust-single-room.jpg"]
        },
        {
          type: "double",
          description: "Comfortable twin sharing room with modern facilities and ample space",
          monthlyRent: 18000,
          capacity: 2,
          available: 8,
          amenities: ["AC", "Wi-Fi", "Study Tables", "Wardrobes", "Attached Bathroom"],
          images: ["/hostels/nust-double-room.jpg"]
        }
      ]
    },
    
    pricing: {
      monthlyRent: 18000,
      securityDeposit: 36000,
      admissionFee: 5000,
      otherCharges: [
        { name: "Electricity", amount: 3000, frequency: "monthly", mandatory: true },
        { name: "Laundry", amount: 2000, frequency: "monthly", mandatory: false },
        { name: "Cleaning Service", amount: 1500, frequency: "monthly", mandatory: true }
      ],
      priceIncludes: ["Water", "Gas", "Security", "Maintenance", "Common Area Cleaning"],
      priceExcludes: ["Electricity", "Food", "Personal Laundry", "Internet (Premium)"]
    },
    
    amenities: {
      basic: ["24/7 Electricity", "Water Supply", "Gas Connection", "Wi-Fi", "Backup Generator"],
      security: ["24/7 Security Guards", "CCTV Surveillance", "Biometric Access", "Visitor Registration", "Night Security"],
      study: ["Study Halls", "Library", "Quiet Zones", "High-Speed Internet", "Printing Services"],
      recreation: ["Common Room", "TV Lounge", "Indoor Games", "Gym", "Rooftop Area"],
      dining: ["Mess Facility", "Kitchen Access", "Dining Hall", "Clean Drinking Water", "Refrigerator"],
      transport: ["University Shuttle", "Bus Stop Nearby", "Rickshaw Stand", "Parking Space"]
    },
    
    rules: {
      curfewTime: "11:00 PM",
      guestPolicy: "Visitors allowed till 8:00 PM with prior permission",
      smokingAllowed: false,
      petsAllowed: false,
      otherRules: [
        "No loud music after 10 PM",
        "Keep rooms clean and tidy",
        "Respect other residents",
        "No alcohol or drugs",
        "Mandatory attendance at hostel meetings"
      ]
    },
    
    management: {
      ownerName: "Ahmed Khan",
      contactPerson: "Manager Ali Raza",
      phone: ["+92-51-2345678", "+92-300-1234567"],
      email: "info@nustelitehostel.com",
      whatsapp: "+92-300-1234567",
      officeHours: "8:00 AM - 10:00 PM",
      wardenName: "Usman Sheikh",
      wardenContact: "+92-321-9876543"
    },
    
    ratings: {
      overall: 4.6,
      cleanliness: 4.5,
      safety: 4.8,
      food: 4.2,
      management: 4.7,
      location: 4.9,
      facilities: 4.4,
      totalReviews: 87,
      reviews: [
        {
          id: "review-1",
          studentName: "Hassan Ali",
          studentAvatar: "/avatars/hassan-ali.jpg",
          university: "NUST",
          rating: 5,
          review: "Excellent hostel with all modern facilities. Very close to NUST campus and management is very cooperative. Highly recommended for NUST students.",
          pros: ["Great location", "Clean rooms", "Good security", "Helpful management"],
          cons: ["Slightly expensive", "Strict curfew"],
          stayDuration: "2 years",
          roomType: "double",
          wouldRecommend: true,
          createdAt: "2024-01-15T10:30:00Z",
          helpful: 23,
          verified: true
        }
      ]
    },
    
    established: 2018,
    verified: true,
    featured: true,
    lastInspection: "2024-01-10",
    safetyRating: "A",
    occupancyStatus: "limited",
    bookingStatus: "open",
    
    specialFeatures: [
      "Solar Power System",
      "Rooftop Garden",
      "Study Pods",
      "Smart Card Access",
      "CCTV in Common Areas"
    ],
    nearbyFacilities: [
      "Medical Store",
      "ATM",
      "Grocery Store",
      "Restaurant",
      "Stationery Shop",
      "Gym"
    ],
    transportOptions: [
      "University Shuttle (Free)",
      "Metro Bus",
      "Ride-hailing Services",
      "Public Bus"
    ]
  },
  {
    id: "hostel-2",
    name: "LUMS Girls Residence Hall",
    description: "Safe and comfortable accommodation for female students near LUMS campus. Features modern amenities, study spaces, and excellent security measures.",
    images: [
      "/hostels/lums-girls-exterior.jpg",
      "/hostels/lums-girls-room.jpg",
      "/hostels/lums-girls-lobby.jpg"
    ],
    type: "girls",
    category: "university",
    
    location: {
      address: "Opposite LUMS Main Campus, DHA Phase 5",
      city: "Lahore",
      area: "DHA Phase 5",
      nearbyUniversities: [
        {
          name: "LUMS",
          distance: 0.3,
          travelTime: "3 minutes",
          transportMode: ["walking"]
        },
        {
          name: "University of Central Punjab",
          distance: 5.5,
          travelTime: "20 minutes",
          transportMode: ["bus", "car"]
        }
      ],
      coordinates: {
        lat: 31.4697,
        lng: 74.4194
      },
      landmarks: ["LUMS Campus", "DHA Sports Club", "Packages Mall", "Fortress Stadium"]
    },
    
    accommodation: {
      totalRooms: 120,
      capacity: 240,
      currentOccupancy: 220,
      roomTypes: [
        {
          type: "single",
          description: "Premium single room with modern furnishing and private bathroom",
          monthlyRent: 28000,
          capacity: 1,
          available: 3,
          amenities: ["AC", "Wi-Fi", "Study Desk", "Wardrobe", "Mini Fridge", "Attached Bathroom"],
          images: ["/hostels/lums-single.jpg"]
        },
        {
          type: "double",
          description: "Well-appointed double occupancy room with shared bathroom",
          monthlyRent: 20000,
          capacity: 2,
          available: 12,
          amenities: ["AC", "Wi-Fi", "Study Desks", "Wardrobes", "Shared Bathroom"],
          images: ["/hostels/lums-double.jpg"]
        }
      ]
    },
    
    pricing: {
      monthlyRent: 20000,
      securityDeposit: 40000,
      admissionFee: 8000,
      otherCharges: [
        { name: "Utilities", amount: 4000, frequency: "monthly", mandatory: true },
        { name: "Meal Plan", amount: 12000, frequency: "monthly", mandatory: false }
      ],
      priceIncludes: ["Security", "Maintenance", "Basic Internet", "Common Area Usage"],
      priceExcludes: ["Electricity", "Meals", "Premium Internet", "Laundry"]
    },
    
    amenities: {
      basic: ["24/7 Power", "Water Supply", "High-Speed Wi-Fi", "Backup Power"],
      security: ["24/7 Female Security", "CCTV Coverage", "Secure Entry", "Night Patrol"],
      study: ["Study Rooms", "Computer Lab", "Library", "Group Study Areas"],
      recreation: ["Common Lounge", "TV Room", "Indoor Games", "Reading Room"],
      dining: ["Mess Hall", "Kitchen Facility", "Dining Area", "Snack Counter"],
      transport: ["Campus Shuttle", "Pick & Drop Service", "Nearby Bus Stop"]
    },
    
    rules: {
      curfewTime: "10:30 PM",
      guestPolicy: "Female visitors only, allowed till 7:00 PM",
      smokingAllowed: false,
      petsAllowed: false,
      otherRules: [
        "Maintain silence after 10 PM",
        "No male visitors in residential areas",
        "Compulsory participation in safety drills",
        "Weekly room inspection"
      ]
    },
    
    management: {
      ownerName: "Mrs. Fatima Sheikh",
      contactPerson: "Supervisor Sarah Ahmad",
      phone: ["+92-42-3567890", "+92-321-7654321"],
      email: "residence@lums.edu.pk",
      whatsapp: "+92-321-7654321",
      officeHours: "8:00 AM - 9:00 PM",
      wardenName: "Mrs. Ayesha Khan",
      wardenContact: "+92-300-9876543"
    },
    
    ratings: {
      overall: 4.8,
      cleanliness: 4.9,
      safety: 4.9,
      food: 4.3,
      management: 4.7,
      location: 4.8,
      facilities: 4.6,
      totalReviews: 134,
      reviews: [
        {
          id: "review-2",
          studentName: "Ayesha Rahman",
          studentAvatar: "/avatars/ayesha-rahman.jpg",
          university: "LUMS",
          rating: 5,
          review: "Amazing hostel with top-notch security and facilities. Perfect for female students. The management is very caring and responsive.",
          pros: ["Excellent security", "Clean environment", "Good food", "Caring staff"],
          cons: ["Expensive", "Strict timings"],
          stayDuration: "3 years",
          roomType: "single",
          wouldRecommend: true,
          createdAt: "2024-01-20T14:20:00Z",
          helpful: 41,
          verified: true
        }
      ]
    },
    
    established: 2015,
    verified: true,
    featured: true,
    lastInspection: "2024-01-08",
    safetyRating: "A",
    occupancyStatus: "limited",
    bookingStatus: "open",
    
    specialFeatures: [
      "Female-only Environment",
      "Prayer Room",
      "Beauty Salon",
      "Health Clinic",
      "Counseling Services"
    ],
    nearbyFacilities: [
      "Medical Center",
      "Shopping Mall",
      "Banks & ATMs",
      "Restaurants",
      "Beauty Parlors"
    ],
    transportOptions: [
      "LUMS Shuttle",
      "Private Cabs",
      "Public Transport"
    ]
  },
  {
    id: "hostel-3",
    name: "AKU Medical Students Lodge",
    description: "Specialized accommodation for medical students with study-focused environment and proximity to Aga Khan University Hospital.",
    images: [
      "/hostels/aku-lodge-exterior.jpg",
      "/hostels/aku-lodge-study.jpg",
      "/hostels/aku-lodge-room.jpg"
    ],
    type: "co-ed",
    category: "university",
    
    location: {
      address: "Stadium Road, Near AKU Hospital",
      city: "Karachi",
      area: "Stadium Road",
      nearbyUniversities: [
        {
          name: "Aga Khan University",
          distance: 0.2,
          travelTime: "2 minutes",
          transportMode: ["walking"]
        },
        {
          name: "Dow University of Health Sciences",
          distance: 8.5,
          travelTime: "25 minutes",
          transportMode: ["bus", "rickshaw"]
        }
      ],
      coordinates: {
        lat: 24.8928,
        lng: 67.0756
      },
      landmarks: ["AKU Hospital", "National Stadium", "Kala Pul", "Nursery"]
    },
    
    accommodation: {
      totalRooms: 60,
      capacity: 180,
      currentOccupancy: 165,
      roomTypes: [
        {
          type: "single",
          description: "Study-optimized single room for medical students",
          monthlyRent: 22000,
          capacity: 1,
          available: 2,
          amenities: ["AC", "Study Lamp", "Medical Reference Books", "Anatomy Charts"],
          images: ["/hostels/aku-single.jpg"]
        },
        {
          type: "triple",
          description: "Budget-friendly triple sharing with study focus",
          monthlyRent: 12000,
          capacity: 3,
          available: 15,
          amenities: ["Fan", "Study Tables", "Shared Bookshelf", "Common Bathroom"],
          images: ["/hostels/aku-triple.jpg"]
        }
      ]
    },
    
    pricing: {
      monthlyRent: 12000,
      securityDeposit: 24000,
      admissionFee: 3000,
      otherCharges: [
        { name: "Medical Library Access", amount: 1000, frequency: "monthly", mandatory: false },
        { name: "Study Material", amount: 2000, frequency: "monthly", mandatory: false }
      ],
      priceIncludes: ["Basic Utilities", "Security", "Study Resources"],
      priceExcludes: ["Food", "Laundry", "Personal Expenses"]
    },
    
    amenities: {
      basic: ["Power Backup", "Water", "Internet", "Study Lighting"],
      security: ["Security Guards", "ID Card Access", "Visitor Log"],
      study: ["24/7 Study Hall", "Medical Library", "Anatomy Lab Access", "Group Study Rooms"],
      recreation: ["Common Room", "Indoor Games", "Prayer Area"],
      dining: ["Basic Kitchen", "Dining Hall", "Vending Machines"],
      transport: ["Hospital Shuttle", "Public Transport Access"]
    },
    
    rules: {
      curfewTime: "12:00 AM",
      guestPolicy: "Study partners welcome with registration",
      smokingAllowed: false,
      petsAllowed: false,
      otherRules: [
        "Quiet hours from 10 PM to 6 AM",
        "No overnight guests",
        "Mandatory cleanliness standards",
        "Medical ethics code applies"
      ]
    },
    
    management: {
      ownerName: "Dr. Ibrahim Ali",
      contactPerson: "Hostel Administrator",
      phone: ["+92-21-3493-0051"],
      email: "hostel@aku.edu",
      officeHours: "24/7",
      wardenName: "Dr. Maria Khan",
      wardenContact: "+92-300-1122334"
    },
    
    ratings: {
      overall: 4.4,
      cleanliness: 4.2,
      safety: 4.6,
      food: 3.8,
      management: 4.5,
      location: 4.9,
      facilities: 4.3,
      totalReviews: 76,
      reviews: [
        {
          id: "review-3",
          studentName: "Dr. Zain Ahmad",
          studentAvatar: "/avatars/zain-ahmad.jpg",
          university: "Aga Khan University",
          rating: 4,
          review: "Great location for medical students. The study environment is excellent and being close to the hospital is very convenient for clinical rotations.",
          pros: ["Perfect location", "Study-focused", "Medical resources", "Affordable"],
          cons: ["Basic facilities", "Limited food options", "Old building"],
          stayDuration: "4 years",
          roomType: "triple",
          wouldRecommend: true,
          createdAt: "2024-01-12T09:15:00Z",
          helpful: 18,
          verified: true
        }
      ]
    },
    
    established: 2010,
    verified: true,
    featured: false,
    lastInspection: "2023-12-15",
    safetyRating: "B",
    occupancyStatus: "limited",
    bookingStatus: "open",
    
    specialFeatures: [
      "Medical Study Resources",
      "Anatomy Models",
      "Clinical Skills Lab",
      "Research Areas"
    ],
    nearbyFacilities: [
      "AKU Hospital",
      "Medical Stores",
      "Pathology Labs",
      "Medical Equipment Shops"
    ],
    transportOptions: [
      "University Transport",
      "Hospital Shuttle",
      "Public Bus",
      "Rickshaw"
    ]
  },
  {
    id: "hostel-4",
    name: "UET Executive Boys Hostel",
    description: "Modern hostel facility for engineering students with technical workshops and project spaces near UET Lahore campus.",
    images: [
      "/hostels/uet-executive.jpg",
      "/hostels/uet-workshop.jpg",
      "/hostels/uet-room.jpg"
    ],
    type: "boys",
    category: "private",
    
    location: {
      address: "GT Road, Near UET Main Campus",
      city: "Lahore",
      area: "GT Road",
      nearbyUniversities: [
        {
          name: "UET Lahore",
          distance: 0.4,
          travelTime: "5 minutes",
          transportMode: ["walking", "bicycle"]
        },
        {
          name: "Punjab University",
          distance: 12.8,
          travelTime: "35 minutes",
          transportMode: ["bus", "metro"]
        }
      ],
      coordinates: {
        lat: 31.5777,
        lng: 74.3571
      },
      landmarks: ["UET Main Gate", "Shalimar Gardens", "GT Road", "Railway Station"]
    },
    
    accommodation: {
      totalRooms: 100,
      capacity: 300,
      currentOccupancy: 280,
      roomTypes: [
        {
          type: "double",
          description: "Engineering student optimized double room with tech facilities",
          monthlyRent: 15000,
          capacity: 2,
          available: 20,
          amenities: ["Wi-Fi", "Study Desks", "Tool Storage", "Technical Drawing Board"],
          images: ["/hostels/uet-double.jpg"]
        },
        {
          type: "quad",
          description: "Budget-friendly quad sharing for engineering students",
          monthlyRent: 8000,
          capacity: 4,
          available: 5,
          amenities: ["Basic Furniture", "Study Area", "Shared Facilities"],
          images: ["/hostels/uet-quad.jpg"]
        }
      ]
    },
    
    pricing: {
      monthlyRent: 8000,
      securityDeposit: 16000,
      admissionFee: 2500,
      otherCharges: [
        { name: "Workshop Access", amount: 1500, frequency: "monthly", mandatory: false },
        { name: "Technical Support", amount: 1000, frequency: "monthly", mandatory: false }
      ],
      priceIncludes: ["Basic Utilities", "Security", "Internet"],
      priceExcludes: ["Food", "Laundry", "Workshop Materials"]
    },
    
    amenities: {
      basic: ["Electricity", "Water", "Internet", "Backup Power"],
      security: ["Security Guards", "CCTV", "Access Control"],
      study: ["Study Halls", "Project Rooms", "Computer Lab", "Technical Library"],
      recreation: ["Sports Area", "Common Room", "Games"],
      dining: ["Mess", "Kitchen", "Canteen"],
      transport: ["University Shuttle", "Bus Service"]
    },
    
    rules: {
      curfewTime: "11:30 PM",
      guestPolicy: "Day visitors allowed with permission",
      smokingAllowed: false,
      petsAllowed: false,
      otherRules: [
        "Workshop safety rules apply",
        "No loud machinery after 9 PM",
        "Keep technical areas clean",
        "Respect study hours"
      ]
    },
    
    management: {
      ownerName: "Engineer Tariq Mahmood",
      contactPerson: "Facility Manager",
      phone: ["+92-42-9902-9202"],
      email: "executive@uet.edu.pk",
      officeHours: "7:00 AM - 11:00 PM",
      wardenName: "Eng. Rashid Ali",
      wardenContact: "+92-321-4567890"
    },
    
    ratings: {
      overall: 4.1,
      cleanliness: 3.9,
      safety: 4.3,
      food: 3.6,
      management: 4.2,
      location: 4.4,
      facilities: 4.0,
      totalReviews: 52,
      reviews: [
        {
          id: "review-4",
          studentName: "Ahmad Hassan",
          studentAvatar: "/avatars/ahmad-hassan.jpg",
          university: "UET Lahore",
          rating: 4,
          review: "Good hostel for engineering students. The workshop facilities are helpful for projects. Location is perfect and rates are reasonable.",
          pros: ["Affordable", "Good location", "Technical facilities", "Engineering focus"],
          cons: ["Basic amenities", "Food quality", "Crowded rooms"],
          stayDuration: "2 years",
          roomType: "quad",
          wouldRecommend: true,
          createdAt: "2024-01-18T16:45:00Z",
          helpful: 12,
          verified: true
        }
      ]
    },
    
    established: 2012,
    verified: true,
    featured: false,
    lastInspection: "2023-11-20",
    safetyRating: "B",
    occupancyStatus: "limited",
    bookingStatus: "open",
    
    specialFeatures: [
      "Technical Workshop",
      "Project Development Rooms",
      "CAD Lab Access",
      "Engineering Library"
    ],
    nearbyFacilities: [
      "Engineering Shops",
      "Hardware Stores",
      "Printing Services",
      "Technical Bookshops"
    ],
    transportOptions: [
      "University Bus",
      "Public Transport",
      "Metro Bus",
      "Rickshaw Service"
    ]
  },
  {
    id: "hostel-5",
    name: "Karachi University Girls Hostel",
    description: "Budget-friendly accommodation for female students with basic amenities and good security near University of Karachi.",
    images: [
      "/hostels/ku-girls.jpg",
      "/hostels/ku-common.jpg",
      "/hostels/ku-dining.jpg"
    ],
    type: "girls",
    category: "university",
    
    location: {
      address: "University Road, Main Campus KU",
      city: "Karachi",
      area: "University Road",
      nearbyUniversities: [
        {
          name: "University of Karachi",
          distance: 0.1,
          travelTime: "1 minute",
          transportMode: ["walking"]
        },
        {
          name: "NED University",
          distance: 15.2,
          travelTime: "45 minutes",
          transportMode: ["bus", "car"]
        }
      ],
      coordinates: {
        lat: 24.9426,
        lng: 67.1329
      },
      landmarks: ["KU Main Campus", "Maskan Chowrangi", "Safari Park", "Two Talwar"]
    },
    
    accommodation: {
      totalRooms: 150,
      capacity: 600,
      currentOccupancy: 580,
      roomTypes: [
        {
          type: "double",
          description: "Standard double occupancy room with basic facilities",
          monthlyRent: 6000,
          capacity: 2,
          available: 40,
          amenities: ["Fans", "Study Tables", "Wardrobes", "Shared Bathroom"],
          images: ["/hostels/ku-double.jpg"]
        },
        {
          type: "quad",
          description: "Economic quad sharing room for budget students",
          monthlyRent: 3500,
          capacity: 4,
          available: 5,
          amenities: ["Basic Furniture", "Shared Facilities", "Study Space"],
          images: ["/hostels/ku-quad.jpg"]
        }
      ]
    },
    
    pricing: {
      monthlyRent: 3500,
      securityDeposit: 7000,
      admissionFee: 1000,
      otherCharges: [
        { name: "Maintenance", amount: 500, frequency: "monthly", mandatory: true }
      ],
      priceIncludes: ["Basic Utilities", "Security", "Maintenance"],
      priceExcludes: ["Food", "Laundry", "Personal Items"]
    },
    
    amenities: {
      basic: ["Electricity", "Water Supply", "Basic Internet"],
      security: ["Female Security Guards", "Entry Control", "Night Watch"],
      study: ["Common Study Room", "Library Access", "Reading Areas"],
      recreation: ["TV Lounge", "Common Areas", "Prayer Room"],
      dining: ["Mess Facility", "Kitchen Access", "Dining Hall"],
      transport: ["University Transport", "Bus Service"]
    },
    
    rules: {
      curfewTime: "9:00 PM",
      guestPolicy: "Female visitors only, day time with permission",
      smokingAllowed: false,
      petsAllowed: false,
      otherRules: [
        "Maintain discipline and decorum",
        "No noise after 9 PM",
        "Regular room cleaning required",
        "Participate in hostel activities"
      ]
    },
    
    management: {
      ownerName: "University Administration",
      contactPerson: "Hostel Supervisor",
      phone: ["+92-21-9926-1300"],
      email: "hostel@uok.edu.pk",
      officeHours: "8:00 AM - 8:00 PM",
      wardenName: "Mrs. Rubina Shah",
      wardenContact: "+92-300-2233445"
    },
    
    ratings: {
      overall: 3.6,
      cleanliness: 3.4,
      safety: 4.1,
      food: 3.2,
      management: 3.7,
      location: 4.2,
      facilities: 3.3,
      totalReviews: 89,
      reviews: [
        {
          id: "review-5",
          studentName: "Fatima Ali",
          studentAvatar: "/avatars/fatima-ali.jpg",
          university: "University of Karachi",
          rating: 4,
          review: "Very affordable option for students from modest backgrounds. The location is perfect as it's right on campus. Basic facilities but good for budget students.",
          pros: ["Very affordable", "On campus", "Safe environment", "Good management"],
          cons: ["Basic facilities", "Crowded rooms", "Limited amenities", "Early curfew"],
          stayDuration: "1 year",
          roomType: "quad",
          wouldRecommend: true,
          createdAt: "2024-01-14T11:30:00Z",
          helpful: 15,
          verified: true
        }
      ]
    },
    
    established: 1995,
    verified: true,
    featured: false,
    lastInspection: "2023-10-25",
    safetyRating: "B",
    occupancyStatus: "full",
    bookingStatus: "closed",
    
    specialFeatures: [
      "On-Campus Location",
      "Budget-Friendly",
      "Traditional Environment",
      "Cultural Activities"
    ],
    nearbyFacilities: [
      "University Library",
      "Medical Center",
      "Bank Branch",
      "Grocery Stores"
    ],
    transportOptions: [
      "University Shuttle",
      "Public Bus",
      "Student Transport"
    ]
  },
  {
    id: "hostel-6",
    name: "International Student Village - Islamabad",
    description: "Premium co-educational hostel for international and local students with modern amenities and multicultural environment.",
    images: [
      "/hostels/isv-exterior.jpg",
      "/hostels/isv-lobby.jpg",
      "/hostels/isv-room.jpg",
      "/hostels/isv-facilities.jpg"
    ],
    type: "co-ed",
    category: "private",
    
    location: {
      address: "F-8 Markaz, Near Multiple Universities",
      city: "Islamabad",
      area: "F-8",
      nearbyUniversities: [
        {
          name: "NUST",
          distance: 8.5,
          travelTime: "20 minutes",
          transportMode: ["shuttle", "car"]
        },
        {
          name: "COMSATS",
          distance: 5.2,
          travelTime: "15 minutes",
          transportMode: ["shuttle", "bus"]
        },
        {
          name: "International Islamic University",
          distance: 12.0,
          travelTime: "30 minutes",
          transportMode: ["shuttle", "metro"]
        }
      ],
      coordinates: {
        lat: 33.7077,
        lng: 73.0563
      },
      landmarks: ["F-8 Markaz", "Centaurus Mall", "Faisal Mosque", "Diplomatic Enclave"]
    },
    
    accommodation: {
      totalRooms: 200,
      capacity: 400,
      currentOccupancy: 375,
      roomTypes: [
        {
          type: "single",
          description: "Premium single studio apartment with kitchenette",
          monthlyRent: 35000,
          capacity: 1,
          available: 10,
          amenities: ["AC", "Kitchenette", "Private Bathroom", "Balcony", "High-Speed Wi-Fi"],
          images: ["/hostels/isv-studio.jpg"]
        },
        {
          type: "double",
          description: "Modern double room with shared common area",
          monthlyRent: 25000,
          capacity: 2,
          available: 15,
          amenities: ["AC", "Wi-Fi", "Study Areas", "Shared Kitchen", "Lounge Access"],
          images: ["/hostels/isv-double.jpg"]
        }
      ]
    },
    
    pricing: {
      monthlyRent: 25000,
      securityDeposit: 50000,
      admissionFee: 10000,
      otherCharges: [
        { name: "All Utilities", amount: 5000, frequency: "monthly", mandatory: true },
        { name: "Meal Plan", amount: 15000, frequency: "monthly", mandatory: false },
        { name: "Laundry Service", amount: 3000, frequency: "monthly", mandatory: false }
      ],
      priceIncludes: ["High-Speed Internet", "Security", "Maintenance", "Common Area Access"],
      priceExcludes: ["Food", "Personal Laundry", "Transportation", "Personal Items"]
    },
    
    amenities: {
      basic: ["24/7 Power", "High-Speed Internet", "Water", "AC", "Heating"],
      security: ["24/7 Security", "CCTV", "Biometric Access", "Security App"],
      study: ["Study Lounges", "Computer Lab", "Conference Rooms", "Quiet Zones"],
      recreation: ["Gym", "Swimming Pool", "Game Room", "Rooftop Terrace", "Cinema Room"],
      dining: ["Restaurant", "Cafe", "Community Kitchen", "BBQ Area"],
      transport: ["Shuttle Service", "Parking", "Car Rental", "Taxi Service"]
    },
    
    rules: {
      guestPolicy: "Guests welcome with registration, overnight stays with approval",
      smokingAllowed: true,
      petsAllowed: false,
      otherRules: [
        "Respect cultural diversity",
        "Maintain common areas",
        "No excessive noise after 11 PM",
        "Follow international student guidelines"
      ]
    },
    
    management: {
      ownerName: "ISV Group",
      contactPerson: "Community Manager Sarah Johnson",
      phone: ["+92-51-8765432", "+92-300-9988776"],
      email: "info@isvpakistan.com",
      whatsapp: "+92-300-9988776",
      officeHours: "24/7",
      wardenName: "Multi-Cultural Team",
      wardenContact: "+92-321-1122334"
    },
    
    ratings: {
      overall: 4.7,
      cleanliness: 4.8,
      safety: 4.9,
      food: 4.5,
      management: 4.6,
      location: 4.4,
      facilities: 4.8,
      totalReviews: 156,
      reviews: [
        {
          id: "review-6",
          studentName: "International Student",
          studentAvatar: "/avatars/international-student.jpg",
          university: "NUST",
          rating: 5,
          review: "Outstanding facility with world-class amenities. Perfect for international students. The multicultural environment and modern facilities make it feel like home.",
          pros: ["Modern facilities", "Great community", "Excellent security", "International environment"],
          cons: ["Expensive", "Distance from some universities"],
          stayDuration: "1 year",
          roomType: "single",
          wouldRecommend: true,
          createdAt: "2024-01-22T13:15:00Z",
          helpful: 34,
          verified: true
        }
      ]
    },
    
    established: 2020,
    verified: true,
    featured: true,
    lastInspection: "2024-01-05",
    safetyRating: "A",
    occupancyStatus: "limited",
    bookingStatus: "open",
    
    specialFeatures: [
      "International Community",
      "Smart Room Technology",
      "Cultural Events",
      "Language Exchange Programs",
      "Career Services"
    ],
    nearbyFacilities: [
      "Shopping Malls",
      "International Restaurants",
      "Embassy Area",
      "Medical Centers",
      "Banks & ATMs"
    ],
    transportOptions: [
      "Private Shuttle Service",
      "Metro Bus",
      "Ride-hailing Apps",
      "Car Rental Services"
    ]
  }
];

export const getHostels: RequestHandler = (req, res) => {
  const { 
    type,
    city,
    university,
    category,
    minPrice,
    maxPrice,
    occupancyStatus,
    safetyRating,
    minRating,
    amenities,
    page = 1,
    limit = 12,
    sortBy = 'rating',
    search
  } = req.query;

  let filteredHostels = [...hostels];

  // Apply filters
  if (type && type !== 'all') {
    filteredHostels = filteredHostels.filter(hostel => hostel.type === type);
  }

  if (city && city !== 'all') {
    filteredHostels = filteredHostels.filter(hostel => 
      hostel.location.city.toLowerCase() === (city as string).toLowerCase()
    );
  }

  if (university && university !== 'all') {
    filteredHostels = filteredHostels.filter(hostel =>
      hostel.location.nearbyUniversities.some(uni => 
        uni.name.toLowerCase().includes((university as string).toLowerCase())
      )
    );
  }

  if (category && category !== 'all') {
    filteredHostels = filteredHostels.filter(hostel => hostel.category === category);
  }

  if (occupancyStatus && occupancyStatus !== 'all') {
    filteredHostels = filteredHostels.filter(hostel => hostel.occupancyStatus === occupancyStatus);
  }

  if (safetyRating && safetyRating !== 'all') {
    filteredHostels = filteredHostels.filter(hostel => hostel.safetyRating === safetyRating);
  }

  if (minRating) {
    filteredHostels = filteredHostels.filter(hostel => 
      hostel.ratings.overall >= parseFloat(minRating as string)
    );
  }

  if (minPrice || maxPrice) {
    const min = minPrice ? parseInt(minPrice as string) : 0;
    const max = maxPrice ? parseInt(maxPrice as string) : Infinity;
    filteredHostels = filteredHostels.filter(hostel => {
      const basePrice = hostel.pricing.monthlyRent;
      return basePrice >= min && basePrice <= max;
    });
  }

  if (search) {
    const searchTerm = (search as string).toLowerCase();
    filteredHostels = filteredHostels.filter(hostel =>
      hostel.name.toLowerCase().includes(searchTerm) ||
      hostel.description.toLowerCase().includes(searchTerm) ||
      hostel.location.area.toLowerCase().includes(searchTerm) ||
      hostel.location.nearbyUniversities.some(uni => 
        uni.name.toLowerCase().includes(searchTerm)
      )
    );
  }

  // Apply sorting
  if (sortBy === 'rating') {
    filteredHostels.sort((a, b) => b.ratings.overall - a.ratings.overall);
  } else if (sortBy === 'price-low') {
    filteredHostels.sort((a, b) => a.pricing.monthlyRent - b.pricing.monthlyRent);
  } else if (sortBy === 'price-high') {
    filteredHostels.sort((a, b) => b.pricing.monthlyRent - a.pricing.monthlyRent);
  } else if (sortBy === 'distance') {
    // Sort by average distance to universities
    filteredHostels.sort((a, b) => {
      const avgDistA = a.location.nearbyUniversities.reduce((sum, uni) => sum + uni.distance, 0) / a.location.nearbyUniversities.length;
      const avgDistB = b.location.nearbyUniversities.reduce((sum, uni) => sum + uni.distance, 0) / b.location.nearbyUniversities.length;
      return avgDistA - avgDistB;
    });
  } else if (sortBy === 'availability') {
    filteredHostels.sort((a, b) => {
      const availabilityOrder = { 'available': 0, 'limited': 1, 'full': 2, 'waiting-list': 3 };
      return availabilityOrder[a.occupancyStatus] - availabilityOrder[b.occupancyStatus];
    });
  }

  // Apply pagination
  const pageNum = parseInt(page as string);
  const limitNum = parseInt(limit as string);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  
  const paginatedHostels = filteredHostels.slice(startIndex, endIndex);
  
  res.json({
    hostels: paginatedHostels,
    pagination: {
      currentPage: pageNum,
      totalPages: Math.ceil(filteredHostels.length / limitNum),
      totalHostels: filteredHostels.length,
      hasNextPage: endIndex < filteredHostels.length,
      hasPrevPage: pageNum > 1
    },
    filters: {
      types: ['boys', 'girls', 'co-ed'],
      cities: [...new Set(hostels.map(h => h.location.city))],
      universities: [...new Set(hostels.flatMap(h => h.location.nearbyUniversities.map(u => u.name)))],
      categories: ['university', 'private', 'pg', 'apartment'],
      occupancyStatuses: ['available', 'limited', 'full', 'waiting-list'],
      safetyRatings: ['A', 'B', 'C', 'D'],
      priceRange: {
        min: Math.min(...hostels.map(h => h.pricing.monthlyRent)),
        max: Math.max(...hostels.map(h => h.pricing.monthlyRent))
      }
    },
    stats: {
      totalHostels: hostels.length,
      averageRent: Math.round(hostels.reduce((sum, h) => sum + h.pricing.monthlyRent, 0) / hostels.length),
      averageRating: (hostels.reduce((sum, h) => sum + h.ratings.overall, 0) / hostels.length).toFixed(1),
      verifiedHostels: hostels.filter(h => h.verified).length,
      featuredHostels: hostels.filter(h => h.featured).length
    }
  });
};

export const getHostelById: RequestHandler = (req, res) => {
  const { id } = req.params;
  const hostel = hostels.find(h => h.id === id);
  
  if (!hostel) {
    return res.status(404).json({ error: 'Hostel not found' });
  }

  // Get similar hostels (same city, different hostel)
  const similarHostels = hostels
    .filter(h => 
      h.location.city === hostel.location.city && 
      h.id !== hostel.id &&
      h.type === hostel.type
    )
    .slice(0, 4);
  
  res.json({
    hostel,
    similarHostels
  });
};

export const compareHostels: RequestHandler = (req, res) => {
  const { hostelIds } = req.query;

  if (!hostelIds) {
    return res.status(400).json({ error: 'Hostel IDs required' });
  }

  const ids = (hostelIds as string).split(',');
  const compareHostels = hostels.filter(h => ids.includes(h.id));

  if (compareHostels.length === 0) {
    return res.status(404).json({ error: 'No hostels found' });
  }

  res.json({
    hostels: compareHostels,
    comparisonDate: new Date().toISOString()
  });
};

// Admin CRUD (in-memory)
export const createHostel: RequestHandler = (req, res) => {
  try {
    const body = req.body as Partial<Hostel> & { city?: string; area?: string; type?: Hostel['type'] };
    const name = body.name;
    const type = body.type;
    const city = body.location?.city || body.city;
    const area = body.location?.area || body.area || '';
    const address = body.location?.address || '';
    const description = body.description ?? '';

    if (!name || !type || !city || !description || !address) {
      return res.status(400).json({ success: false, message: 'name, type, city, address, description are required' });
    }

    const id = `hostel-${Date.now()}`;

    const amenities = body.amenities || {
      basic: [],
      security: [],
      study: [],
      recreation: [],
      dining: [],
      transport: []
    };

    const hostel: Hostel = {
      id,
      name,
      description,
      images: Array.isArray(body.images) ? body.images : [],
      virtualTour: body.virtualTour || '',
      type,
      category: body.category || 'private',
      location: {
        address,
        city,
        area,
        nearbyUniversities: body.location?.nearbyUniversities || [],
        coordinates: body.location?.coordinates || { lat: 0, lng: 0 },
        landmarks: body.location?.landmarks || []
      },
      accommodation: body.accommodation || {
        totalRooms: 0,
        capacity: 0,
        currentOccupancy: 0,
        roomTypes: []
      },
      pricing: body.pricing || {
        monthlyRent: 0,
        securityDeposit: 0,
        admissionFee: 0,
        otherCharges: [],
        priceIncludes: [],
        priceExcludes: []
      },
      amenities,
      rules: body.rules || {
        curfewTime: '',
        guestPolicy: '',
        smokingAllowed: false,
        petsAllowed: false,
        otherRules: []
      },
      management: body.management || {
        ownerName: '',
        contactPerson: '',
        phone: [],
        email: ''
      },
      ratings: body.ratings || {
        overall: 0,
        cleanliness: 0,
        safety: 0,
        food: 0,
        management: 0,
        location: 0,
        facilities: 0,
        totalReviews: 0,
        reviews: []
      },
      established: body.established || new Date().getFullYear(),
      verified: false,
      featured: false,
      lastInspection: body.lastInspection,
      safetyRating: body.safetyRating || 'C',
      occupancyStatus: body.occupancyStatus || 'available',
      bookingStatus: body.bookingStatus || 'open',
      specialFeatures: body.specialFeatures || [],
      nearbyFacilities: body.nearbyFacilities || [],
      transportOptions: body.transportOptions || []
    };

    hostels.unshift(hostel);
    res.status(201).json({ success: true, message: 'Hostel created', data: hostel });
  } catch (e: any) {
    res.status(500).json({ success: false, message: e?.message || 'Failed to create hostel' });
  }
};

export const updateHostel: RequestHandler = (req, res) => {
  try {
    const { id } = req.params;
    const idx = hostels.findIndex(h => h.id === id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Hostel not found' });
    const body = req.body as Partial<Hostel>;
    hostels[idx] = { ...hostels[idx], ...body } as Hostel;
    res.json({ success: true, message: 'Hostel updated', data: hostels[idx] });
  } catch (e: any) {
    res.status(500).json({ success: false, message: e?.message || 'Failed to update hostel' });
  }
};

export const deleteHostel: RequestHandler = (req, res) => {
  try {
    const { id } = req.params;
    const idx = hostels.findIndex(h => h.id === id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Hostel not found' });
    const removed = hostels.splice(idx, 1)[0];
    res.json({ success: true, message: 'Hostel deleted', data: removed });
  } catch (e: any) {
    res.status(500).json({ success: false, message: e?.message || 'Failed to delete hostel' });
  }
};
