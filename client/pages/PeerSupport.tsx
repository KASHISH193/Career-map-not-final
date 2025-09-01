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
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Navigation from "@/components/Navigation";
import ChatDialog from "@/components/ChatDialog";
import ChatWindow from "@/components/ChatWindow";
import { AgreementWizard } from "@/components/AgreementWizard";
import TutorApplicationDialog from "@/components/TutorApplicationDialog";
import { useChat } from "@/hooks/useChat";
import { toast } from "sonner";
import {
  Users,
  MessageCircle,
  BookOpen,
  Star,
  Search,
  Filter,
  Calendar,
  Clock,
  MapPin,
  Heart,
  ThumbsUp,
  Eye,
  CheckCircle,
  Award,
  TrendingUp,
  Loader2,
  Plus,
  Video,
  DollarSign,
  Globe,
  MessageSquare,
  Bookmark,
  Share,
  ArrowRight,
  User,
  Zap,
  Target,
  Trophy,
  UserCheck,
  Phone,
  Mail,
  ExternalLink,
  FileText
} from "lucide-react";

interface Mentor {
  id: string;
  name: string;
  profileImage: string;
  university: string;
  department: string;
  year: string;
  specialties: string[];
  rating: number;
  totalSessions: number;
  responseTime: string;
  status: 'available' | 'busy' | 'offline';
  bio: string;
  experience: string[];
  achievements: string[];
  hourlyRate?: number;
  languages: string[];
  verified: boolean;
}

interface QAQuestion {
  id: string;
  title: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    university: string;
  };
  tags: string[];
  category: string;
  answers: Answer[];
  upvotes: number;
  views: number;
  createdAt: string;
  status: 'open' | 'answered' | 'closed';
}

interface Answer {
  id: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    university: string;
    verified: boolean;
  };
  upvotes: number;
  isAccepted: boolean;
  createdAt: string;
}

interface StudySession {
  id: string;
  title: string;
  description: string;
  host: {
    name: string;
    avatar: string;
    university: string;
  };
  subject: string;
  date: string;
  time: string;
  duration: string;
  maxParticipants: number;
  currentParticipants: number;
  type: 'group' | 'one-on-one';
  level: 'beginner' | 'intermediate' | 'advanced';
  price?: number;
  location: 'online' | 'physical';
  status: 'upcoming' | 'ongoing' | 'completed';
}

interface SuccessStory {
  id: string;
  title: string;
  story: string;
  author: {
    name: string;
    avatar: string;
    university: string;
    program: string;
  };
  mentor?: {
    name: string;
    university: string;
  };
  category: 'academic' | 'career' | 'personal';
  tags: string[];
  likes: number;
  createdAt: string;
  featured: boolean;
}

export default function PeerSupport() {
  const [activeTab, setActiveTab] = useState("mentors");
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [qaQuestions, setQAQuestions] = useState<QAQuestion[]>([]);
  const [studySessions, setStudySessions] = useState<StudySession[]>([]);
  const [successStories, setSuccessStories] = useState<SuccessStory[]>([]);
  const [loading, setLoading] = useState(true);

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("");
  const [selectedUniversity, setSelectedUniversity] = useState("");
  const [availability, setAvailability] = useState("");

  // Chat states
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [isChatDialogOpen, setIsChatDialogOpen] = useState(false);

  // Ask Question states
  const [isAskQuestionDialogOpen, setIsAskQuestionDialogOpen] = useState(false);
  const [isSubmittingQuestion, setIsSubmittingQuestion] = useState(false);
  const [questionForm, setQuestionForm] = useState({
    title: "",
    content: "",
    category: "",
    tags: ""
  });

  // Agreement Wizard states
  const [isAgreementWizardOpen, setIsAgreementWizardOpen] = useState(false);
  const [selectedMentorForAgreement, setSelectedMentorForAgreement] = useState<Mentor | null>(null);
  const [isTutorDialogOpen, setIsTutorDialogOpen] = useState(false);

  // Mock current user - in a real app, this would come from auth context
  const currentUser = {
    id: "user-123",
    name: "Student User"
  };

  const { activeChats, startChat, closeChat } = useChat({ currentUser });

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      switch (activeTab) {
        case 'mentors':
          const mentorsRes = await fetch('/api/mentors');
          const mentorsData = await mentorsRes.json();
          setMentors(mentorsData.mentors);
          break;
        case 'qa':
          const qaRes = await fetch('/api/qa-questions');
          const qaData = await qaRes.json();
          setQAQuestions(qaData.questions);
          break;
        case 'sessions':
          const sessionsRes = await fetch('/api/study-sessions');
          const sessionsData = await sessionsRes.json();
          setStudySessions(sessionsData.sessions);
          break;
        case 'stories':
          const storiesRes = await fetch('/api/success-stories');
          const storiesData = await storiesRes.json();
          setSuccessStories(storiesData.stories);
          break;
      }
    } catch (error) {
      console.error('Error fetching data:', error);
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

  const handleConnectToMentor = (mentor: Mentor) => {
    setSelectedMentor(mentor);
    setIsChatDialogOpen(true);
  };

  const handleStartChat = (mentor: Mentor) => {
    const roomId = startChat(mentor.id, mentor.name);
    if (roomId) {
      setSelectedMentor(mentor);
    }
  };

  const handleCreateAgreement = (mentor: Mentor) => {
    setSelectedMentorForAgreement(mentor);
    setIsAgreementWizardOpen(true);
  };

  const handleAskQuestion = () => {
    setIsAskQuestionDialogOpen(true);
  };

  const handleQuestionSubmit = async () => {
    if (!questionForm.title.trim() || !questionForm.content.trim()) {
      toast.error("Please fill in both title and content");
      return;
    }

    setIsSubmittingQuestion(true);
    try {
      const response = await fetch('/api/qa-questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: questionForm.title,
          content: questionForm.content,
          category: questionForm.category || "General",
          tags: questionForm.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
          author: {
            name: currentUser.name,
            avatar: "/avatars/default-user.jpg",
            university: "Your University"
          }
        })
      });

      if (response.ok) {
        const data = await response.json();
        // Add to questions list
        setQAQuestions(prev => [data.question, ...prev]);

        // Reset form and close dialog
        setQuestionForm({ title: "", content: "", category: "", tags: "" });
        setIsAskQuestionDialogOpen(false);

        toast.success("Question posted successfully!");
      } else {
        console.error('Failed to submit question');
        toast.error("Failed to post question. Please try again.");
      }
    } catch (error) {
      console.error('Error submitting question:', error);
      toast.error("An error occurred. Please check your connection and try again.");
    } finally {
      setIsSubmittingQuestion(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-success text-success-foreground';
      case 'busy': return 'bg-warning text-warning-foreground';
      case 'offline': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner': return 'bg-green-100 text-green-600';
      case 'intermediate': return 'bg-yellow-100 text-yellow-600';
      case 'advanced': return 'bg-red-100 text-red-600';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-success/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-4">
              <Users className="w-4 h-4 mr-2" />
              Connect with 2000+ Student Mentors
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Get Help From
              <span className="text-primary block">Peer Mentors & Tutors</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Connect with verified student mentors, join study groups, ask questions, 
              and share your academic journey with a supportive community.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" onClick={() => setActiveTab("mentors")}>
                <UserCheck className="mr-2 h-5 w-5" />
                Find a Mentor
              </Button>
              <Button variant="outline" size="lg" onClick={() => setActiveTab("qa")}>
                <MessageCircle className="mr-2 h-5 w-5" />
                Ask a Question
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">2000+</div>
                <div className="text-sm text-muted-foreground">Active Mentors</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-success">15,000+</div>
                <div className="text-sm text-muted-foreground">Sessions Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-info">5,000+</div>
                <div className="text-sm text-muted-foreground">Questions Answered</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-warning">4.8</div>
                <div className="text-sm text-muted-foreground">Average Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="mentors">Find Mentors</TabsTrigger>
                <TabsTrigger value="qa">Q&A Forum</TabsTrigger>
                <TabsTrigger value="sessions">Study Sessions</TabsTrigger>
                <TabsTrigger value="stories">Success Stories</TabsTrigger>
              </TabsList>

              {/* Mentors Tab */}
              <TabsContent value="mentors" className="space-y-8">
                {/* Search and Filters */}
                <div className="bg-muted/30 p-6 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search mentors..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    
                    <Select value={selectedSpecialty || 'all'} onValueChange={setSelectedSpecialty}>
                      <SelectTrigger>
                        <SelectValue placeholder="All Specialties" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Specialties</SelectItem>
                        <SelectItem value="Computer Science">Computer Science</SelectItem>
                        <SelectItem value="Mathematics">Mathematics</SelectItem>
                        <SelectItem value="Business">Business</SelectItem>
                        <SelectItem value="Medicine">Medicine</SelectItem>
                        <SelectItem value="Engineering">Engineering</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={selectedUniversity || 'all'} onValueChange={setSelectedUniversity}>
                      <SelectTrigger>
                        <SelectValue placeholder="All Universities" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Universities</SelectItem>
                        <SelectItem value="NUST">NUST</SelectItem>
                        <SelectItem value="LUMS">LUMS</SelectItem>
                        <SelectItem value="UET">UET</SelectItem>
                        <SelectItem value="Aga Khan University">Aga Khan University</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={availability || 'all'} onValueChange={setAvailability}>
                      <SelectTrigger>
                        <SelectValue placeholder="Availability" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="available">Available</SelectItem>
                        <SelectItem value="busy">Busy</SelectItem>
                        <SelectItem value="offline">Offline</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Mentors Grid */}
                {loading ? (
                  <div className="flex items-center justify-center py-20">
                    <Loader2 className="h-8 w-8 animate-spin mr-2" />
                    <span>Loading mentors...</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {mentors.map((mentor) => (
                      <Card key={mentor.id} className="hover:shadow-lg transition-all duration-300">
                        <CardHeader>
                          <div className="flex items-start space-x-4">
                            <div className="relative">
                              <Avatar className="h-16 w-16">
                                <AvatarImage src={mentor.profileImage} alt={mentor.name} />
                                <AvatarFallback className="text-lg font-bold">
                                  {mentor.name.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                              </Avatar>
                              <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-background ${getStatusColor(mentor.status)}`}></div>
                            </div>
                            
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h3 className="font-semibold text-lg">{mentor.name}</h3>
                                {mentor.verified && (
                                  <CheckCircle className="h-4 w-4 text-primary" />
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground">{mentor.university}</p>
                              <p className="text-sm text-muted-foreground">{mentor.department} • {mentor.year}</p>
                              
                              <div className="flex items-center space-x-1 mt-2">
                                <Star className="h-4 w-4 fill-warning text-warning" />
                                <span className="text-sm font-medium">{mentor.rating}</span>
                                <span className="text-sm text-muted-foreground">({mentor.totalSessions} sessions)</span>
                              </div>
                            </div>
                          </div>
                        </CardHeader>
                        
                        <CardContent>
                          <div className="space-y-4">
                            <p className="text-sm text-muted-foreground line-clamp-2">{mentor.bio}</p>
                            
                            <div className="flex flex-wrap gap-1">
                              {mentor.specialties.slice(0, 3).map((specialty) => (
                                <Badge key={specialty} variant="outline" className="text-xs">
                                  {specialty}
                                </Badge>
                              ))}
                              {mentor.specialties.length > 3 && (
                                <Badge variant="outline" className="text-xs">
                                  +{mentor.specialties.length - 3}
                                </Badge>
                              )}
                            </div>

                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div className="flex items-center space-x-2">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                <span>{mentor.responseTime}</span>
                              </div>
                              {mentor.hourlyRate && (
                                <div className="flex items-center space-x-2">
                                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                                  <span>{formatCurrency(mentor.hourlyRate)}/hr</span>
                                </div>
                              )}
                            </div>

                            <div className="flex flex-col space-y-2 pt-2">
                              <div className="flex space-x-2">
                                <Button
                                  size="sm"
                                  className="flex-1"
                                  onClick={() => handleConnectToMentor(mentor)}
                                >
                                  <MessageCircle className="mr-2 h-4 w-4" />
                                  Connect
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleStartChat(mentor)}
                                >
                                  <MessageCircle className="h-4 w-4" />
                                </Button>
                                <Button variant="outline" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </div>
                              {mentor.hourlyRate && (
                                <Button
                                  size="sm"
                                  variant="secondary"
                                  className="w-full"
                                  onClick={() => handleCreateAgreement(mentor)}
                                >
                                  <FileText className="mr-2 h-4 w-4" />
                                  Create Agreement
                                </Button>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* Q&A Forum Tab */}
              <TabsContent value="qa" className="space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold">Community Q&A</h3>
                  <Button onClick={handleAskQuestion}>
                    <Plus className="mr-2 h-4 w-4" />
                    Ask Question
                  </Button>
                </div>

                {loading ? (
                  <div className="flex items-center justify-center py-20">
                    <Loader2 className="h-8 w-8 animate-spin mr-2" />
                    <span>Loading questions...</span>
                  </div>
                ) : qaQuestions.length === 0 ? (
                  <Card className="p-12 text-center">
                    <CardContent>
                      <MessageCircle className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                      <h3 className="text-xl font-semibold mb-2">No Questions Yet</h3>
                      <p className="text-muted-foreground mb-6">
                        Be the first to ask a question and get help from the community!
                      </p>
                      <Button onClick={handleAskQuestion}>
                        <Plus className="mr-2 h-4 w-4" />
                        Ask the First Question
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-6">
                    {qaQuestions.map((question) => (
                      <Card key={question.id} className="hover:shadow-md transition-shadow">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <Badge variant={question.status === 'answered' ? 'default' : 'secondary'}>
                                  {question.status}
                                </Badge>
                                <Badge variant="outline">{question.category}</Badge>
                                {new Date(question.createdAt).getTime() > Date.now() - 300000 && (
                                  <Badge variant="secondary" className="bg-green-100 text-green-600">
                                    New
                                  </Badge>
                                )}
                              </div>
                              <CardTitle className="text-lg hover:text-primary cursor-pointer">
                                {question.title}
                              </CardTitle>
                              <CardDescription className="mt-2">
                                {question.content.length > 200 ? question.content.substring(0, 200) + "..." : question.content}
                              </CardDescription>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between pt-4">
                            <div className="flex items-center space-x-4">
                              <Avatar className="h-8 w-8">
                                <AvatarImage src={question.author.avatar} alt={question.author.name} />
                                <AvatarFallback>{question.author.name[0]}</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="text-sm font-medium">{question.author.name}</p>
                                <p className="text-xs text-muted-foreground">{question.author.university}</p>
                              </div>
                            </div>
                            
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <div className="flex items-center space-x-1">
                                <ThumbsUp className="h-4 w-4" />
                                <span>{question.upvotes}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <MessageSquare className="h-4 w-4" />
                                <span>{question.answers.length}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Eye className="h-4 w-4" />
                                <span>{question.views}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap gap-1 mt-3">
                            {question.tags.map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </CardHeader>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* Study Sessions Tab */}
              <TabsContent value="sessions" className="space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold">Upcoming Study Sessions</h3>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Session
                  </Button>
                </div>

                {loading ? (
                  <div className="flex items-center justify-center py-20">
                    <Loader2 className="h-8 w-8 animate-spin mr-2" />
                    <span>Loading sessions...</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {studySessions.map((session) => (
                      <Card key={session.id} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <Badge variant="secondary">{session.type}</Badge>
                                <Badge className={getLevelColor(session.level)}>
                                  {session.level}
                                </Badge>
                              </div>
                              <CardTitle className="text-lg">{session.title}</CardTitle>
                              <CardDescription className="mt-2">
                                {session.description}
                              </CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        
                        <CardContent>
                          <div className="space-y-4">
                            <div className="flex items-center space-x-3">
                              <Avatar className="h-10 w-10">
                                <AvatarImage src={session.host.avatar} alt={session.host.name} />
                                <AvatarFallback>{session.host.name[0]}</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium">{session.host.name}</p>
                                <p className="text-sm text-muted-foreground">{session.host.university}</p>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div className="flex items-center space-x-2">
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                                <span>{new Date(session.date).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                <span>{session.time}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Users className="h-4 w-4 text-muted-foreground" />
                                <span>{session.currentParticipants}/{session.maxParticipants}</span>
                              </div>
                              {session.price && (
                                <div className="flex items-center space-x-2">
                                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                                  <span>{formatCurrency(session.price)}</span>
                                </div>
                              )}
                            </div>

                            <div className="flex space-x-2">
                              <Button size="sm" className="flex-1">
                                Join Session
                              </Button>
                              <Button variant="outline" size="sm">
                                <Bookmark className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* Success Stories Tab */}
              <TabsContent value="stories" className="space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold">Success Stories</h3>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Share Your Story
                  </Button>
                </div>

                {loading ? (
                  <div className="flex items-center justify-center py-20">
                    <Loader2 className="h-8 w-8 animate-spin mr-2" />
                    <span>Loading stories...</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {successStories.map((story) => (
                      <Card key={story.id} className={`hover:shadow-lg transition-shadow ${story.featured ? 'ring-2 ring-primary' : ''}`}>
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              {story.featured && (
                                <Badge className="mb-2">Featured</Badge>
                              )}
                              <CardTitle className="text-lg">{story.title}</CardTitle>
                              <CardDescription className="mt-2 line-clamp-3">
                                {story.story}
                              </CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        
                        <CardContent>
                          <div className="space-y-4">
                            <div className="flex items-center space-x-3">
                              <Avatar className="h-10 w-10">
                                <AvatarImage src={story.author.avatar} alt={story.author.name} />
                                <AvatarFallback>{story.author.name[0]}</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium">{story.author.name}</p>
                                <p className="text-sm text-muted-foreground">
                                  {story.author.program} • {story.author.university}
                                </p>
                              </div>
                            </div>

                            {story.mentor && (
                              <div className="bg-muted/30 p-3 rounded-lg">
                                <p className="text-sm text-muted-foreground">Mentored by:</p>
                                <p className="font-medium">{story.mentor.name} • {story.mentor.university}</p>
                              </div>
                            )}

                            <div className="flex items-center justify-between">
                              <div className="flex flex-wrap gap-1">
                                {story.tags.slice(0, 2).map((tag) => (
                                  <Badge key={tag} variant="outline" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                              
                              <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                                  <Heart className="h-4 w-4" />
                                  <span>{story.likes}</span>
                                </div>
                                <Button variant="ghost" size="sm">
                                  <Share className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-success">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready to Connect with Amazing Mentors?
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Join thousands of students who are getting personalized guidance from 
              verified mentors and achieving their academic goals.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                <UserCheck className="mr-2 h-5 w-5" />
                Find Your Mentor
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary" onClick={() => setIsTutorDialogOpen(true)}>
                <Trophy className="mr-2 h-5 w-5" />
                Become a Tutor
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Ask Question Dialog */}
      <Dialog open={isAskQuestionDialogOpen} onOpenChange={setIsAskQuestionDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Ask a Question</DialogTitle>
            <DialogDescription>
              Share your question with the community and get help from fellow students and mentors.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="question-title">Question Title</Label>
              <Input
                id="question-title"
                placeholder="What would you like to know?"
                value={questionForm.title}
                onChange={(e) => setQuestionForm(prev => ({ ...prev, title: e.target.value }))}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="question-category">Category</Label>
              <Select value={questionForm.category} onValueChange={(value) => setQuestionForm(prev => ({ ...prev, category: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Academic">Academic</SelectItem>
                  <SelectItem value="Admission">Admission</SelectItem>
                  <SelectItem value="Career">Career</SelectItem>
                  <SelectItem value="Programming">Programming</SelectItem>
                  <SelectItem value="Mathematics">Mathematics</SelectItem>
                  <SelectItem value="Sciences">Sciences</SelectItem>
                  <SelectItem value="Business">Business</SelectItem>
                  <SelectItem value="General">General</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="question-content">Question Details</Label>
              <Textarea
                id="question-content"
                placeholder="Provide more details about your question..."
                value={questionForm.content}
                onChange={(e) => setQuestionForm(prev => ({ ...prev, content: e.target.value }))}
                className="min-h-[120px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="question-tags">Tags (optional)</Label>
              <Input
                id="question-tags"
                placeholder="Enter tags separated by commas (e.g., programming, nust, computer science)"
                value={questionForm.tags}
                onChange={(e) => setQuestionForm(prev => ({ ...prev, tags: e.target.value }))}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Tags help others find your question more easily
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsAskQuestionDialogOpen(false)}
              disabled={isSubmittingQuestion}
            >
              Cancel
            </Button>
            <Button
              onClick={handleQuestionSubmit}
              disabled={!questionForm.title.trim() || !questionForm.content.trim() || isSubmittingQuestion}
            >
              {isSubmittingQuestion && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSubmittingQuestion ? "Posting..." : "Post Question"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Chat Dialog */}
      {selectedMentor && (
        <ChatDialog
          isOpen={isChatDialogOpen}
          onClose={() => {
            setIsChatDialogOpen(false);
            setSelectedMentor(null);
          }}
          mentor={{
            id: selectedMentor.id,
            name: selectedMentor.name,
            profileImage: selectedMentor.profileImage,
            status: selectedMentor.status,
            university: selectedMentor.university,
            department: selectedMentor.department
          }}
          currentUser={currentUser}
        />
      )}

      {/* Floating Chat Windows */}
      {Array.from(activeChats.entries()).map(([roomId, chatRoom]) => {
        const mentorId = chatRoom.participants.find(id => id !== currentUser.id);
        const mentor = mentors.find(m => m.id === mentorId);

        if (!mentor) return null;

        return (
          <ChatWindow
            key={roomId}
            mentor={{
              id: mentor.id,
              name: mentor.name,
              profileImage: mentor.profileImage,
              status: mentor.status,
              university: mentor.university
            }}
            currentUser={currentUser}
            onClose={() => closeChat(roomId)}
          />
        );
      })}

      {/* Agreement Wizard */}
      {selectedMentorForAgreement && (
        <AgreementWizard
          isOpen={isAgreementWizardOpen}
          onOpenChange={(open) => {
            setIsAgreementWizardOpen(open);
            if (!open) {
              setSelectedMentorForAgreement(null);
            }
          }}
          tutor={{
            _id: selectedMentorForAgreement.id,
            userId: selectedMentorForAgreement.id,
            subjects: selectedMentorForAgreement.specialties,
            qualifications: [],
            experience: 0,
            hourlyRates: selectedMentorForAgreement.specialties.reduce((acc, subject) => {
              acc[subject] = selectedMentorForAgreement.hourlyRate || 0;
              return acc;
            }, {} as { [subject: string]: number }),
            availability: [],
            bio: selectedMentorForAgreement.bio || "",
            languages: selectedMentorForAgreement.languages || ["English"],
            teachingStyle: "",
            certifications: [],
            rating: selectedMentorForAgreement.rating,
            totalSessions: selectedMentorForAgreement.totalSessions,
            isVerified: selectedMentorForAgreement.verified,
            verificationDocuments: [],
            user: {
              _id: selectedMentorForAgreement.id,
              firstName: selectedMentorForAgreement.name.split(' ')[0] || selectedMentorForAgreement.name,
              lastName: selectedMentorForAgreement.name.split(' ').slice(1).join(' ') || "",
              email: "",
              avatar: selectedMentorForAgreement.profileImage,
              createdAt: new Date(),
              updatedAt: new Date()
            }
          }}
          onAgreementCreated={(agreementId) => {
            console.log('Agreement created:', agreementId);
            setIsAgreementWizardOpen(false);
            setSelectedMentorForAgreement(null);
          }}
        />
      )}

      {/* Become a Tutor Dialog */}
      <TutorApplicationDialog open={isTutorDialogOpen} onOpenChange={setIsTutorDialogOpen} />
    </div>
  );
}
