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

export interface MarketplaceResponse {
  items: MarketplaceItem[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
  filters: {
    categories: string[];
    cities: string[];
    universities: string[];
    conditions: string[];
    priceRange: {
      min: number;
      max: number;
    };
  };
  stats: {
    totalListings: number;
    averagePrice: number;
    totalSellers: number;
    featuredItems: number;
  };
}

export interface ItemDetailResponse {
  item: MarketplaceItem;
  reviews: MarketplaceReview[];
  relatedItems: MarketplaceItem[];
  sellerItems: MarketplaceItem[];
}

export interface SellerProfileResponse {
  seller: MarketplaceItem['seller'];
  items: MarketplaceItem[];
  reviews: MarketplaceReview[];
  stats: {
    totalListings: number;
    activeListings: number;
    soldItems: number;
    totalViews: number;
    averagePrice: number;
    joinDate: string;
  };
}

export interface SearchResponse {
  results: MarketplaceItem[];
  suggestions: string[];
  totalResults: number;
  searchTerm: string;
}

export interface MarketplaceFilters {
  category?: string;
  city?: string;
  university?: string;
  condition?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sortBy?: 'recent' | 'price-low' | 'price-high' | 'popular' | 'rating';
  page?: number;
  limit?: number;
}
