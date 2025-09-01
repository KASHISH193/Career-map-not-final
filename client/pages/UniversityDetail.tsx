import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import Navigation from "@/components/Navigation";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";
import {
  Building,
  MapPin,
  Users,
  GraduationCap,
  Star,
  Calendar,
  DollarSign,
  Phone,
  Mail,
  ExternalLink,
  Heart,
  ArrowLeft,
  Loader2,
  Award,
  Home,
  BookOpen,
  TrendingUp,
  Clock,
  CheckCircle,
  Globe,
  FileText,
  Wifi,
  Car,
  Utensils,
  Dumbbell,
  Library,
  Microscope,
  Pencil,
  Trash
} from "lucide-react";

// Import the same interfaces from Universities.tsx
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

export default function UniversityDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [university, setUniversity] = useState<University | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [editOpen, setEditOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    shortName: "",
    type: "public" as "public" | "private",
    city: "",
    province: "",
    established: new Date().getFullYear(),
    rankingNational: 1,
    rankingHec: "W",
    campuses: "",
    website: "",
    logo: "",
    image: "",
    description: "",
    faculties: "",
    totalPrograms: 0,
    totalStudents: 0,
    facultyCount: 0,
    minIntermediate: 0,
    minMatric: 0,
    entranceTest: "",
    applicationDeadline: new Date().toISOString().slice(0,10),
    semesterStart: new Date().toISOString().slice(0,10),
    facilities: "",
    hostelAvailable: false,
    contactPhone: "",
    contactEmail: "",
    contactAddress: "",
    lat: 0,
    lng: 0,
    ratingOverall: 0,
    ratingAcademics: 0,
    ratingFaculty: 0,
    ratingFacilities: 0,
    ratingPlacement: 0,
  });

  useEffect(() => {
    if (id) {
      fetchUniversity(id);
    }
  }, [id]);

  const fetchUniversity = async (universityId: string) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/universities/${universityId}`);
      if (response.ok) {
        const data: University = await response.json();
        setUniversity(data);
        setEditForm({
          name: data.name,
          shortName: data.shortName,
          type: data.type,
          city: data.city,
          province: data.province,
          established: data.established,
          rankingNational: data.ranking.national,
          rankingHec: data.ranking.hec,
          campuses: data.campuses.join(", "),
          website: data.website,
          logo: data.logo,
          image: data.image,
          description: data.description,
          faculties: data.faculties.join(", "),
          totalPrograms: data.totalPrograms,
          totalStudents: data.totalStudents,
          facultyCount: data.facultyCount,
          minIntermediate: data.admissionRequirements.minimumMarks.intermediate,
          minMatric: data.admissionRequirements.minimumMarks.matric,
          entranceTest: data.admissionRequirements.entranceTest || "",
          applicationDeadline: data.admissionRequirements.applicationDeadline,
          semesterStart: data.admissionRequirements.semesterStart,
          facilities: data.facilities.join(", "),
          hostelAvailable: data.hostelAvailable,
          contactPhone: data.contact.phone,
          contactEmail: data.contact.email,
          contactAddress: data.contact.address,
          lat: data.coordinates.lat,
          lng: data.coordinates.lng,
          ratingOverall: data.rating.overall,
          ratingAcademics: data.rating.academics,
          ratingFaculty: data.rating.faculty,
          ratingFacilities: data.rating.facilities,
          ratingPlacement: data.rating.placement,
        });
      }
    } catch (error) {
      console.error('Error fetching university:', error);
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

  const getFacilityIcon = (facility: string) => {
    const facilityIcons: Record<string, any> = {
      'Library': Library,
      'Central Library': Library,
      'Rausing Library': Library,
      'Medical Library': Library,
      'Labs': Microscope,
      'Research Labs': Microscope,
      'Computer Labs': Microscope,
      'Engineering Labs': Microscope,
      'Sports Complex': Dumbbell,
      'Sports Ground': Dumbbell,
      'Sports Facilities': Dumbbell,
      'Hostels': Home,
      'Hostel': Home,
      'Cafeterias': Utensils,
      'Food Court': Utensils,
      'Medical Center': Award,
      'Health Center': Award,
      'University Hospital': Award,
      'Parking': Car,
      'WiFi': Wifi,
      'Auditorium': Building,
      'Mosque': Building,
      'Workshop': Building
    };
    
    return facilityIcons[facility] || Building;
  };

  const saveChanges = async () => {
    if (!user || user.role !== 'admin' || !university) return;
    setSaving(true);
    try {
      const payload: Partial<University> = {
        name: editForm.name,
        shortName: editForm.shortName,
        type: editForm.type,
        city: editForm.city,
        province: editForm.province,
        established: Number(editForm.established),
        ranking: { national: Number(editForm.rankingNational), hec: editForm.rankingHec },
        campuses: editForm.campuses.split(',').map(s => s.trim()).filter(Boolean),
        website: editForm.website,
        logo: editForm.logo,
        image: editForm.image,
        description: editForm.description,
        faculties: editForm.faculties.split(',').map(s => s.trim()).filter(Boolean),
        totalPrograms: Number(editForm.totalPrograms),
        totalStudents: Number(editForm.totalStudents),
        facultyCount: Number(editForm.facultyCount),
        admissionRequirements: {
          minimumMarks: { intermediate: Number(editForm.minIntermediate), matric: Number(editForm.minMatric) },
          entranceTest: editForm.entranceTest || null,
          applicationDeadline: editForm.applicationDeadline,
          semesterStart: editForm.semesterStart,
        },
        programs: university.programs,
        facilities: editForm.facilities.split(',').map(s => s.trim()).filter(Boolean),
        hostelAvailable: !!editForm.hostelAvailable,
        scholarships: university.scholarships,
        contact: { phone: editForm.contactPhone, email: editForm.contactEmail, address: editForm.contactAddress },
        coordinates: { lat: Number(editForm.lat), lng: Number(editForm.lng) },
        rating: { overall: Number(editForm.ratingOverall), academics: Number(editForm.ratingAcademics), faculty: Number(editForm.ratingFaculty), facilities: Number(editForm.ratingFacilities), placement: Number(editForm.ratingPlacement), reviews: university.rating.reviews },
      };
      const res = await fetch(`/api/universities/${university.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(payload) });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        toast({ title: 'Failed to update university', description: data?.message || `Status ${res.status}`, variant: 'destructive' });
        return;
      }
      toast({ title: 'Saved changes' });
      setEditOpen(false);
      await fetchUniversity(university.id);
    } catch (e: any) {
      toast({ title: 'Error', description: e?.message || 'Unable to save changes', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const deleteUniversity = async () => {
    if (!user || user.role !== 'admin' || !university) return;
    if (!confirm('Delete this university?')) return;
    try {
      const res = await fetch(`/api/universities/${university.id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.success === false) {
        toast({ title: 'Failed to delete', description: data?.message || `Status ${res.status}`, variant: 'destructive' });
        return;
      }
      toast({ title: 'University deleted' });
      navigate('/universities');
    } catch (e: any) {
      toast({ title: 'Error', description: e?.message || 'Unable to delete', variant: 'destructive' });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin mr-2" />
          <span>Loading university details...</span>
        </div>
      </div>
    );
  }

  if (!university) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-20">
          <Card className="p-12 text-center">
            <CardContent>
              <Building className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">University Not Found</h3>
              <p className="text-muted-foreground mb-6">
                The university you're looking for doesn't exist or has been removed.
              </p>
              <Button asChild>
                <Link to="/universities">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Universities
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* University Header */}
      <section className="py-12 bg-gradient-to-br from-primary/5 via-background to-info/5">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Back Button */}
            <div className="mb-8">
              <Button variant="ghost" asChild>
                <Link to="/universities">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Universities
                </Link>
              </Button>
            </div>

            <Card className="p-8">
              <div className="flex items-center justify-between mb-4">
                <div />
                {user?.role === 'admin' && (
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline" onClick={() => setEditOpen(true)}>
                      <Pencil className="h-4 w-4 mr-2" /> Edit University
                    </Button>
                    <Button size="sm" variant="destructive" onClick={deleteUniversity}>
                      <Trash className="h-4 w-4 mr-2" /> Delete
                    </Button>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* University Info */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="flex items-start space-x-6">
                    <Avatar className="h-24 w-24">
                      <AvatarImage src={university.logo} alt={university.shortName} />
                      <AvatarFallback className="text-2xl font-bold bg-primary text-primary-foreground">
                        {university.shortName}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1 space-y-4">
                      <div>
                        <div className="flex items-center space-x-3 mb-2">
                          <Badge variant={university.type === 'public' ? 'default' : 'secondary'}>
                            {university.type}
                          </Badge>
                          <Badge variant="outline">
                            Rank #{university.ranking.national}
                          </Badge>
                          <Badge variant="outline">
                            HEC {university.ranking.hec}
                          </Badge>
                        </div>
                        <h1 className="text-3xl font-bold text-foreground">{university.name}</h1>
                        <p className="text-lg text-muted-foreground flex items-center mt-2">
                          <MapPin className="h-4 w-4 mr-2" />
                          {university.city}, {university.province}
                        </p>
                      </div>
                      
                      <p className="text-muted-foreground">{university.description}</p>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-primary">{university.totalStudents.toLocaleString()}</div>
                          <div className="text-muted-foreground">Students</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-info">{university.totalPrograms}</div>
                          <div className="text-muted-foreground">Programs</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-success">{university.facultyCount}</div>
                          <div className="text-muted-foreground">Faculty</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-warning">{university.established}</div>
                          <div className="text-muted-foreground">Established</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions & Rating */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Overall Rating</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center mb-4">
                        <div className="text-4xl font-bold text-primary mb-2">
                          {university.rating.overall}
                        </div>
                        <div className="flex justify-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-5 w-5 ${
                                i < Math.floor(university.rating.overall)
                                  ? 'fill-warning text-warning'
                                  : 'text-muted-foreground'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Academics</span>
                          <div className="flex items-center space-x-2">
                            <Progress value={university.rating.academics * 20} className="w-20 h-2" />
                            <span className="text-sm font-medium w-8">{university.rating.academics}</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Faculty</span>
                          <div className="flex items-center space-x-2">
                            <Progress value={university.rating.faculty * 20} className="w-20 h-2" />
                            <span className="text-sm font-medium w-8">{university.rating.faculty}</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Facilities</span>
                          <div className="flex items-center space-x-2">
                            <Progress value={university.rating.facilities * 20} className="w-20 h-2" />
                            <span className="text-sm font-medium w-8">{university.rating.facilities}</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Placement</span>
                          <div className="flex items-center space-x-2">
                            <Progress value={university.rating.placement * 20} className="w-20 h-2" />
                            <span className="text-sm font-medium w-8">{university.rating.placement}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button className="w-full" asChild>
                        <a href={university.website} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Visit Website
                        </a>
                      </Button>
                      <Button variant="outline" className="w-full">
                        <Heart className="mr-2 h-4 w-4" />
                        Save to Favorites
                      </Button>
                      <Button variant="outline" className="w-full">
                        <FileText className="mr-2 h-4 w-4" />
                        Download Brochure
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Detailed Information Tabs */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="programs">Programs</TabsTrigger>
                <TabsTrigger value="admission">Admission</TabsTrigger>
                <TabsTrigger value="facilities">Facilities</TabsTrigger>
                <TabsTrigger value="scholarships">Scholarships</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <Card>
                    <CardHeader>
                      <CardTitle>About {university.shortName}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p>{university.description}</p>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold mb-2">Type</h4>
                          <p className="text-muted-foreground capitalize">{university.type}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Established</h4>
                          <p className="text-muted-foreground">{university.established}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Campuses</h4>
                          <p className="text-muted-foreground">{university.campuses.join(', ')}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">HEC Recognition</h4>
                          <p className="text-muted-foreground">Category {university.ranking.hec}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Contact Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>{university.contact.phone}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span>{university.contact.email}</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                        <span>{university.contact.address}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        <a href={university.website} target="_blank" rel="noopener noreferrer" 
                           className="text-primary hover:underline">
                          {university.website}
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Faculties & Departments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                      {university.faculties.map((faculty) => (
                        <Badge key={faculty} variant="secondary" className="p-2 text-center">
                          {faculty}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Programs Tab */}
              <TabsContent value="programs" className="space-y-8">
                <div className="space-y-8">
                  {/* Undergraduate Programs */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Undergraduate Programs</CardTitle>
                      <CardDescription>
                        {university.programs.undergraduate.length} programs available
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {university.programs.undergraduate.map((program, index) => (
                          <Card key={index} className="p-4">
                            <div className="space-y-3">
                              <div className="flex justify-between items-start">
                                <h4 className="font-semibold">{program.degree} {program.name}</h4>
                                <Badge variant="outline">{program.duration}</Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">{program.department}</p>
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span>Semester Fee:</span>
                                  <span className="font-medium">{formatCurrency(program.feeStructure.semesterFee)}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Total Fee:</span>
                                  <span className="font-medium">{formatCurrency(program.feeStructure.totalFee)}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Available Seats:</span>
                                  <span className="font-medium">{program.seats}</span>
                                </div>
                              </div>
                              <p className="text-xs text-muted-foreground">{program.eligibility}</p>
                            </div>
                          </Card>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Graduate Programs */}
                  {university.programs.graduate.length > 0 && (
                    <Card>
                      <CardHeader>
                        <CardTitle>Graduate Programs</CardTitle>
                        <CardDescription>
                          {university.programs.graduate.length} programs available
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {university.programs.graduate.map((program, index) => (
                            <Card key={index} className="p-4">
                              <div className="space-y-3">
                                <div className="flex justify-between items-start">
                                  <h4 className="font-semibold">{program.degree} {program.name}</h4>
                                  <Badge variant="outline">{program.duration}</Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">{program.department}</p>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span>Semester Fee:</span>
                                    <span className="font-medium">{formatCurrency(program.feeStructure.semesterFee)}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Total Fee:</span>
                                    <span className="font-medium">{formatCurrency(program.feeStructure.totalFee)}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Available Seats:</span>
                                    <span className="font-medium">{program.seats}</span>
                                  </div>
                                </div>
                                <p className="text-xs text-muted-foreground">{program.eligibility}</p>
                              </div>
                            </Card>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </TabsContent>

              {/* Admission Tab */}
              <TabsContent value="admission" className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <Card>
                    <CardHeader>
                      <CardTitle>Admission Requirements</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">Minimum Marks Required</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span>Intermediate:</span>
                            <span className="font-medium">{university.admissionRequirements.minimumMarks.intermediate}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Matric:</span>
                            <span className="font-medium">{university.admissionRequirements.minimumMarks.matric}%</span>
                          </div>
                        </div>
                      </div>
                      
                      {university.admissionRequirements.entranceTest && (
                        <div>
                          <h4 className="font-semibold mb-2">Entrance Test</h4>
                          <p className="text-muted-foreground">{university.admissionRequirements.entranceTest}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Important Dates</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Application Deadline</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(university.admissionRequirements.applicationDeadline).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Semester Starts</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(university.admissionRequirements.semesterStart).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Facilities Tab */}
              <TabsContent value="facilities" className="space-y-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Campus Facilities</CardTitle>
                    <CardDescription>
                      Modern facilities to support your academic journey
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {university.facilities.map((facility) => {
                        const IconComponent = getFacilityIcon(facility);
                        return (
                          <div key={facility} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                            <IconComponent className="h-5 w-5 text-primary" />
                            <span>{facility}</span>
                          </div>
                        );
                      })}
                    </div>
                    
                    <Separator className="my-6" />
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Home className="h-5 w-5 text-primary" />
                        <span className="font-medium">Hostel Accommodation</span>
                      </div>
                      <Badge variant={university.hostelAvailable ? "default" : "secondary"}>
                        {university.hostelAvailable ? "Available" : "Not Available"}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Scholarships Tab */}
              <TabsContent value="scholarships" className="space-y-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Available Scholarships</CardTitle>
                    <CardDescription>
                      Financial assistance opportunities for deserving students
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {university.scholarships.map((scholarship, index) => (
                        <Card key={index} className="p-4">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <h4 className="font-semibold">{scholarship.name}</h4>
                              <Badge variant="outline" className="capitalize">
                                {scholarship.type}
                              </Badge>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Amount:</span>
                                <span className="font-medium">{scholarship.amount}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Eligibility:</span>
                                <p className="text-sm mt-1">{scholarship.eligibility}</p>
                              </div>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Reviews Tab */}
              <TabsContent value="reviews" className="space-y-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Student Reviews</CardTitle>
                    <CardDescription>
                      What current and former students say about {university.shortName}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {university.rating.reviews.map((review) => (
                        <Card key={review.id} className="p-4">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <div>
                                <h4 className="font-medium">{review.studentName}</h4>
                                <p className="text-sm text-muted-foreground">
                                  {review.program} • Class of {review.year}
                                </p>
                              </div>
                              <div className="flex items-center space-x-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < review.rating
                                        ? 'fill-warning text-warning'
                                        : 'text-muted-foreground'
                                    }`}
                                  />
                                ))}
                                <span className="ml-2 text-sm font-medium">{review.rating}.0</span>
                              </div>
                            </div>
                            <p className="text-muted-foreground">{review.comment}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(review.date).toLocaleDateString()}
                            </p>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Admin Edit Dialog */}
      {user?.role === 'admin' && (
        <Dialog open={editOpen} onOpenChange={setEditOpen}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>Edit University</DialogTitle>
              <DialogDescription>Update the university details below.</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[70vh] overflow-auto pr-2">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Short Name</Label>
                <Input value={editForm.shortName} onChange={(e) => setEditForm({ ...editForm, shortName: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={editForm.type} onValueChange={(v: any) => setEditForm({ ...editForm, type: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Public</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>City</Label>
                <Input value={editForm.city} onChange={(e) => setEditForm({ ...editForm, city: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Province</Label>
                <Input value={editForm.province} onChange={(e) => setEditForm({ ...editForm, province: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Established</Label>
                <Input type="number" value={editForm.established} onChange={(e) => setEditForm({ ...editForm, established: Number(e.target.value) })} />
              </div>
              <div className="space-y-2">
                <Label>Ranking (National)</Label>
                <Input type="number" value={editForm.rankingNational} onChange={(e) => setEditForm({ ...editForm, rankingNational: Number(e.target.value) })} />
              </div>
              <div className="space-y-2">
                <Label>Ranking (HEC)</Label>
                <Input value={editForm.rankingHec} onChange={(e) => setEditForm({ ...editForm, rankingHec: e.target.value })} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Campuses (comma separated)</Label>
                <Input value={editForm.campuses} onChange={(e) => setEditForm({ ...editForm, campuses: e.target.value })} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Website</Label>
                <Input value={editForm.website} onChange={(e) => setEditForm({ ...editForm, website: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Logo URL</Label>
                <Input value={editForm.logo} onChange={(e) => setEditForm({ ...editForm, logo: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Image URL</Label>
                <Input value={editForm.image} onChange={(e) => setEditForm({ ...editForm, image: e.target.value })} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Description</Label>
                <Input value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Faculties (comma separated)</Label>
                <Input value={editForm.faculties} onChange={(e) => setEditForm({ ...editForm, faculties: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Total Programs</Label>
                <Input type="number" value={editForm.totalPrograms} onChange={(e) => setEditForm({ ...editForm, totalPrograms: Number(e.target.value) })} />
              </div>
              <div className="space-y-2">
                <Label>Total Students</Label>
                <Input type="number" value={editForm.totalStudents} onChange={(e) => setEditForm({ ...editForm, totalStudents: Number(e.target.value) })} />
              </div>
              <div className="space-y-2">
                <Label>Faculty Count</Label>
                <Input type="number" value={editForm.facultyCount} onChange={(e) => setEditForm({ ...editForm, facultyCount: Number(e.target.value) })} />
              </div>
              <div className="space-y-2">
                <Label>Min Marks (Intermediate)</Label>
                <Input type="number" value={editForm.minIntermediate} onChange={(e) => setEditForm({ ...editForm, minIntermediate: Number(e.target.value) })} />
              </div>
              <div className="space-y-2">
                <Label>Min Marks (Matric)</Label>
                <Input type="number" value={editForm.minMatric} onChange={(e) => setEditForm({ ...editForm, minMatric: Number(e.target.value) })} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Entrance Test</Label>
                <Input value={editForm.entranceTest} onChange={(e) => setEditForm({ ...editForm, entranceTest: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Application Deadline</Label>
                <Input type="date" value={editForm.applicationDeadline} onChange={(e) => setEditForm({ ...editForm, applicationDeadline: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Semester Start</Label>
                <Input type="date" value={editForm.semesterStart} onChange={(e) => setEditForm({ ...editForm, semesterStart: e.target.value })} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Facilities (comma separated)</Label>
                <Input value={editForm.facilities} onChange={(e) => setEditForm({ ...editForm, facilities: e.target.value })} />
              </div>
              <div className="flex items-center gap-2 md:col-span-2">
                <Label>Hostel Available</Label>
                <Switch checked={editForm.hostelAvailable} onCheckedChange={(v) => setEditForm({ ...editForm, hostelAvailable: v })} />
              </div>
              <div className="space-y-2">
                <Label>Contact Phone</Label>
                <Input value={editForm.contactPhone} onChange={(e) => setEditForm({ ...editForm, contactPhone: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Contact Email</Label>
                <Input value={editForm.contactEmail} onChange={(e) => setEditForm({ ...editForm, contactEmail: e.target.value })} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Contact Address</Label>
                <Input value={editForm.contactAddress} onChange={(e) => setEditForm({ ...editForm, contactAddress: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Latitude</Label>
                <Input type="number" value={editForm.lat} onChange={(e) => setEditForm({ ...editForm, lat: Number(e.target.value) })} />
              </div>
              <div className="space-y-2">
                <Label>Longitude</Label>
                <Input type="number" value={editForm.lng} onChange={(e) => setEditForm({ ...editForm, lng: Number(e.target.value) })} />
              </div>
              <div className="space-y-2">
                <Label>Rating Overall</Label>
                <Input type="number" step="0.1" value={editForm.ratingOverall} onChange={(e) => setEditForm({ ...editForm, ratingOverall: Number(e.target.value) })} />
              </div>
              <div className="space-y-2">
                <Label>Rating Academics</Label>
                <Input type="number" step="0.1" value={editForm.ratingAcademics} onChange={(e) => setEditForm({ ...editForm, ratingAcademics: Number(e.target.value) })} />
              </div>
              <div className="space-y-2">
                <Label>Rating Faculty</Label>
                <Input type="number" step="0.1" value={editForm.ratingFaculty} onChange={(e) => setEditForm({ ...editForm, ratingFaculty: Number(e.target.value) })} />
              </div>
              <div className="space-y-2">
                <Label>Rating Facilities</Label>
                <Input type="number" step="0.1" value={editForm.ratingFacilities} onChange={(e) => setEditForm({ ...editForm, ratingFacilities: Number(e.target.value) })} />
              </div>
              <div className="space-y-2">
                <Label>Rating Placement</Label>
                <Input type="number" step="0.1" value={editForm.ratingPlacement} onChange={(e) => setEditForm({ ...editForm, ratingPlacement: Number(e.target.value) })} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditOpen(false)}>Cancel</Button>
              <Button disabled={saving} onClick={saveChanges}>{saving ? 'Saving...' : 'Save Changes'}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
