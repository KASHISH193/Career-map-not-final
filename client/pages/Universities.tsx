import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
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
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import Navigation from "@/components/Navigation";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";
import {
  Building,
  MapPin,
  Users,
  GraduationCap,
  Star,
  Search,
  Filter,
  Calendar,
  DollarSign,
  Phone,
  Mail,
  ExternalLink,
  Heart,
  GitCompare,
  Loader2,
  ArrowUpDown,
  BookOpen,
  Award,
  Home,
  TrendingUp,
  Eye,
  CheckCircle,
  Plus
} from "lucide-react";

interface University {
  id: string;
  name: string;
  shortName: string;
  type: 'public' | 'private';
  city: string;
  province: string;
  established: number;
  ranking: {
    national: number;
    hec: string;
  };
  campuses: string[];
  website: string;
  logo: string;
  image: string;
  description: string;
  faculties: string[];
  totalPrograms: number;
  totalStudents: number;
  facultyCount: number;
  admissionRequirements: {
    minimumMarks: {
      intermediate: number;
      matric: number;
    };
    entranceTest: string | null;
    applicationDeadline: string;
    semesterStart: string;
  };
  programs: {
    undergraduate: Program[];
    graduate: Program[];
    doctoral: Program[];
  };
  facilities: string[];
  hostelAvailable: boolean;
  scholarships: Scholarship[];
  contact: {
    phone: string;
    email: string;
    address: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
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

interface UniversitiesResponse {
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

export default function Universities() {
  const [universities, setUniversities] = useState<University[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedField, setSelectedField] = useState("");
  const [sortBy, setSortBy] = useState("ranking");
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState<any>(null);
  const [filters, setFilters] = useState<any>(null);
  const [compareList, setCompareList] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [createOpen, setCreateOpen] = useState(false);
  const [createForm, setCreateForm] = useState({ name: "", shortName: "", city: "", type: "public" as "public" | "private" });
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    fetchUniversities();
  }, [searchTerm, selectedCity, selectedType, selectedField, sortBy, currentPage]);

  const fetchUniversities = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '9',
        sortBy
      });
      
      if (searchTerm) params.append('search', searchTerm);
      if (selectedCity) params.append('city', selectedCity);
      if (selectedType) params.append('type', selectedType);
      if (selectedField) params.append('field', selectedField);

      const response = await fetch(`/api/universities?${params}`);
      const data: UniversitiesResponse = await response.json();
      
      setUniversities(data.universities);
      setPagination(data.pagination);
      setFilters(data.filters);
    } catch (error) {
      console.error('Error fetching universities:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleFilterChange = (filterType: string, value: string) => {
    // Convert 'all' values to empty strings for API filtering
    const apiValue = value === 'all' ? '' : value;
    if (filterType === 'city') setSelectedCity(apiValue);
    if (filterType === 'type') setSelectedType(apiValue);
    if (filterType === 'field') setSelectedField(apiValue);
    setCurrentPage(1);
  };

  const handleSort = (value: string) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const addToCompare = (universityId: string) => {
    if (compareList.length < 3 && !compareList.includes(universityId)) {
      setCompareList([...compareList, universityId]);
    }
  };

  const removeFromCompare = (universityId: string) => {
    setCompareList(compareList.filter(id => id !== universityId));
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCity("");
    setSelectedType("");
    setSelectedField("");
    setSortBy("ranking");
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-info/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-4">
              <Building className="w-4 h-4 mr-2" />
              500+ Universities Across Pakistan
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Discover Your Dream
              <span className="text-primary block">University</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Explore comprehensive information about universities across Pakistan. Compare programs, 
              fees, facilities, and make informed decisions about your academic future.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
              {/* Search */}
              <div className="md:col-span-2 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search universities, cities, or programs..."
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* City Filter */}
              <Select value={selectedCity || 'all'} onValueChange={(value) => handleFilterChange('city', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="All Cities" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cities</SelectItem>
                  {filters?.cities.map((city: string) => (
                    <SelectItem key={city} value={city}>{city}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Type Filter */}
              <Select value={selectedType || 'all'} onValueChange={(value) => handleFilterChange('type', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="public">Public</SelectItem>
                  <SelectItem value="private">Private</SelectItem>
                </SelectContent>
              </Select>

              {/* Field Filter */}
              <Select value={selectedField || 'all'} onValueChange={(value) => handleFilterChange('field', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="All Fields" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Fields</SelectItem>
                  {filters?.fields.map((field: string) => (
                    <SelectItem key={field} value={field}>{field}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Sort and View Options */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Label className="text-sm">Sort by:</Label>
                  <Select value={sortBy} onValueChange={handleSort}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ranking">Ranking</SelectItem>
                      <SelectItem value="rating">Rating</SelectItem>
                      <SelectItem value="name">Name</SelectItem>
                      <SelectItem value="established">Established</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                {(searchTerm || selectedCity || selectedType || selectedField) && (
                  <Button variant="outline" size="sm" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                )}
              </div>

              <div className="flex items-center space-x-2">
                {compareList.length > 0 && (
                  <Badge variant="secondary" className="px-3 py-1">
                    {compareList.length} selected for comparison
                  </Badge>
                )}
                <span className="text-sm text-muted-foreground">
                  {pagination?.totalUniversities} universities found
                </span>
                {user?.role === 'admin' && (
                  <Dialog open={createOpen} onOpenChange={setCreateOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm" className="ml-2">
                        <Plus className="h-4 w-4 mr-1" /> Add University
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add University</DialogTitle>
                        <DialogDescription>Provide the basic details to create a new university. You can edit full details later.</DialogDescription>
                      </DialogHeader>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-2">
                        <div className="space-y-2">
                          <Label>Name</Label>
                          <Input value={createForm.name} onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })} />
                        </div>
                        <div className="space-y-2">
                          <Label>Short Name</Label>
                          <Input value={createForm.shortName} onChange={(e) => setCreateForm({ ...createForm, shortName: e.target.value })} />
                        </div>
                        <div className="space-y-2">
                          <Label>City</Label>
                          <Input value={createForm.city} onChange={(e) => setCreateForm({ ...createForm, city: e.target.value })} />
                        </div>
                        <div className="space-y-2">
                          <Label>Type</Label>
                          <Select value={createForm.type} onValueChange={(v: any) => setCreateForm({ ...createForm, type: v })}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="public">Public</SelectItem>
                              <SelectItem value="private">Private</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
                        <Button disabled={creating || !createForm.name || !createForm.shortName || !createForm.city} onClick={async () => {
                          if (!user || user.role !== 'admin') return;
                          try {
                            setCreating(true);
                            const res = await fetch('/api/universities', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(createForm) });
                            const data = await res.json();
                            if (!res.ok || !data?.success) {
                              toast({ title: 'Failed to create university', description: data?.message || `Status ${res.status}`, variant: 'destructive' });
                              return;
                            }
                            toast({ title: 'University created' });
                            setCreateOpen(false);
                            setCreateForm({ name: "", shortName: "", city: "", type: "public" });
                            await fetchUniversities();
                            if (data.data?.id) navigate(`/universities/${data.data.id}`);
                          } catch (e: any) {
                            toast({ title: 'Error', description: e?.message || 'Unable to create university', variant: 'destructive' });
                          } finally {
                            setCreating(false);
                          }
                        }}>
                          {creating ? 'Creating...' : 'Create'}
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Universities Grid/List */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin mr-2" />
                <span>Loading universities...</span>
              </div>
            ) : universities.length === 0 ? (
              <Card className="p-12 text-center">
                <CardContent>
                  <Building className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No Universities Found</h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your search criteria or filters.
                  </p>
                  <Button onClick={clearFilters}>Clear All Filters</Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {universities.map((university) => (
                    <Card key={university.id} className="group hover:shadow-lg transition-all duration-300">
                      <CardHeader>
                        <div className="flex items-start space-x-4">
                          <Avatar className="h-16 w-16">
                            <AvatarImage src={university.logo} alt={university.shortName} />
                            <AvatarFallback className="text-lg font-bold bg-primary text-primary-foreground">
                              {university.shortName}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <Badge variant={university.type === 'public' ? 'default' : 'secondary'}>
                                {university.type}
                              </Badge>
                              <div className="flex items-center space-x-1">
                                <Star className="h-4 w-4 fill-warning text-warning" />
                                <span className="text-sm font-medium">{university.rating.overall}</span>
                              </div>
                            </div>
                            <CardTitle className="text-lg group-hover:text-primary transition-colors">
                              {university.name}
                            </CardTitle>
                            <CardDescription className="flex items-center mt-1">
                              <MapPin className="h-3 w-3 mr-1" />
                              {university.city}, {university.province}
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      
                      <CardContent>
                        <div className="space-y-4">
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {university.description}
                          </p>
                          
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="flex items-center space-x-2">
                              <TrendingUp className="h-4 w-4 text-muted-foreground" />
                              <span>Rank #{university.ranking.national}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Users className="h-4 w-4 text-muted-foreground" />
                              <span>{(university.totalStudents / 1000).toFixed(0)}K students</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <BookOpen className="h-4 w-4 text-muted-foreground" />
                              <span>{university.totalPrograms} programs</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <span>Est. {university.established}</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1">
                            {university.faculties.slice(0, 3).map((faculty) => (
                              <Badge key={faculty} variant="outline" className="text-xs">
                                {faculty}
                              </Badge>
                            ))}
                            {university.faculties.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{university.faculties.length - 3} more
                              </Badge>
                            )}
                          </div>

                          <div className="text-sm">
                            <div className="flex justify-between mb-1">
                              <span className="text-muted-foreground">Fee Range:</span>
                              <span className="font-medium">
                                {formatCurrency(Math.min(...university.programs.undergraduate.map(p => p.feeStructure.semesterFee)))} - 
                                {formatCurrency(Math.max(...university.programs.undergraduate.map(p => p.feeStructure.semesterFee)))}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Application Deadline:</span>
                              <span className="font-medium">
                                {new Date(university.admissionRequirements.applicationDeadline).toLocaleDateString()}
                              </span>
                            </div>
                          </div>

                          <div className="flex space-x-2 pt-2">
                            <Button size="sm" className="flex-1" asChild>
                              <Link to={`/universities/${university.id}`}>
                                <Eye className="mr-2 h-4 w-4" />
                                View Details
                              </Link>
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => compareList.includes(university.id) 
                                ? removeFromCompare(university.id) 
                                : addToCompare(university.id)
                              }
                              disabled={!compareList.includes(university.id) && compareList.length >= 3}
                            >
                              {compareList.includes(university.id) ? (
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

      {/* Compare Universities Sticky Bar */}
      {compareList.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-primary text-primary-foreground p-4 shadow-lg">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="font-medium">
                  {compareList.length} universities selected for comparison
                </span>
                <Button variant="secondary" size="sm" onClick={() => setCompareList([])}>
                  Clear All
                </Button>
              </div>
              {compareList.length >= 2 && (
                <Button variant="secondary">
                  <GitCompare className="mr-2 h-4 w-4" />
                  Compare Universities
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
