import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import Navigation from "@/components/Navigation";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/contexts/AuthContext";
import {
  ShoppingBag,
  Search,
  Filter,
  Heart,
  Eye,
  Star,
  MapPin,
  Clock,
  DollarSign,
  Tag,
  Truck,
  MessageCircle,
  Share,
  Bookmark,
  TrendingUp,
  Users,
  Package,
  Award,
  CheckCircle,
  Loader2,
  Plus,
  SlidersHorizontal,
  ArrowUpDown,
  Verified,
  Calendar,
  ThumbsUp,
  AlertCircle,
  Shield,
  Zap
} from "lucide-react";

interface MarketplaceItem {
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

interface MarketplaceStats {
  totalListings: number;
  averagePrice: number;
  totalSellers: number;
  featuredItems: number;
}

export default function Marketplace() {
  const [items, setItems] = useState<MarketplaceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<MarketplaceStats | null>(null);
  
  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedUniversity, setSelectedUniversity] = useState("");
  const [selectedCondition, setSelectedCondition] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState<any>(null);
  const [filters, setFilters] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const [sellOpen, setSellOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<{ item: MarketplaceItem; qty: number }[]>([]);
  const [placing, setPlacing] = useState(false);
  const [address, setAddress] = useState({ name: '', phone: '', street: '', city: '', area: '' });
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [priceInput, setPriceInput] = useState("");
  const [categoryInput, setCategoryInput] = useState<'books' | 'laptops' | 'stationery' | 'electronics' | 'other' | ''>('');
  const [conditionInput, setConditionInput] = useState<'new' | 'like-new' | 'good' | 'fair' | 'poor' | ''>('');
  const [cityInput, setCityInput] = useState("");
  const [areaInput, setAreaInput] = useState("");
  const [negotiableInput, setNegotiableInput] = useState(false);
  const [deliveryMeetup, setDeliveryMeetup] = useState(true);
  const [deliveryShipping, setDeliveryShipping] = useState(false);
  const [deliveryCampus, setDeliveryCampus] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();
  const { token, isAuthenticated } = useAuth();

  useEffect(() => {
    fetchItems();
  }, [searchTerm, selectedCategory, selectedCity, selectedUniversity, selectedCondition, minPrice, maxPrice, sortBy, currentPage]);

  useEffect(() => {
    if (!isAuthenticated) return;
    fetch('/api/marketplace/cart', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(d => {
        if (d?.success) {
          const mapped = (d.data || []).map((x: any) => ({ item: x.item, qty: x.qty })).filter((x: any) => x.item);
          setCart(mapped);
        }
      })
      .catch(() => {});
  }, [isAuthenticated, token]);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: viewMode === 'grid' ? '12' : '10',
        sortBy
      });
      
      if (searchTerm) params.append('search', searchTerm);
      if (selectedCategory && selectedCategory !== 'all') params.append('category', selectedCategory);
      if (selectedCity && selectedCity !== 'all') params.append('city', selectedCity);
      if (selectedUniversity && selectedUniversity !== 'all') params.append('university', selectedUniversity);
      if (selectedCondition && selectedCondition !== 'all') params.append('condition', selectedCondition);
      if (minPrice) params.append('minPrice', minPrice);
      if (maxPrice) params.append('maxPrice', maxPrice);

      const response = await fetch(`/api/marketplace?${params}`);
      const data = await response.json();
      
      setItems(data.items);
      setPagination(data.pagination);
      setFilters(data.filters);
      setStats(data.stats);
    } catch (error) {
      console.error('Error fetching marketplace items:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'new': return 'bg-green-100 text-green-600';
      case 'like-new': return 'bg-blue-100 text-blue-600';
      case 'good': return 'bg-yellow-100 text-yellow-600';
      case 'fair': return 'bg-orange-100 text-orange-600';
      case 'poor': return 'bg-red-100 text-red-600';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'books': return '📚';
      case 'laptops': return '💻';
      case 'stationery': return '✏️';
      case 'electronics': return '📱';
      default: return '📦';
    }
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("");
    setSelectedCity("");
    setSelectedUniversity("");
    setSelectedCondition("");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("recent");
    setCurrentPage(1);
  };

  const hasActiveFilters = searchTerm || selectedCategory || selectedCity || selectedUniversity || selectedCondition || minPrice || maxPrice;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-warning/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-4">
              <ShoppingBag className="w-4 h-4 mr-2" />
              {stats?.totalListings}+ Items from Verified Students
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Student
              <span className="text-primary block">Marketplace</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Buy and sell used books, laptops, and study materials from verified 
              student accounts across Pakistan. Safe, affordable, and convenient.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg">
                <Search className="mr-2 h-5 w-5" />
                Browse Items
              </Button>
              <Button variant="outline" size="lg" onClick={() => setSellOpen(true)}>
                <Plus className="mr-2 h-5 w-5" />
                Sell Something
              </Button>
              <Button variant="outline" size="lg" onClick={() => setCartOpen(true)}>
                <ShoppingBag className="mr-2 h-5 w-5" />
                Cart ({cart.reduce((n, c) => n + c.qty, 0)})
              </Button>
            </div>

            {/* Quick Stats */}
            {stats && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{stats.totalListings}</div>
                  <div className="text-sm text-muted-foreground">Active Listings</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-success">{formatCurrency(stats.averagePrice)}</div>
                  <div className="text-sm text-muted-foreground">Average Price</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-info">{stats.totalSellers}</div>
                  <div className="text-sm text-muted-foreground">Verified Sellers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-warning">{stats.featuredItems}</div>
                  <div className="text-sm text-muted-foreground">Featured Items</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Main Search */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search for books, laptops, stationery..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-12 text-lg"
                />
              </div>
            </div>

            {/* Filters Row */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-6">
              {/* Category */}
              <Select value={selectedCategory || 'all'} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="books">📚 Books</SelectItem>
                  <SelectItem value="laptops">💻 Laptops</SelectItem>
                  <SelectItem value="stationery">✏��� Stationery</SelectItem>
                  <SelectItem value="electronics">📱 Electronics</SelectItem>
                  <SelectItem value="other">📦 Other</SelectItem>
                </SelectContent>
              </Select>

              {/* City */}
              <Select value={selectedCity || 'all'} onValueChange={setSelectedCity}>
                <SelectTrigger>
                  <SelectValue placeholder="City" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cities</SelectItem>
                  {filters?.cities.map((city: string) => (
                    <SelectItem key={city} value={city}>{city}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* University */}
              <Select value={selectedUniversity || 'all'} onValueChange={setSelectedUniversity}>
                <SelectTrigger>
                  <SelectValue placeholder="University" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Universities</SelectItem>
                  {filters?.universities.map((uni: string) => (
                    <SelectItem key={uni} value={uni}>{uni}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Condition */}
              <Select value={selectedCondition || 'all'} onValueChange={setSelectedCondition}>
                <SelectTrigger>
                  <SelectValue placeholder="Condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Conditions</SelectItem>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="like-new">Like New</SelectItem>
                  <SelectItem value="good">Good</SelectItem>
                  <SelectItem value="fair">Fair</SelectItem>
                  <SelectItem value="poor">Poor</SelectItem>
                </SelectContent>
              </Select>

              {/* Price Range */}
              <div className="flex space-x-2">
                <Input
                  placeholder="Min"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-20"
                />
                <Input
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-20"
                />
              </div>

              {/* Sort */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Latest</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="rating">Best Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Filter Actions */}
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4">
                {hasActiveFilters && (
                  <Button variant="outline" size="sm" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                )}
                <span className="text-sm text-muted-foreground">
                  {pagination?.totalItems || 0} items found
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  Grid
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  List
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Items Grid/List */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin mr-2" />
                <span>Loading marketplace items...</span>
              </div>
            ) : items.length === 0 ? (
              <Card className="p-12 text-center">
                <CardContent>
                  <ShoppingBag className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No Items Found</h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your search criteria or filters.
                  </p>
                  <Button onClick={clearFilters}>Clear All Filters</Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-8">
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {items.map((item) => (
                      <Card key={item.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                        <div className="relative">
                          {item.featured && (
                            <Badge className="absolute top-2 left-2 z-10">
                              Featured
                            </Badge>
                          )}
                          {item.urgentSale && (
                            <Badge variant="destructive" className="absolute top-2 right-2 z-10">
                              Urgent
                            </Badge>
                          )}
                          {item.images?.[0] ? (
                            <div className="aspect-square bg-muted overflow-hidden">
                              <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover" />
                            </div>
                          ) : (
                            <div className="aspect-square bg-muted flex items-center justify-center text-6xl">
                              {getCategoryIcon(item.category)}
                            </div>
                          )}
                          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="flex space-x-1">
                              <Button variant="secondary" size="sm">
                                <Heart className="h-4 w-4" />
                              </Button>
                              <Button variant="secondary" size="sm">
                                <Share className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                        
                        <CardHeader className="pb-2">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <CardTitle className="text-lg line-clamp-2 group-hover:text-primary transition-colors">
                                {item.title}
                              </CardTitle>
                              <div className="flex items-center space-x-2 mt-1">
                                <Badge className={getConditionColor(item.condition)} variant="secondary">
                                  {item.condition}
                                </Badge>
                                {item.negotiable && (
                                  <Badge variant="outline" className="text-xs">
                                    Negotiable
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        </CardHeader>
                        
                        <CardContent>
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="text-2xl font-bold text-primary">
                                  {formatCurrency(item.price)}
                                </div>
                                {item.originalPrice && (
                                  <div className="text-sm text-muted-foreground line-through">
                                    {formatCurrency(item.originalPrice)}
                                  </div>
                                )}
                              </div>
                              <div className="text-right text-sm text-muted-foreground">
                                <div className="flex items-center space-x-1">
                                  <Eye className="h-3 w-3" />
                                  <span>{item.views}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Heart className="h-3 w-3" />
                                  <span>{item.likes}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center space-x-3">
                              <Avatar className="h-8 w-8">
                                <AvatarImage src={item.seller.avatar} alt={item.seller.name} />
                                <AvatarFallback className="text-xs">
                                  {item.seller.name.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center space-x-1">
                                  <p className="text-sm font-medium truncate">{item.seller.name}</p>
                                  {item.seller.verified && (
                                    <CheckCircle className="h-3 w-3 text-primary" />
                                  )}
                                </div>
                                <p className="text-xs text-muted-foreground">{item.seller.university}</p>
                              </div>
                              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                                <Star className="h-3 w-3 fill-warning text-warning" />
                                <span>{item.seller.rating}</span>
                              </div>
                            </div>

                            <div className="flex items-center text-xs text-muted-foreground">
                              <MapPin className="h-3 w-3 mr-1" />
                              <span>{item.location.city}, {item.location.area}</span>
                            </div>

                            <div className="flex space-x-2">
                              <Button size="sm" className="flex-1">
                                <MessageCircle className="mr-2 h-4 w-4" />
                                Contact
                              </Button>
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button size="sm" onClick={async () => {
                                if (!isAuthenticated) {
                                  toast({ title: 'Login required', description: 'Please login to add items to cart', variant: 'destructive' });
                                  return;
                                }
                                try {
                                  const res = await fetch('/api/marketplace/cart', {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                                    body: JSON.stringify({ itemId: item.id, qty: 1 })
                                  });
                                  const data = await res.json();
                                  if (!res.ok || !data?.success) throw new Error(data?.message || 'Failed');
                                  setCart(prev => {
                                    const idx = prev.findIndex(x => x.item.id === item.id);
                                    if (idx >= 0) { const copy = [...prev]; copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 }; return copy; }
                                    return [...prev, { item, qty: 1 }];
                                  });
                                  toast({ title: 'Added to cart' });
                                } catch (e: any) {
                                  toast({ title: 'Error', description: e?.message || 'Failed to add to cart', variant: 'destructive' });
                                }
                              }}>Add to Cart</Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  // List View
                  <div className="space-y-4">
                    {items.map((item) => (
                      <Card key={item.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex space-x-4">
                            {item.images?.[0] ? (
                              <img src={item.images[0]} alt={item.title} className="w-24 h-24 rounded-lg object-cover bg-muted" />
                            ) : (
                              <div className="w-24 h-24 bg-muted rounded-lg flex items-center justify-center text-3xl">
                                {getCategoryIcon(item.category)}
                              </div>
                            )}
                            
                            <div className="flex-1 space-y-2">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h3 className="text-lg font-semibold hover:text-primary cursor-pointer">
                                    {item.title}
                                  </h3>
                                  <p className="text-sm text-muted-foreground line-clamp-2">
                                    {item.description}
                                  </p>
                                </div>
                                <div className="text-right">
                                  <div className="text-xl font-bold text-primary">
                                    {formatCurrency(item.price)}
                                  </div>
                                  {item.originalPrice && (
                                    <div className="text-sm text-muted-foreground line-through">
                                      {formatCurrency(item.originalPrice)}
                                    </div>
                                  )}
                                </div>
                              </div>
                              
                              <div className="flex items-center space-x-4">
                                <Badge className={getConditionColor(item.condition)} variant="secondary">
                                  {item.condition}
                                </Badge>
                                <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                                  <MapPin className="h-3 w-3" />
                                  <span>{item.location.city}</span>
                                </div>
                                <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                                  <Clock className="h-3 w-3" />
                                  <span>{new Date(item.postedDate).toLocaleDateString()}</span>
                                </div>
                              </div>
                              
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <Avatar className="h-6 w-6">
                                    <AvatarImage src={item.seller.avatar} alt={item.seller.name} />
                                    <AvatarFallback className="text-xs">
                                      {item.seller.name[0]}
                                    </AvatarFallback>
                                  </Avatar>
                                  <span className="text-sm font-medium">{item.seller.name}</span>
                                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                                    <Star className="h-3 w-3 fill-warning text-warning" />
                                    <span>{item.seller.rating}</span>
                                  </div>
                                </div>
                                
                                <div className="flex space-x-2">
                                  <Button size="sm">
                                    <MessageCircle className="mr-2 h-4 w-4" />
                                    Contact
                                  </Button>
                                  <Button variant="outline" size="sm">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  <Button size="sm" onClick={async () => {
                                    if (!isAuthenticated) {
                                      toast({ title: 'Login required', description: 'Please login to add items to cart', variant: 'destructive' });
                                      return;
                                    }
                                    try {
                                      const res = await fetch('/api/marketplace/cart', {
                                        method: 'POST',
                                        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                                        body: JSON.stringify({ itemId: item.id, qty: 1 })
                                      });
                                      const data = await res.json();
                                      if (!res.ok || !data?.success) throw new Error(data?.message || 'Failed');
                                      setCart(prev => {
                                        const idx = prev.findIndex(x => x.item.id === item.id);
                                        if (idx >= 0) { const copy = [...prev]; copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 }; return copy; }
                                        return [...prev, { item, qty: 1 }];
                                      });
                                      toast({ title: 'Added to cart' });
                                    } catch (e: any) {
                                      toast({ title: 'Error', description: e?.message || 'Failed to add to cart', variant: 'destructive' });
                                    }
                                  }}>Add to Cart</Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {/* Pagination */}
                {pagination && pagination.totalPages > 1 && (
                  <div className="flex items-center justify-center space-x-2">
                    <Button
                      variant="outline"
                      onClick={() => setCurrentPage(currentPage - 1)}
                      disabled={!pagination.hasPrevPage}
                    >
                      Previous
                    </Button>
                    
                    <div className="flex items-center space-x-1">
                      {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                        const pageNum = currentPage <= 3 ? i + 1 : currentPage - 2 + i;
                        if (pageNum > pagination.totalPages) return null;
                        
                        return (
                          <Button
                            key={pageNum}
                            variant={pageNum === currentPage ? "default" : "outline"}
                            size="sm"
                            onClick={() => setCurrentPage(pageNum)}
                          >
                            {pageNum}
                          </Button>
                        );
                      })}
                    </div>
                    
                    <Button
                      variant="outline"
                      onClick={() => setCurrentPage(currentPage + 1)}
                      disabled={!pagination.hasNextPage}
                    >
                      Next
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Safety Tips Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Safe Trading Tips</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6">
                <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Verify Sellers</h3>
                <p className="text-sm text-muted-foreground">
                  Only trade with verified student accounts. Check ratings and reviews.
                </p>
              </Card>
              <Card className="p-6">
                <Users className="h-12 w-12 text-success mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Meet Safely</h3>
                <p className="text-sm text-muted-foreground">
                  Meet in public places, preferably on campus or university premises.
                </p>
              </Card>
              <Card className="p-6">
                <CheckCircle className="h-12 w-12 text-info mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Inspect Items</h3>
                <p className="text-sm text-muted-foreground">
                  Thoroughly check items before payment. Test electronics if possible.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-warning">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready to Start Trading?
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Join thousands of students buying and selling academic materials safely 
              and affordably across Pakistan.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                <Plus className="mr-2 h-5 w-5" />
                List Your Item
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary">
                <Search className="mr-2 h-5 w-5" />
                Browse Marketplace
              </Button>
            </div>
          </div>
        </div>
      </section>
      {/* Cart Dialog */}
      <Dialog open={cartOpen} onOpenChange={setCartOpen}>
        <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Your Cart</DialogTitle>
            <DialogDescription>
              Review items, add your address, and place order with Cash on Delivery
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {cart.length === 0 ? (
              <Card className="p-6 text-center">
                <CardContent>
                  <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground mb-2" />
                  <div className="text-muted-foreground">Your cart is empty</div>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {cart.map(ci => (
                  <div key={ci.item.id} className="p-3 border rounded flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={ci.item.images[0]} alt={ci.item.title} className="w-14 h-14 rounded object-cover bg-muted" />
                      <div>
                        <div className="font-medium line-clamp-1">{ci.item.title}</div>
                        <div className="text-xs text-muted-foreground">{ci.qty} × {formatCurrency(ci.item.price)}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="font-medium">{formatCurrency(ci.item.price * ci.qty)}</div>
                      <Button variant="outline" size="sm" onClick={async () => {
                        try {
                          const res = await fetch(`/api/marketplace/cart/${ci.item.id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
                          if (!res.ok) throw new Error('Failed');
                          setCart(prev => prev.filter(x => x.item.id !== ci.item.id));
                        } catch {}
                      }}>Remove</Button>
                    </div>
                  </div>
                ))}
                <div className="flex items-center justify-between p-3 border rounded">
                  <div className="font-medium">Total</div>
                  <div className="text-xl font-bold text-primary">{formatCurrency(cart.reduce((s, x) => s + x.item.price * x.qty, 0))}</div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input value={address.name} onChange={(e) => setAddress({ ...address, name: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Street Address</Label>
                <Input value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>City</Label>
                <Input value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Area (optional)</Label>
                <Input value={address.area} onChange={(e) => setAddress({ ...address, area: e.target.value })} />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCartOpen(false)}>Close</Button>
            <Button disabled={placing || cart.length === 0 || !address.name || !address.phone || !address.street || !address.city} onClick={async () => {
              if (!isAuthenticated) { toast({ title: 'Login required', description: 'Please login to place order', variant: 'destructive' }); return; }
              setPlacing(true);
              try {
                const res = await fetch('/api/marketplace/orders', {
                  method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                  body: JSON.stringify({ address, paymentMethod: 'cod' })
                });
                const data = await res.json();
                if (!res.ok || !data?.success) throw new Error(data?.message || 'Failed');
                toast({ title: 'Order placed', description: 'Cash on Delivery selected' });
                setCart([]);
                setCartOpen(false);
              } catch (e: any) {
                toast({ title: 'Error', description: e?.message || 'Failed to place order', variant: 'destructive' });
              } finally {
                setPlacing(false);
              }
            }}>Place Order (COD)</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Sell Something Dialog */}
      <Dialog open={sellOpen} onOpenChange={setSellOpen}>
        <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Sell Something</DialogTitle>
            <DialogDescription>
              Create a new listing with item details. Buyers will contact you via chat.
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-2">
            <div className="space-y-2 md:col-span-2">
              <Label>Title</Label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Calculus Book by Stewart (7th Edition)" />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label>Description</Label>
              <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the item, condition, what's included, etc." rows={4} />
            </div>

            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={categoryInput || undefined} onValueChange={(v: any) => setCategoryInput(v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="books">Books</SelectItem>
                  <SelectItem value="laptops">Laptops</SelectItem>
                  <SelectItem value="stationery">Stationery</SelectItem>
                  <SelectItem value="electronics">Electronics</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Condition</Label>
              <Select value={conditionInput || undefined} onValueChange={(v: any) => setConditionInput(v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="like-new">Like New</SelectItem>
                  <SelectItem value="good">Good</SelectItem>
                  <SelectItem value="fair">Fair</SelectItem>
                  <SelectItem value="poor">Poor</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Price (PKR)</Label>
              <Input type="number" value={priceInput} onChange={(e) => setPriceInput(e.target.value)} placeholder="e.g., 2500" />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label>Cover Image</Label>
              <Input type="file" accept="image/*" onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                  setCoverImage(String(reader.result || ''));
                };
                reader.readAsDataURL(file);
              }} />
              {coverImage && (
                <div className="mt-2">
                  <img src={coverImage} alt="Preview" className="h-32 w-32 object-cover rounded-md border" />
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label>City</Label>
              <Input value={cityInput} onChange={(e) => setCityInput(e.target.value)} placeholder="e.g., Lahore" />
            </div>
            <div className="space-y-2">
              <Label>Area</Label>
              <Input value={areaInput} onChange={(e) => setAreaInput(e.target.value)} placeholder="e.g., DHA" />
            </div>

            <div className="flex items-center justify-between md:col-span-2">
              <div className="flex items-center gap-2">
                <Switch checked={negotiableInput} onCheckedChange={setNegotiableInput} />
                <span className="text-sm">Price negotiable</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Switch checked={deliveryMeetup} onCheckedChange={setDeliveryMeetup} />
                  <span className="text-sm">Meetup</span>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={deliveryShipping} onCheckedChange={setDeliveryShipping} />
                  <span className="text-sm">Shipping</span>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={deliveryCampus} onCheckedChange={setDeliveryCampus} />
                  <span className="text-sm">Campus Delivery</span>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setSellOpen(false)} disabled={submitting}>Cancel</Button>
            <Button onClick={async () => {
              if (!isAuthenticated) {
                toast({ title: 'Login required', description: 'Please login to create a listing', variant: 'destructive' });
                return;
              }
              if (!title.trim() || !description.trim() || !categoryInput || !conditionInput || !priceInput || !coverImage) {
                toast({ title: 'Missing fields', description: 'Please fill all required fields (including cover image)', variant: 'destructive' });
                return;
              }
              setSubmitting(true);
              try {
                const res = await fetch('/api/marketplace/items', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                  body: JSON.stringify({
                    title, description, category: categoryInput, price: Number(priceInput), condition: conditionInput, coverImage,
                    city: cityInput, area: areaInput, negotiable: negotiableInput,
                    delivery: { meetup: deliveryMeetup, shipping: deliveryShipping, campusDelivery: deliveryCampus }
                  })
                });
                const text = await res.text();
                const data = text ? JSON.parse(text) : null;
                if (!res.ok || !data?.success) throw new Error(data?.message || `Failed (status ${res.status})`);

                toast({ title: 'Listing created', description: 'Your item is now live!' });
                setSellOpen(false);
                setTitle(''); setDescription(''); setCoverImage(''); setPriceInput(''); setCategoryInput(''); setConditionInput(''); setCityInput(''); setAreaInput(''); setNegotiableInput(false); setDeliveryMeetup(true); setDeliveryShipping(false); setDeliveryCampus(true);
                fetchItems();
              } catch (e: any) {
                toast({ title: 'Error', description: e?.message || 'Failed to create listing', variant: 'destructive' });
              } finally {
                setSubmitting(false);
              }
            }} disabled={submitting}>
              {submitting ? 'Creating...' : 'Create Listing'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
