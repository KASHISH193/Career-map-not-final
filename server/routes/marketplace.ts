import { RequestHandler } from "express";

import { verifyToken } from '../utils/jwt';
import { getUserById } from '../utils/shared-user-storage';

export interface MarketplaceItem {
  id: string;
  title: string;
  description: string;
  category: 'books' | 'laptops' | 'stationery' | 'electronics' | 'other';
  subcategory?: string;
  price: number;
  originalPrice?: number;
  condition: 'new' | 'like-new' | 'good' | 'fair' | 'poor';
  images: string[];
  seller: {
    id: string;
    name: string;
    avatar: string;
    university: string;
    department: string;
    year: string;
    rating: number;
    totalSales: number;
    verified: boolean;
    responseTime: string;
    location: string;
  };
  university?: string;
  subject?: string;
  author?: string;
  isbn?: string;
  edition?: string;
  brand?: string;
  model?: string;
  specifications?: { [key: string]: string };
  tags: string[];
  location: {
    city: string;
    area: string;
    campus?: string;
  };
  postedDate: string;
  lastUpdated: string;
  status: 'available' | 'sold' | 'reserved';
  views: number;
  likes: number;
  delivery: {
    meetup: boolean;
    shipping: boolean;
    campusDelivery: boolean;
  };
  negotiable: boolean;
  urgentSale: boolean;
  featured: boolean;
}

export interface MarketplaceReview {
  id: string;
  itemId: string;
  reviewerId: string;
  reviewerName: string;
  reviewerAvatar: string;
  rating: number;
  comment: string;
  createdAt: string;
  helpful: number;
}

export const marketplaceItems: MarketplaceItem[] = [
  {
    id: "item-1",
    title: "Data Structures and Algorithms in Java - Robert Lafore",
    description: "Excellent condition textbook for CS students. All chapters intact, minimal highlighting. Perfect for understanding DSA concepts with Java implementations.",
    category: "books",
    subcategory: "Computer Science",
    price: 2500,
    originalPrice: 4500,
    condition: "good",
    images: ["/marketplace/dsa-java-book.jpg", "/marketplace/dsa-java-inside.jpg"],
    seller: {
      id: "seller-1",
      name: "Ahmed Hassan",
      avatar: "/avatars/ahmed-hassan.jpg",
      university: "NUST",
      department: "Computer Science",
      year: "3rd Year",
      rating: 4.8,
      totalSales: 23,
      verified: true,
      responseTime: "< 2 hours",
      location: "Islamabad"
    },
    university: "NUST",
    subject: "Data Structures",
    author: "Robert Lafore",
    isbn: "978-0672324536",
    edition: "2nd Edition",
    tags: ["java", "programming", "algorithms", "computer-science"],
    location: {
      city: "Islamabad",
      area: "H-12",
      campus: "NUST Main Campus"
    },
    postedDate: "2024-01-20T10:00:00Z",
    lastUpdated: "2024-01-20T10:00:00Z",
    status: "available",
    views: 156,
    likes: 23,
    delivery: {
      meetup: true,
      shipping: true,
      campusDelivery: true
    },
    negotiable: true,
    urgentSale: false,
    featured: false
  },
  {
    id: "item-2",
    title: "MacBook Air M1 - Perfect for CS Students",
    description: "MacBook Air M1 (2021) in excellent condition. 8GB RAM, 256GB SSD. Perfect for programming and development. Includes original charger and box.",
    category: "laptops",
    price: 180000,
    originalPrice: 220000,
    condition: "like-new",
    images: ["/marketplace/macbook-air-m1.jpg", "/marketplace/macbook-keyboard.jpg", "/marketplace/macbook-ports.jpg"],
    seller: {
      id: "seller-2",
      name: "Sarah Khan",
      avatar: "/avatars/sarah-khan.jpg",
      university: "LUMS",
      department: "Computer Science",
      year: "Graduate",
      rating: 4.9,
      totalSales: 8,
      verified: true,
      responseTime: "< 1 hour",
      location: "Lahore"
    },
    brand: "Apple",
    model: "MacBook Air M1",
    specifications: {
      "Processor": "Apple M1 Chip",
      "RAM": "8GB",
      "Storage": "256GB SSD",
      "Screen": "13.3-inch Retina",
      "Year": "2021",
      "Condition": "9/10"
    },
    tags: ["macbook", "laptop", "apple", "programming", "cs"],
    location: {
      city: "Lahore",
      area: "DHA",
      campus: "LUMS Campus"
    },
    postedDate: "2024-01-18T15:30:00Z",
    lastUpdated: "2024-01-19T09:15:00Z",
    status: "available",
    views: 312,
    likes: 45,
    delivery: {
      meetup: true,
      shipping: false,
      campusDelivery: true
    },
    negotiable: true,
    urgentSale: false,
    featured: true
  },
  {
    id: "item-3",
    title: "Medical Physiology - Ganong's Review (25th Edition)",
    description: "Latest edition of Ganong's Medical Physiology. Essential for MBBS students. Clean copy with important points highlighted in a organized manner.",
    category: "books",
    subcategory: "Medicine",
    price: 3200,
    originalPrice: 5500,
    condition: "good",
    images: ["/marketplace/ganong-physiology.jpg", "/marketplace/ganong-inside.jpg"],
    seller: {
      id: "seller-3",
      name: "Dr. Fatima Ali",
      avatar: "/avatars/fatima-ali.jpg",
      university: "Aga Khan University",
      department: "Medicine",
      year: "Resident",
      rating: 4.9,
      totalSales: 15,
      verified: true,
      responseTime: "< 3 hours",
      location: "Karachi"
    },
    university: "Aga Khan University",
    subject: "Physiology",
    author: "Kim E. Barrett",
    isbn: "978-1260026818",
    edition: "25th Edition",
    tags: ["medicine", "physiology", "mbbs", "medical-books"],
    location: {
      city: "Karachi",
      area: "Stadium Road",
      campus: "AKU Campus"
    },
    postedDate: "2024-01-15T12:20:00Z",
    lastUpdated: "2024-01-16T08:45:00Z",
    status: "available",
    views: 89,
    likes: 12,
    delivery: {
      meetup: true,
      shipping: true,
      campusDelivery: true
    },
    negotiable: true,
    urgentSale: false,
    featured: false
  },
  {
    id: "item-4",
    title: "Scientific Calculator Casio fx-991ES Plus",
    description: "Casio scientific calculator in perfect working condition. Essential for engineering and mathematics students. All functions working perfectly.",
    category: "stationery",
    subcategory: "Calculators",
    price: 1200,
    originalPrice: 2000,
    condition: "good",
    images: ["/marketplace/casio-calculator.jpg"],
    seller: {
      id: "seller-4",
      name: "Hassan Raza",
      avatar: "/avatars/hassan-raza.jpg",
      university: "UET Lahore",
      department: "Electrical Engineering",
      year: "4th Year",
      rating: 4.6,
      totalSales: 12,
      verified: true,
      responseTime: "< 4 hours",
      location: "Lahore"
    },
    brand: "Casio",
    model: "fx-991ES Plus",
    tags: ["calculator", "casio", "engineering", "mathematics"],
    location: {
      city: "Lahore",
      area: "GT Road",
      campus: "UET Main Campus"
    },
    postedDate: "2024-01-22T14:10:00Z",
    lastUpdated: "2024-01-22T14:10:00Z",
    status: "available",
    views: 67,
    likes: 8,
    delivery: {
      meetup: true,
      shipping: true,
      campusDelivery: true
    },
    negotiable: false,
    urgentSale: false,
    featured: false
  },
  {
    id: "item-5",
    title: "iPad 9th Generation - Perfect for Digital Notes",
    description: "iPad 9th Gen (2021) 64GB WiFi model. Excellent for taking digital notes, reading PDFs, and studying. Includes Apple Pencil compatible case.",
    category: "electronics",
    subcategory: "Tablets",
    price: 65000,
    originalPrice: 85000,
    condition: "like-new",
    images: ["/marketplace/ipad-9th-gen.jpg", "/marketplace/ipad-case.jpg"],
    seller: {
      id: "seller-5",
      name: "Ayesha Malik",
      avatar: "/avatars/ayesha-malik.jpg",
      university: "University of Karachi",
      department: "Business Administration",
      year: "2nd Year",
      rating: 4.7,
      totalSales: 6,
      verified: true,
      responseTime: "< 2 hours",
      location: "Karachi"
    },
    brand: "Apple",
    model: "iPad 9th Generation",
    specifications: {
      "Storage": "64GB",
      "Connectivity": "WiFi",
      "Screen": "10.2-inch Retina",
      "Year": "2021",
      "Includes": "Protective Case"
    },
    tags: ["ipad", "tablet", "apple", "notes", "study"],
    location: {
      city: "Karachi",
      area: "University Road",
      campus: "KU Main Campus"
    },
    postedDate: "2024-01-19T11:30:00Z",
    lastUpdated: "2024-01-20T16:20:00Z",
    status: "available",
    views: 198,
    likes: 31,
    delivery: {
      meetup: true,
      shipping: false,
      campusDelivery: true
    },
    negotiable: true,
    urgentSale: false,
    featured: true
  },
  {
    id: "item-6",
    title: "Complete Stationery Set - Engineering Drawing Kit",
    description: "Complete engineering drawing kit with compass set, scales, pencils, and drawing board. Everything needed for engineering graphics course.",
    category: "stationery",
    subcategory: "Drawing Supplies",
    price: 3500,
    originalPrice: 6000,
    condition: "good",
    images: ["/marketplace/drawing-kit.jpg", "/marketplace/compass-set.jpg"],
    seller: {
      id: "seller-6",
      name: "Muhammad Usman",
      avatar: "/avatars/muhammad-usman.jpg",
      university: "UET Lahore",
      department: "Mechanical Engineering",
      year: "3rd Year",
      rating: 4.5,
      totalSales: 9,
      verified: true,
      responseTime: "< 6 hours",
      location: "Lahore"
    },
    tags: ["engineering", "drawing", "stationery", "compass", "scales"],
    location: {
      city: "Lahore",
      area: "GT Road",
      campus: "UET Main Campus"
    },
    postedDate: "2024-01-17T09:45:00Z",
    lastUpdated: "2024-01-18T13:22:00Z",
    status: "available",
    views: 43,
    likes: 5,
    delivery: {
      meetup: true,
      shipping: true,
      campusDelivery: true
    },
    negotiable: true,
    urgentSale: true,
    featured: false
  }
];

const reviews: MarketplaceReview[] = [
  {
    id: "review-1",
    itemId: "item-1",
    reviewerId: "buyer-1",
    reviewerName: "Ali Ahmed",
    reviewerAvatar: "/avatars/ali-ahmed.jpg",
    rating: 5,
    comment: "Excellent condition book, exactly as described. Fast response and smooth transaction!",
    createdAt: "2024-01-21T14:30:00Z",
    helpful: 3
  },
  {
    id: "review-2", 
    itemId: "item-2",
    reviewerId: "buyer-2",
    reviewerName: "Zara Khan",
    reviewerAvatar: "/avatars/zara-khan.jpg",
    rating: 5,
    comment: "MacBook is in perfect condition. Seller was very responsive and professional. Highly recommended!",
    createdAt: "2024-01-20T16:45:00Z",
    helpful: 7
  }
];

export const getMarketplaceItems: RequestHandler = (req, res) => {
  const { 
    category, 
    city,
    university,
    condition,
    minPrice,
    maxPrice,
    search,
    sortBy = 'recent',
    page = 1,
    limit = 12
  } = req.query;

  let filteredItems = [...marketplaceItems];

  // Apply filters
  if (category && category !== 'all') {
    filteredItems = filteredItems.filter(item => item.category === category);
  }

  if (city && city !== 'all') {
    filteredItems = filteredItems.filter(item => 
      item.location.city.toLowerCase() === (city as string).toLowerCase()
    );
  }

  if (university && university !== 'all') {
    filteredItems = filteredItems.filter(item =>
      item.seller.university.toLowerCase().includes((university as string).toLowerCase())
    );
  }

  if (condition && condition !== 'all') {
    filteredItems = filteredItems.filter(item => item.condition === condition);
  }

  if (search) {
    const searchTerm = (search as string).toLowerCase();
    filteredItems = filteredItems.filter(item =>
      item.title.toLowerCase().includes(searchTerm) ||
      item.description.toLowerCase().includes(searchTerm) ||
      item.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
      (item.author && item.author.toLowerCase().includes(searchTerm)) ||
      (item.brand && item.brand.toLowerCase().includes(searchTerm))
    );
  }

  if (minPrice || maxPrice) {
    const min = minPrice ? parseInt(minPrice as string) : 0;
    const max = maxPrice ? parseInt(maxPrice as string) : Infinity;
    filteredItems = filteredItems.filter(item => 
      item.price >= min && item.price <= max
    );
  }

  // Apply sorting
  if (sortBy === 'recent') {
    filteredItems.sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());
  } else if (sortBy === 'price-low') {
    filteredItems.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredItems.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'popular') {
    filteredItems.sort((a, b) => (b.views + b.likes) - (a.views + a.likes));
  } else if (sortBy === 'rating') {
    filteredItems.sort((a, b) => b.seller.rating - a.seller.rating);
  }

  // Apply pagination
  const pageNum = parseInt(page as string);
  const limitNum = parseInt(limit as string);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  
  const paginatedItems = filteredItems.slice(startIndex, endIndex);
  
  res.json({
    items: paginatedItems,
    pagination: {
      currentPage: pageNum,
      totalPages: Math.ceil(filteredItems.length / limitNum),
      totalItems: filteredItems.length,
      hasNextPage: endIndex < filteredItems.length,
      hasPrevPage: pageNum > 1
    },
    filters: {
      categories: ['books', 'laptops', 'stationery', 'electronics', 'other'],
      cities: [...new Set(marketplaceItems.map(item => item.location.city))],
      universities: [...new Set(marketplaceItems.map(item => item.seller.university))],
      conditions: ['new', 'like-new', 'good', 'fair', 'poor'],
      priceRange: {
        min: Math.min(...marketplaceItems.map(item => item.price)),
        max: Math.max(...marketplaceItems.map(item => item.price))
      }
    },
    stats: {
      totalListings: marketplaceItems.length,
      averagePrice: Math.round(marketplaceItems.reduce((sum, item) => sum + item.price, 0) / marketplaceItems.length),
      totalSellers: new Set(marketplaceItems.map(item => item.seller.id)).size,
      featuredItems: marketplaceItems.filter(item => item.featured).length
    }
  });
};

export const getMarketplaceItemById: RequestHandler = (req, res) => {
  const { id } = req.params;
  const item = marketplaceItems.find(item => item.id === id);
  
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }

  // Get reviews for this item
  const itemReviews = reviews.filter(review => review.itemId === id);
  
  // Get related items (same category, different seller)
  const relatedItems = marketplaceItems
    .filter(relatedItem => 
      relatedItem.category === item.category && 
      relatedItem.id !== item.id &&
      relatedItem.seller.id !== item.seller.id
    )
    .slice(0, 4);

  // Get other items from same seller
  const sellerItems = marketplaceItems
    .filter(sellerItem => 
      sellerItem.seller.id === item.seller.id && 
      sellerItem.id !== item.id
    )
    .slice(0, 4);
  
  res.json({
    item,
    reviews: itemReviews,
    relatedItems,
    sellerItems
  });
};

export const getSellerProfile: RequestHandler = (req, res) => {
  const { sellerId } = req.params;
  
  const sellerItems = marketplaceItems.filter(item => item.seller.id === sellerId);
  
  if (sellerItems.length === 0) {
    return res.status(404).json({ error: 'Seller not found' });
  }

  const seller = sellerItems[0].seller;
  const sellerReviews = reviews.filter(review => 
    sellerItems.some(item => item.id === review.itemId)
  );

  const stats = {
    totalListings: sellerItems.length,
    activeListings: sellerItems.filter(item => item.status === 'available').length,
    soldItems: sellerItems.filter(item => item.status === 'sold').length,
    totalViews: sellerItems.reduce((sum, item) => sum + item.views, 0),
    averagePrice: Math.round(sellerItems.reduce((sum, item) => sum + item.price, 0) / sellerItems.length),
    joinDate: '2023-09-15' // Mock join date
  };

  res.json({
    seller,
    items: sellerItems,
    reviews: sellerReviews,
    stats
  });
};

export const createMarketplaceItem: RequestHandler = (req, res) => {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }
    const token = auth.substring(7);
    const decoded = verifyToken(token);

    const { title, description, category, price, condition, coverImage, city, area, negotiable, delivery } = req.body || {};
    if (!title || !description || !category || !price || !condition || !coverImage) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const user = getUserById(decoded.userId);

    const now = new Date().toISOString();
    const item: MarketplaceItem = {
      id: `item-${Date.now()}`,
      title: String(title).trim(),
      description: String(description).trim(),
      category,
      price: Number(price),
      condition,
      images: [String(coverImage)],
      seller: {
        id: user?._id || decoded.userId,
        name: user ? `${user.firstName} ${user.lastName}` : 'Student Seller',
        avatar: user?.avatar || '/avatars/default-user.jpg',
        university: user?.education?.institution || 'Unknown University',
        department: user?.education?.degree || 'Student',
        year: String(user?.education?.currentYear || ''),
        rating: 5,
        totalSales: 0,
        verified: !!user,
        responseTime: '< 24 hours',
        location: city || 'Unknown'
      },
      tags: [],
      location: {
        city: city || 'Unknown',
        area: area || 'Unknown',
      },
      postedDate: now,
      lastUpdated: now,
      status: 'available',
      views: 0,
      likes: 0,
      delivery: {
        meetup: !!delivery?.meetup,
        shipping: !!delivery?.shipping,
        campusDelivery: !!delivery?.campusDelivery,
      },
      negotiable: !!negotiable,
      urgentSale: false,
      featured: false
    };

    marketplaceItems.unshift(item);
    res.status(201).json({ success: true, message: 'Listing created', data: item });
  } catch (e: any) {
    console.error('Create listing error:', e);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

export const searchMarketplace: RequestHandler = (req, res) => {
  const { q } = req.query;
  
  if (!q) {
    return res.status(400).json({ error: 'Search query required' });
  }

  const searchTerm = (q as string).toLowerCase();
  
  const results = marketplaceItems.filter(item =>
    item.title.toLowerCase().includes(searchTerm) ||
    item.description.toLowerCase().includes(searchTerm) ||
    item.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
    (item.author && item.author.toLowerCase().includes(searchTerm)) ||
    (item.brand && item.brand.toLowerCase().includes(searchTerm)) ||
    item.seller.name.toLowerCase().includes(searchTerm) ||
    item.seller.university.toLowerCase().includes(searchTerm)
  );

  // Get suggestions for autocomplete
  const suggestions = [
    ...new Set([
      ...marketplaceItems.flatMap(item => item.tags),
      ...marketplaceItems.map(item => item.brand).filter(Boolean),
      ...marketplaceItems.map(item => item.author).filter(Boolean),
      ...marketplaceItems.map(item => item.category),
    ])
  ].filter(suggestion => 
    suggestion && suggestion.toLowerCase().includes(searchTerm)
  ).slice(0, 10);

  res.json({
    results,
    suggestions,
    totalResults: results.length,
    searchTerm: q
  });
};
