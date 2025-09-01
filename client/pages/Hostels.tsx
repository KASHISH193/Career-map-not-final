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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import Navigation from "@/components/Navigation";
import { useAuth } from "@/contexts/AuthContext";
import {
  MapPin,
  Home,
  Search,
  Filter,
  Star,
  Users,
  DollarSign,
  Shield,
  Wifi,
  Car,
  Utensils,
  Dumbbell,
  Camera,
  Phone,
  Mail,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  Heart,
  Share,
  Bookmark,
  GitCompare,
  Eye,
  ThumbsUp,
  MapIcon,
  Building,
  Zap,
  Loader2,
  Plus,
  TrendingUp,
  Award,
  Info,
  Globe,
  UserCheck,
  Bed,
  Bath,
  Mountain,
  Trees,
  Gamepad2,
  BookOpen,
  Coffee,
  Bus,
  Bike,
  Smartphone,
  Lock,
  Video,
  ExternalLink
} from "lucide-react";

interface Hostel {
  id: string;
  name: string;
  description: string;
  images: string[];
  virtualTour?: string;
  type: 'boys' | 'girls' | 'co-ed';
  category: 'university' | 'private' | 'pg' | 'apartment';
  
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
  
  accommodation: {
    totalRooms: number;
    capacity: number;
    currentOccupancy: number;
    roomTypes: RoomType[];
  };
  
  pricing: {
    monthlyRent: number;
    securityDeposit: number;
    admissionFee: number;
    otherCharges?: OtherCharge[];
    priceIncludes: string[];
    priceExcludes: string[];
  };
  
  amenities: {
    basic: string[];
    security: string[];
    study: string[];
    recreation: string[];
    dining: string[];
    transport: string[];
  };
  
  rules: {
    curfewTime?: string;
    guestPolicy: string;
    smokingAllowed: boolean;
    petsAllowed: boolean;
    otherRules: string[];
  };
  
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
  
  established: number;
  verified: boolean;
  featured: boolean;
  lastInspection?: string;
  safetyRating: 'A' | 'B' | 'C' | 'D';
  occupancyStatus: 'available' | 'limited' | 'full' | 'waiting-list';
  bookingStatus: 'open' | 'closed' | 'by-appointment';
  
  specialFeatures: string[];
  nearbyFacilities: string[];
  transportOptions: string[];
}

interface NearbyUniversity {
  name: string;
  distance: number;
  travelTime: string;
  transportMode: string[];
}

interface RoomType {
  type: 'single' | 'double' | 'triple' | 'quad' | 'dormitory';
  description: string;
  monthlyRent: number;
  capacity: number;
  available: number;
  amenities: string[];
  images: string[];
}

interface OtherCharge {
  name: string;
  amount: number;
  frequency: 'monthly' | 'one-time' | 'annual';
  mandatory: boolean;
}

interface HostelReview {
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

export default function Hostels() {
  const [detailOpen, setDetailOpen] = useState(false);
  const [detail, setDetail] = useState<any | null>(null);
  const openDetails = async (id: string) => {
    try {
      const res = await fetch(`/api/hostels/${id}`);
      const data = await res.json();
      setDetail(data);
      setDetailOpen(true);
    } catch (e) {
      console.error('Failed to load hostel detail', e);
    }
  };
  const [hostels, setHostels] = useState<Hostel[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);
  
  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedUniversity, setSelectedUniversity] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [occupancyStatus, setOccupancyStatus] = useState("");
  const [safetyRating, setSafetyRating] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState("");
  const [sortBy, setSortBy] = useState("rating");
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState<any>(null);
  const [filters, setFilters] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [compareList, setCompareList] = useState<string[]>([]);

  const { user, token } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [adminForm, setAdminForm] = useState({ name: '', city: '', area: '', type: 'boys' as 'boys' | 'girls' | 'co-ed' });
  const [creating, setCreating] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editForm, setEditForm] = useState({ id: '', name: '', city: '', area: '', type: 'boys' as 'boys' | 'girls' | 'co-ed' });

  useEffect(() => {
    fetchHostels();
  }, [searchTerm, selectedType, selectedCity, selectedUniversity, selectedCategory, occupancyStatus, safetyRating, minPrice, maxPrice, minRating, sortBy, currentPage]);

  const fetchHostels = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: viewMode === 'grid' ? '12' : '8',
        sortBy
      });
      
      if (searchTerm) params.append('search', searchTerm);
      if (selectedType && selectedType !== 'all') params.append('type', selectedType);
      if (selectedCity && selectedCity !== 'all') params.append('city', selectedCity);
      if (selectedUniversity && selectedUniversity !== 'all') params.append('university', selectedUniversity);
      if (selectedCategory && selectedCategory !== 'all') params.append('category', selectedCategory);
      if (occupancyStatus && occupancyStatus !== 'all') params.append('occupancyStatus', occupancyStatus);
      if (safetyRating && safetyRating !== 'all') params.append('safetyRating', safetyRating);
      if (minPrice) params.append('minPrice', minPrice);
      if (maxPrice) params.append('maxPrice', maxPrice);
      if (minRating) params.append('minRating', minRating);

      const response = await fetch(`/api/hostels?${params}`);
      const data = await response.json();
      
      setHostels(data.hostels);
      setPagination(data.pagination);
      setFilters(data.filters);
      setStats(data.stats);
    } catch (error) {
      console.error('Error fetching hostels:', error);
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

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'boys': return 'bg-blue-100 text-blue-600';
      case 'girls': return 'bg-pink-100 text-pink-600';
      case 'co-ed': return 'bg-purple-100 text-purple-600';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getOccupancyColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-600';
      case 'limited': return 'bg-yellow-100 text-yellow-600';
      case 'full': return 'bg-red-100 text-red-600';
      case 'waiting-list': return 'bg-orange-100 text-orange-600';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getSafetyRatingColor = (rating: string) => {
    switch (rating) {
      case 'A': return 'bg-green-100 text-green-600';
      case 'B': return 'bg-blue-100 text-blue-600';
      case 'C': return 'bg-yellow-100 text-yellow-600';
      case 'D': return 'bg-red-100 text-red-600';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getAmenityIcon = (amenity: string) => {
    const amenityIcons: Record<string, any> = {
      'Wi-Fi': Wifi,
      'Parking': Car,
      'Gym': Dumbbell,
      'Kitchen': Utensils,
      'Security': Shield,
      'Study Hall': BookOpen,
      'Games': Gamepad2,
      'Coffee': Coffee,
      'Transport': Bus,
      'Bicycle': Bike,
      'Internet': Smartphone,
      'CCTV': Video,
      'Lock': Lock
    };
    return amenityIcons[amenity] || CheckCircle;
  };

  const addToCompare = (hostelId: string) => {
    if (compareList.length < 3 && !compareList.includes(hostelId)) {
      setCompareList([...compareList, hostelId]);
    }
  };

  const removeFromCompare = (hostelId: string) => {
    setCompareList(compareList.filter(id => id !== hostelId));
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedType("");
    setSelectedCity("");
    setSelectedUniversity("");
    setSelectedCategory("");
    setOccupancyStatus("");
    setSafetyRating("");
    setMinPrice("");
    setMaxPrice("");
    setMinRating("");
    setSortBy("rating");
    setCurrentPage(1);
  };

  const hasActiveFilters = searchTerm || selectedType || selectedCity || selectedUniversity || selectedCategory || occupancyStatus || safetyRating || minPrice || maxPrice || minRating;

  const createHostelAdmin = async () => {
    if (!token) return;
    try {
      setCreating(true);
      const res = await fetch('/api/hostels', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name: adminForm.name, city: adminForm.city, area: adminForm.area, type: adminForm.type })
      });
      if (res.ok) {
        setAdminForm({ name: '', city: '', area: '', type: 'boys' });
        await fetchHostels();
      }
    } finally {
      setCreating(false);
    }
  };

  const openEditHostel = (h: Hostel) => {
    setEditForm({ id: h.id, name: h.name, city: h.location.city, area: h.location.area, type: h.type });
    setEditOpen(true);
  };

  const saveEditHostel = async () => {
    if (!token || !editForm.id) return;
    const target = hostels.find(h => h.id === editForm.id);
    const updatedLocation = target ? { ...target.location, city: editForm.city, area: editForm.area } : { address: '', city: editForm.city, area: editForm.area, nearbyUniversities: [] };
    const res = await fetch(`/api/hostels/${editForm.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ name: editForm.name, type: editForm.type, location: updatedLocation })
    });
    if (res.ok) {
      setEditOpen(false);
      await fetchHostels();
    }
  };

  const deleteHostelAdmin = async (id: string) => {
    if (!token) return;
    const res = await fetch(`/api/hostels/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) await fetchHostels();
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-purple/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-4">
              <Home className="w-4 h-4 mr-2" />
              {stats?.totalHostels}+ Verified Hostels Across Pakistan
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Find Your Perfect
              <span className="text-primary block">Student Hostel</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Discover safe, verified hostels near your university with detailed information 
              about facilities, pricing, and student reviews. Your home away from home.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg">
                <Search className="mr-2 h-5 w-5" />
                Find Hostels
              </Button>
              <Button variant="outline" size="lg">
                <Plus className="mr-2 h-5 w-5" />
                List Your Hostel
              </Button>
            </div>

            {/* Quick Stats */}
            {stats && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{stats.totalHostels}</div>
                  <div className="text-sm text-muted-foreground">Total Hostels</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-success">{formatCurrency(stats.averageRent)}</div>
                  <div className="text-sm text-muted-foreground">Average Rent</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-info">{stats.averageRating}⭐</div>
                  <div className="text-sm text-muted-foreground">Average Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-warning">{stats.verifiedHostels}</div>
                  <div className="text-sm text-muted-foreground">Verified Hostels</div>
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
                  placeholder="Search by hostel name, area, or university..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-12 text-lg"
                />
              </div>
            </div>

            {/* Filter Tabs */}
            <Tabs defaultValue="basic" className="w-full mb-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="basic">Basic Filters</TabsTrigger>
                <TabsTrigger value="advanced">Advanced</TabsTrigger>
                <TabsTrigger value="amenities">Amenities</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {/* Type */}
                  <Select value={selectedType || 'all'} onValueChange={setSelectedType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="boys">👨 Boys</SelectItem>
                      <SelectItem value="girls">👩 Girls</SelectItem>
                      <SelectItem value="co-ed">👫 Co-ed</SelectItem>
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

                  {/* Category */}
                  <Select value={selectedCategory || 'all'} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="university">University</SelectItem>
                      <SelectItem value="private">Private</SelectItem>
                      <SelectItem value="pg">PG</SelectItem>
                      <SelectItem value="apartment">Apartment</SelectItem>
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
                      <SelectItem value="rating">Best Rated</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="distance">Nearest</SelectItem>
                      <SelectItem value="availability">Most Available</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </TabsContent>

              <TabsContent value="advanced" className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {/* Occupancy Status */}
                  <Select value={occupancyStatus || 'all'} onValueChange={setOccupancyStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="Availability" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="available">Available</SelectItem>
                      <SelectItem value="limited">Limited</SelectItem>
                      <SelectItem value="full">Full</SelectItem>
                      <SelectItem value="waiting-list">Waiting List</SelectItem>
                    </SelectContent>
                  </Select>

                  {/* Safety Rating */}
                  <Select value={safetyRating || 'all'} onValueChange={setSafetyRating}>
                    <SelectTrigger>
                      <SelectValue placeholder="Safety Rating" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Ratings</SelectItem>
                      <SelectItem value="A">A - Excellent</SelectItem>
                      <SelectItem value="B">B - Good</SelectItem>
                      <SelectItem value="C">C - Average</SelectItem>
                      <SelectItem value="D">D - Below Average</SelectItem>
                    </SelectContent>
                  </Select>

                  {/* Minimum Rating */}
                  <Select value={minRating || 'all'} onValueChange={setMinRating}>
                    <SelectTrigger>
                      <SelectValue placeholder="Min Rating" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any Rating</SelectItem>
                      <SelectItem value="4">4+ Stars</SelectItem>
                      <SelectItem value="4.5">4.5+ Stars</SelectItem>
                      <SelectItem value="3">3+ Stars</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </TabsContent>

              <TabsContent value="amenities" className="space-y-4">
                <div className="text-sm text-muted-foreground mb-4">
                  Select amenities to filter hostels (coming soon)
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
                  {['Wi-Fi', 'AC', 'Gym', 'Mess', 'Library', 'Security', 'Parking', 'Laundry'].map((amenity) => (
                    <Button key={amenity} variant="outline" size="sm" disabled className="justify-start">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      {amenity}
                    </Button>
                  ))}
                </div>
              </TabsContent>
            </Tabs>

            {/* Filter Actions */}
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4">
                {hasActiveFilters && (
                  <Button variant="outline" size="sm" onClick={clearFilters}>
                    Clear All Filters
                  </Button>
                )}
                <span className="text-sm text-muted-foreground">
                  {pagination?.totalHostels || 0} hostels found
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                {compareList.length > 0 && (
                  <Badge variant="secondary" className="px-3 py-1">
                    {compareList.length} selected for comparison
                  </Badge>
                )}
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

      {isAdmin && (
        <section className="py-6">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle>Admin: Manage Hostels</CardTitle>
                  <CardDescription>Create, update, and delete hostels</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label>Name</Label>
                      <Input value={adminForm.name} onChange={(e) => setAdminForm({ ...adminForm, name: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <Label>City</Label>
                      <Input value={adminForm.city} onChange={(e) => setAdminForm({ ...adminForm, city: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <Label>Area</Label>
                      <Input value={adminForm.area} onChange={(e) => setAdminForm({ ...adminForm, area: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <Label>Type</Label>
                      <Select value={adminForm.type} onValueChange={(v) => setAdminForm({ ...adminForm, type: v as any })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="boys">Boys</SelectItem>
                          <SelectItem value="girls">Girls</SelectItem>
                          <SelectItem value="co-ed">Co-ed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button onClick={createHostelAdmin} disabled={creating || !adminForm.name || !adminForm.city}>Add Hostel</Button>

                  <div className="space-y-2">
                    {hostels.map((h) => (
                      <div key={h.id} className="p-3 border rounded flex items-center justify-between">
                        <div>
                          <div className="font-medium">{h.name}</div>
                          <div className="text-xs text-muted-foreground">{h.location.city} • {h.type}</div>
                        </div>
                        <div className="space-x-2">
                          <Button size="sm" variant="outline" onClick={() => openEditHostel(h)}>Edit</Button>
                          <Button size="sm" variant="destructive" onClick={() => deleteHostelAdmin(h.id)}>Delete</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* Hostels Grid/List */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin mr-2" />
                <span>Loading hostels...</span>
              </div>
            ) : hostels.length === 0 ? (
              <Card className="p-12 text-center">
                <CardContent>
                  <Home className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No Hostels Found</h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your search criteria or filters.
                  </p>
                  <Button onClick={clearFilters}>Clear All Filters</Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-8">
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {hostels.map((hostel) => (
                      <Card key={hostel.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                        <div className="relative">
                          {hostel.featured && (
                            <Badge className="absolute top-2 left-2 z-10">
                              Featured
                            </Badge>
                          )}
                          {hostel.verified && (
                            <Badge variant="secondary" className="absolute top-2 right-2 z-10">
                              <UserCheck className="h-3 w-3 mr-1" />
                              Verified
                            </Badge>
                          )}
                          <div className="aspect-video bg-muted flex items-center justify-center relative">
                            <Home className="h-16 w-16 text-muted-foreground" />
                            {hostel.virtualTour && (
                              <Button
                                variant="secondary"
                                size="sm"
                                className="absolute bottom-2 right-2"
                              >
                                <Video className="h-4 w-4 mr-1" />
                                360° Tour
                              </Button>
                            )}
                          </div>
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
                              <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-1">
                                {hostel.name}
                              </CardTitle>
                              <CardDescription className="flex items-center mt-1">
                                <MapPin className="h-3 w-3 mr-1" />
                                {hostel.location.area}, {hostel.location.city}
                              </CardDescription>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Star className="h-4 w-4 fill-warning text-warning" />
                              <span className="text-sm font-medium">{hostel.ratings.overall}</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2 mt-2">
                            <Badge className={getTypeColor(hostel.type)} variant="secondary">
                              {hostel.type}
                            </Badge>
                            <Badge className={getSafetyRatingColor(hostel.safetyRating)} variant="secondary">
                              Safety {hostel.safetyRating}
                            </Badge>
                            <Badge className={getOccupancyColor(hostel.occupancyStatus)} variant="secondary">
                              {hostel.occupancyStatus}
                            </Badge>
                          </div>
                        </CardHeader>
                        
                        <CardContent>
                          <div className="space-y-4">
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {hostel.description}
                            </p>

                            {/* Nearby Universities */}
                            <div>
                              <div className="text-xs text-muted-foreground mb-1">Nearby Universities:</div>
                              <div className="flex flex-wrap gap-1">
                                {hostel.location.nearbyUniversities.slice(0, 2).map((uni) => (
                                  <Badge key={uni.name} variant="outline" className="text-xs">
                                    {uni.name} ({uni.distance}km)
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            {/* Key Amenities */}
                            <div>
                              <div className="text-xs text-muted-foreground mb-1">Key Amenities:</div>
                              <div className="grid grid-cols-3 gap-2 text-xs">
                                {hostel.amenities.basic.slice(0, 3).map((amenity) => {
                                  const IconComponent = getAmenityIcon(amenity);
                                  return (
                                    <div key={amenity} className="flex items-center space-x-1">
                                      <IconComponent className="h-3 w-3 text-primary" />
                                      <span className="truncate">{amenity}</span>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Pricing */}
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="text-xl font-bold text-primary">
                                  {formatCurrency(hostel.pricing.monthlyRent)}
                                </div>
                                <div className="text-xs text-muted-foreground">per month</div>
                              </div>
                              <div className="text-right text-xs">
                                <div className="text-muted-foreground">Security Deposit:</div>
                                <div className="font-medium">{formatCurrency(hostel.pricing.securityDeposit)}</div>
                              </div>
                            </div>

                            {/* Room Availability */}
                            <div className="text-xs">
                              <div className="flex justify-between mb-1">
                                <span className="text-muted-foreground">Occupancy:</span>
                                <span className="font-medium">
                                  {hostel.accommodation.currentOccupancy}/{hostel.accommodation.capacity}
                                </span>
                              </div>
                              <Progress 
                                value={(hostel.accommodation.currentOccupancy / hostel.accommodation.capacity) * 100} 
                                className="h-2" 
                              />
                            </div>

                            <div className="flex space-x-2 pt-2">
                              <Button size="sm" className="flex-1" onClick={() => openDetails(hostel.id)}>
                                <Eye className="mr-2 h-4 w-4" />
                                View Details
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => compareList.includes(hostel.id) 
                                  ? removeFromCompare(hostel.id) 
                                  : addToCompare(hostel.id)
                                }
                                disabled={!compareList.includes(hostel.id) && compareList.length >= 3}
                              >
                                {compareList.includes(hostel.id) ? (
                                  <CheckCircle className="h-4 w-4" />
                                ) : (
                                  <GitCompare className="h-4 w-4" />
                                )}
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  // List View
                  <div className="space-y-4">
                    {hostels.map((hostel) => (
                      <Card key={hostel.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex space-x-6">
                            <div className="w-48 h-32 bg-muted rounded-lg flex items-center justify-center relative">
                              <Home className="h-12 w-12 text-muted-foreground" />
                              {hostel.featured && (
                                <Badge className="absolute top-2 left-2">Featured</Badge>
                              )}
                            </div>
                            
                            <div className="flex-1 space-y-3">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h3 className="text-xl font-semibold hover:text-primary cursor-pointer">
                                    {hostel.name}
                                  </h3>
                                  <div className="flex items-center space-x-4 mt-1">
                                    <div className="flex items-center text-sm text-muted-foreground">
                                      <MapPin className="h-4 w-4 mr-1" />
                                      {hostel.location.area}, {hostel.location.city}
                                    </div>
                                    <div className="flex items-center text-sm">
                                      <Star className="h-4 w-4 fill-warning text-warning mr-1" />
                                      {hostel.ratings.overall} ({hostel.ratings.totalReviews} reviews)
                                    </div>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="text-2xl font-bold text-primary">
                                    {formatCurrency(hostel.pricing.monthlyRent)}
                                  </div>
                                  <div className="text-sm text-muted-foreground">per month</div>
                                </div>
                              </div>
                              
                              <p className="text-sm text-muted-foreground line-clamp-2">
                                {hostel.description}
                              </p>
                              
                              <div className="flex items-center space-x-4">
                                <Badge className={getTypeColor(hostel.type)} variant="secondary">
                                  {hostel.type}
                                </Badge>
                                <Badge className={getSafetyRatingColor(hostel.safetyRating)} variant="secondary">
                                  Safety {hostel.safetyRating}
                                </Badge>
                                <Badge className={getOccupancyColor(hostel.occupancyStatus)} variant="secondary">
                                  {hostel.occupancyStatus}
                                </Badge>
                                {hostel.verified && (
                                  <Badge variant="outline">
                                    <UserCheck className="h-3 w-3 mr-1" />
                                    Verified
                                  </Badge>
                                )}
                              </div>
                              
                              <div className="grid grid-cols-3 gap-4 text-sm">
                                <div>
                                  <span className="text-muted-foreground">Capacity: </span>
                                  <span className="font-medium">{hostel.accommodation.capacity}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Established: </span>
                                  <span className="font-medium">{hostel.established}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Rooms: </span>
                                  <span className="font-medium">{hostel.accommodation.totalRooms}</span>
                                </div>
                              </div>
                              
                              <div className="flex items-center justify-between">
                                <div className="text-sm">
                                  <span className="text-muted-foreground">Nearby: </span>
                                  {hostel.location.nearbyUniversities.slice(0, 2).map(uni => uni.name).join(', ')}
                                </div>
                                
                                <div className="flex space-x-2">
                                  <Button size="sm" onClick={() => openDetails(hostel.id)}>
                                    <Eye className="mr-2 h-4 w-4" />
                                    View Details
                                  </Button>
                                  <Button variant="outline" size="sm">
                                    <Phone className="mr-2 h-4 w-4" />
                                    Contact
                                  </Button>
                                  <Button 
                                    variant="outline" 
                                    size="sm"
                                    onClick={() => compareList.includes(hostel.id) 
                                      ? removeFromCompare(hostel.id) 
                                      : addToCompare(hostel.id)
                                    }
                                  >
                                    <GitCompare className="h-4 w-4" />
                                  </Button>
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

      {/* Safety & Trust Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Safe & Trusted Housing</h2>
            <p className="text-lg text-muted-foreground mb-8">
              All hostels undergo thorough verification and safety inspections
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6">
                <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Verified Hostels</h3>
                <p className="text-sm text-muted-foreground">
                  All listed hostels are personally verified by our team for safety and authenticity.
                </p>
              </Card>
              <Card className="p-6">
                <UserCheck className="h-12 w-12 text-success mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Student Reviews</h3>
                <p className="text-sm text-muted-foreground">
                  Real reviews from students who have stayed there. Honest feedback you can trust.
                </p>
              </Card>
              <Card className="p-6">
                <Award className="h-12 w-12 text-info mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Safety Ratings</h3>
                <p className="text-sm text-muted-foreground">
                  Professional safety inspections with A-D ratings for security and facilities.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Admin Edit Hostel Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Hostel</DialogTitle>
            <DialogDescription>Update basic hostel information</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Type</Label>
              <Select value={editForm.type} onValueChange={(v) => setEditForm({ ...editForm, type: v as any })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="boys">Boys</SelectItem>
                  <SelectItem value="girls">Girls</SelectItem>
                  <SelectItem value="co-ed">Co-ed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>City</Label>
              <Input value={editForm.city} onChange={(e) => setEditForm({ ...editForm, city: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Area</Label>
              <Input value={editForm.area} onChange={(e) => setEditForm({ ...editForm, area: e.target.value })} />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setEditOpen(false)}>Cancel</Button>
            <Button onClick={saveEditHostel}>Save</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Hostel Details Dialog */}
      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{detail?.hostel?.name || 'Hostel Details'}</DialogTitle>
            <DialogDescription>
              {detail?.hostel?.location?.address}, {detail?.hostel?.location?.city}
            </DialogDescription>
          </DialogHeader>
          {detail?.hostel ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {detail.hostel.images?.slice(0,6).map((src: string) => (
                  <img key={src} src={src} alt={detail.hostel.name} className="w-full h-32 object-cover rounded bg-muted" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">{detail.hostel.description}</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-muted-foreground">Monthly Rent</div>
                  <div className="font-medium">{formatCurrency(detail.hostel.pricing.monthlyRent)}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Security Deposit</div>
                  <div className="font-medium">{formatCurrency(detail.hostel.pricing.securityDeposit)}</div>
                </div>
              </div>
              <div>
                <div className="text-sm font-medium mb-1">Amenities</div>
                <div className="flex flex-wrap gap-1 text-xs">
                  {detail.hostel.amenities.basic.concat(detail.hostel.amenities.premium || []).slice(0,8).map((a: string) => (
                    <Badge key={a} variant="outline">{a}</Badge>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div>Loading...</div>
          )}
        </DialogContent>
      </Dialog>

      {/* Compare Hostels Sticky Bar */}
      {compareList.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-primary text-primary-foreground p-4 shadow-lg">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="font-medium">
                  {compareList.length} hostels selected for comparison
                </span>
                <Button variant="secondary" size="sm" onClick={() => setCompareList([])}>
                  Clear All
                </Button>
              </div>
              {compareList.length >= 2 && (
                <Button variant="secondary">
                  <GitCompare className="mr-2 h-4 w-4" />
                  Compare Hostels
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-purple">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready to Find Your Home Away From Home?
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Browse verified hostels, read real student reviews, and book your 
              perfect accommodation near your university.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                <Search className="mr-2 h-5 w-5" />
                Start Your Search
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary">
                <Plus className="mr-2 h-5 w-5" />
                List Your Hostel
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
