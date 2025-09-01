import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/Navigation";
import EditProfileModal from "@/components/EditProfileModal";
import { useAuth } from "@/contexts/AuthContext";
import {
  User,
  MapPin,
  GraduationCap,
  Target,
  BookOpen,
  Upload,
  Download,
  Star,
  Calendar,
  Edit,
  Settings,
  Award,
  TrendingUp,
  Users,
  MessageCircle,
  Share,
  Heart,
  Eye,
  Clock,
  CheckCircle,
  FileText,
  Image,
  Video,
  Building,
  Mail,
  Phone
} from "lucide-react";

interface StudentData {
  name: string;
  email: string;
  phone: string;
  city: string;
  classLevel: string;
  university: string;
  department: string;
  semester: string;
  cgpa: string;
  interestedField: string;
  careerPath: string;
  joinDate: string;
  profileCompletion: number;
  totalNotes: number;
  sharedResources: number;
  mentorSessions: number;
  achievements: number;
  bio?: string;
  skills?: string[];
  dateOfBirth?: string;
  profileImage?: string;
}

export default function StudentProfile() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  // Initialize with logged-in user's name and prompt to complete details
  const [studentData, setStudentData] = useState<StudentData>({
    name: user ? `${user.firstName} ${user.lastName}`.trim() : "",
    email: user?.email || "",
    phone: "",
    city: "",
    classLevel: "",
    university: "",
    department: "",
    semester: "",
    cgpa: "",
    interestedField: "",
    careerPath: "",
    joinDate: new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' }),
    profileCompletion: 10,
    totalNotes: 0,
    sharedResources: 0,
    mentorSessions: 0,
    achievements: 0
  });

  const handleSaveProfile = (updatedData: StudentData) => {
    setStudentData(updatedData);
    toast({
      title: "Profile Updated!",
      description: "Your profile has been successfully updated.",
    });
  };

  const handleEditProfile = () => {
    setIsEditModalOpen(true);
  };

  const handleUploadNotes = () => {
    setIsUploadModalOpen(true);
  };

  const handleNotesUploaded = (files: any[], metadata: any) => {
    // Create new note entries for each uploaded file
    const newNotes = files.map((uploadFile, index) => ({
      id: Date.now() + index,
      subject: metadata.subject,
      title: metadata.title + (files.length > 1 ? ` (${index + 1})` : ''),
      type: uploadFile.file.type.includes('image') ? 'image' :
            uploadFile.file.type.includes('presentation') ? 'presentation' : 'document',
      uploadDate: new Date().toISOString().split('T')[0],
      size: (uploadFile.file.size / (1024 * 1024)).toFixed(1) + ' MB',
      views: 0,
      likes: 0,
      description: metadata.description,
      tags: metadata.tags,
      visibility: metadata.visibility
    }));

    // Add new notes to the beginning of the array
    setSavedNotes(prev => [...newNotes, ...prev]);

    // Here you would typically save to backend
    toast({
      title: "Notes Uploaded Successfully!",
      description: `${files.length} file(s) uploaded for ${metadata.subject}`,
    });

    // Update the notes count in student data
    setStudentData(prev => ({
      ...prev,
      totalNotes: prev.totalNotes + files.length
    }));
  };

  const [savedNotes, setSavedNotes] = useState([
    // Start with empty state to showcase upload functionality
    // {
    //   id: 1,
    //   subject: "Data Structures",
    //   title: "Binary Trees Implementation",
    //   type: "document",
    //   uploadDate: "2024-01-15",
    //   size: "2.4 MB",
    //   views: 156,
    //   likes: 23
    // },
    // {
    //   id: 2,
    //   subject: "Database Systems",
    //   title: "SQL Query Optimization",
    //   type: "document",
    //   uploadDate: "2024-01-12",
    //   size: "1.8 MB",
    //   views: 89,
    //   likes: 15
    // },
    // {
    //   id: 3,
    //   subject: "Software Engineering",
    //   title: "SDLC Methodologies",
    //   type: "presentation",
    //   uploadDate: "2024-01-10",
    //   size: "5.2 MB",
    //   views: 134,
    //   likes: 28
    // }
  ]);

  const sharedResources = [
    {
      id: 1,
      title: "Complete Java Programming Guide",
      type: "book",
      category: "Programming",
      downloads: 45,
      rating: 4.8,
      uploadDate: "2024-01-08"
    },
    {
      id: 2,
      title: "Algorithm Design Patterns",
      type: "notes",
      category: "Computer Science",
      downloads: 32,
      rating: 4.6,
      uploadDate: "2024-01-05"
    }
  ];

  const recentActivity = [
    {
      id: 1,
      action: "Uploaded new notes",
      subject: "Data Structures",
      time: "2 hours ago",
      icon: Upload
    },
    {
      id: 2,
      action: "Joined mentor session",
      subject: "Career Guidance",
      time: "1 day ago",
      icon: Users
    },
    {
      id: 3,
      action: "Shared resource",
      subject: "Java Programming",
      time: "3 days ago",
      icon: Share
    },
    {
      id: 4,
      action: "Updated career path",
      subject: "Software Development",
      time: "1 week ago",
      icon: Target
    }
  ];

  const achievements = [
    {
      title: "Top Contributor",
      description: "Shared 10+ helpful resources",
      icon: Award,
      date: "Jan 2024",
      color: "bg-warning/10 text-warning"
    },
    {
      title: "Note Master",
      description: "Uploaded 20+ study notes",
      icon: BookOpen,
      date: "Dec 2023",
      color: "bg-primary/10 text-primary"
    },
    {
      title: "Mentor Favorite",
      description: "Highly rated by mentors",
      icon: Star,
      date: "Dec 2023",
      color: "bg-success/10 text-success"
    },
    {
      title: "Early Adopter",
      description: "Joined CareerMap in first month",
      icon: TrendingUp,
      date: "Sep 2022",
      color: "bg-info/10 text-info"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Minimal Name + Prompt */}
      <section className="py-6">
        <div className="container mx-auto px-4">
          <Card className="max-w-3xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl">{studentData.name}</CardTitle>
              <CardDescription>Complete your profile to get personalized recommendations.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={handleEditProfile}>
                <Edit className="mr-2 h-4 w-4" />
                Complete Profile
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Profile Header */}
      <section className="py-12 bg-gradient-to-br from-primary/5 via-background to-info/5">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              {/* Profile Info */}
              <Card className="flex-1">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row gap-6 items-start">
                    <Avatar className="h-24 w-24">
                      <AvatarImage src="/placeholder.svg" alt={studentData.name} />
                      <AvatarFallback className="text-2xl font-bold bg-primary text-primary-foreground">
                        {studentData.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1 space-y-4">
                      <div>
                        <h1 className="text-3xl font-bold text-foreground">{studentData.name}</h1>
                        <p className="text-lg text-muted-foreground">{studentData.careerPath}</p>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span>{studentData.email}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span>{studentData.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>{studentData.city}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Building className="h-4 w-4 text-muted-foreground" />
                          <span>{studentData.university}</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary">{studentData.classLevel}</Badge>
                        <Badge variant="outline">{studentData.interestedField}</Badge>
                        <Badge className="bg-success/10 text-success">{studentData.semester}</Badge>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <Button size="sm" className="w-full" onClick={handleEditProfile}>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Profile
                      </Button>
                      <Button variant="outline" size="sm" className="w-full">
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
              
              {/* Profile Stats */}
              <Card className="w-full lg:w-80">
                <CardHeader>
                  <CardTitle className="text-lg">Profile Completion</CardTitle>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Progress</span>
                        <span className="font-medium">{studentData.profileCompletion}%</span>
                      </div>
                      <Progress value={studentData.profileCompletion} className="h-3" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-primary">{studentData.totalNotes}</div>
                        <div className="text-xs text-muted-foreground">Saved Notes</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-info">{studentData.sharedResources}</div>
                        <div className="text-xs text-muted-foreground">Shared Resources</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-success">{studentData.mentorSessions}</div>
                        <div className="text-xs text-muted-foreground">Mentor Sessions</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-warning">{studentData.achievements}</div>
                        <div className="text-xs text-muted-foreground">Achievements</div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="achievements">Achievements</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Academic Information */}
                  <Card className="lg:col-span-2">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <GraduationCap className="mr-2 h-5 w-5" />
                        Academic Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold mb-2">University</h4>
                          <p className="text-muted-foreground">{studentData.university}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Department</h4>
                          <p className="text-muted-foreground">{studentData.department}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Current Semester</h4>
                          <p className="text-muted-foreground">{studentData.semester}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">CGPA</h4>
                          <p className="text-muted-foreground">{studentData.cgpa}/4.0</p>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold mb-3">Career Path Progression</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Profile Setup</span>
                            <CheckCircle className="h-4 w-4 text-success" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Career Assessment</span>
                            <CheckCircle className="h-4 w-4 text-success" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">University Selection</span>
                            <CheckCircle className="h-4 w-4 text-success" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Mentor Connection</span>
                            <div className="h-4 w-4 rounded-full border-2 border-muted-foreground"></div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Actions */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button className="w-full justify-start" onClick={handleEditProfile}>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Profile
                      </Button>
                      <Button variant="outline" className="w-full justify-start" asChild>
                        <Link to="/career-guidance">
                          <Target className="mr-2 h-4 w-4" />
                          Update Career Path
                        </Link>
                      </Button>
                      <Button variant="outline" className="w-full justify-start" asChild>
                        <Link to="/peer-support">
                          <Users className="mr-2 h-4 w-4" />
                          Find Mentor
                        </Link>
                      </Button>
                      <Button variant="outline" className="w-full justify-start" asChild>
                        <Link to="/universities">
                          <Building className="mr-2 h-4 w-4" />
                          Explore Universities
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>




              {/* Achievements Tab */}
              <TabsContent value="achievements" className="space-y-6">
                <h3 className="text-2xl font-bold">Achievements & Badges</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {achievements.map((achievement, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-start space-x-4">
                          <div className={`w-12 h-12 rounded-full ${achievement.color} flex items-center justify-center`}>
                            <achievement.icon className="h-6 w-6" />
                          </div>
                          <div className="flex-1">
                            <CardTitle className="text-lg">{achievement.title}</CardTitle>
                            <CardDescription className="mt-1">
                              {achievement.description}
                            </CardDescription>
                            <div className="flex items-center space-x-1 text-xs text-muted-foreground mt-2">
                              <Calendar className="h-3 w-3" />
                              <span>Earned in {achievement.date}</span>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Edit Profile Modal */}
      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        studentData={studentData}
        onSave={handleSaveProfile}
      />

    </div>
  );
}
