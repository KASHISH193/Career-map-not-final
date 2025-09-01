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
import Navigation from "@/components/Navigation";
import {
  BookOpen,
  Search,
  Filter,
  Star,
  Download,
  Upload,
  Eye,
  Heart,
  Share,
  Bookmark,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  ThumbsUp,
  MessageCircle,
  FileText,
  Video,
  Headphones,
  Image,
  File,
  Users,
  TrendingUp,
  Award,
  Loader2,
  Plus,
  Edit,
  Trash2,
  BookmarkCheck,
  ExternalLink,
  Grid,
  List,
  SortAsc,
  Play,
  Pause,
  Volume2,
  MoreHorizontal,
  Flag,
  Copy,
  Lightbulb,
  Target,
  Zap,
  Globe,
  Lock,
  UserCheck,
  School,
  GraduationCap,
  Calculator,
  Atom,
  FlaskConical,
  Languages,
  PenTool,
  Code,
  BarChart
} from "lucide-react";

interface StudyResource {
  id: string;
  title: string;
  description: string;
  type: 'notes' | 'video' | 'audio' | 'document' | 'slides' | 'quiz' | 'assignment';
  subject: string;
  topic: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  
  author: {
    name: string;
    avatar: string;
    university: string;
    year: string;
    verified: boolean;
    rating: number;
  };
  
  content: {
    fileUrl?: string;
    previewUrl?: string;
    duration?: number; // for video/audio
    pages?: number; // for documents
    size: string;
    format: string;
  };
  
  metadata: {
    uploadedAt: string;
    lastUpdated: string;
    views: number;
    downloads: number;
    likes: number;
    bookmarks: number;
    comments: number;
    rating: number;
    totalRatings: number;
  };
  
  tags: string[];
  difficulty: number; // 1-5
  quality: number; // 1-5
  isPublic: boolean;
  isPremium: boolean;
  isVerified: boolean;
  
  relatedResources: string[];
  prerequisites: string[];
  learningObjectives: string[];
  
  reviews: ResourceReview[];
}

interface ResourceReview {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  review: string;
  helpful: number;
  createdAt: string;
  verified: boolean;
}

interface StudyGuide {
  id: string;
  title: string;
  description: string;
  subject: string;
  chapter: string;
  level: string;
  
  author: {
    name: string;
    avatar: string;
    university: string;
  };
  
  content: {
    sections: GuideSection[];
    totalPages: number;
    estimatedTime: number;
  };
  
  stats: {
    views: number;
    likes: number;
    bookmarks: number;
    completions: number;
    rating: number;
  };
  
  createdAt: string;
  lastUpdated: string;
  tags: string[];
  isVerified: boolean;
}

interface GuideSection {
  title: string;
  content: string;
  resources: string[];
  exercises: string[];
}

export default function StudyResources() {
  const [resources, setResources] = useState<StudyResource[]>([]);
  const [studyGuides, setStudyGuides] = useState<StudyGuide[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);
  
  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");
  const [selectedFormat, setSelectedFormat] = useState("");
  const [sortBy, setSortBy] = useState("popularity");
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState<any>(null);
  const [filters, setFilters] = useState<any>(null);
  const [bookmarkedItems, setBookmarkedItems] = useState<string[]>([]);

  useEffect(() => {
    fetchResources();
  }, [searchTerm, selectedType, selectedSubject, selectedLevel, selectedFormat, sortBy, currentPage]);

  const fetchResources = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: viewMode === 'grid' ? '12' : '8',
        sortBy
      });
      
      if (searchTerm) params.append('search', searchTerm);
      if (selectedType && selectedType !== 'all') params.append('type', selectedType);
      if (selectedSubject && selectedSubject !== 'all') params.append('subject', selectedSubject);
      if (selectedLevel && selectedLevel !== 'all') params.append('level', selectedLevel);
      if (selectedFormat && selectedFormat !== 'all') params.append('format', selectedFormat);

      const response = await fetch(`/api/study-resources?${params}`);
      const data = await response.json();
      
      setResources(data.resources);
      setStudyGuides(data.studyGuides);
      setPagination(data.pagination);
      setFilters(data.filters);
      setStats(data.stats);
    } catch (error) {
      console.error('Error fetching resources:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return Video;
      case 'audio': return Headphones;
      case 'notes': return FileText;
      case 'document': return File;
      case 'slides': return Image;
      case 'quiz': return CheckCircle;
      case 'assignment': return Edit;
      default: return BookOpen;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video': return 'bg-red-100 text-red-600';
      case 'audio': return 'bg-purple-100 text-purple-600';
      case 'notes': return 'bg-blue-100 text-blue-600';
      case 'document': return 'bg-green-100 text-green-600';
      case 'slides': return 'bg-orange-100 text-orange-600';
      case 'quiz': return 'bg-pink-100 text-pink-600';
      case 'assignment': return 'bg-indigo-100 text-indigo-600';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getSubjectIcon = (subject: string) => {
    switch (subject.toLowerCase()) {
      case 'mathematics': return Calculator;
      case 'physics': return Atom;
      case 'chemistry': return FlaskConical;
      case 'english': return Languages;
      case 'computer science': return Code;
      case 'business': return BarChart;
      default: return BookOpen;
    }
  };

  const formatFileSize = (size: string) => size;
  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const toggleBookmark = (resourceId: string) => {
    setBookmarkedItems(prev => 
      prev.includes(resourceId) 
        ? prev.filter(id => id !== resourceId)
        : [...prev, resourceId]
    );
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedType("");
    setSelectedSubject("");
    setSelectedLevel("");
    setSelectedFormat("");
    setSortBy("popularity");
    setCurrentPage(1);
  };

  const hasActiveFilters = searchTerm || selectedType || selectedSubject || selectedLevel || selectedFormat;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-info/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-4">
              <BookOpen className="w-4 h-4 mr-2" />
              {stats?.totalResources}+ Study Resources Available
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Access Quality
              <span className="text-primary block">Study Resources</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Find notes, guides, past papers, and study materials shared by top students 
              and verified educators. Enhance your learning with quality resources.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg">
                <Search className="mr-2 h-5 w-5" />
                Browse Resources
              </Button>
              <Button variant="outline" size="lg">
                <Upload className="mr-2 h-5 w-5" />
                Share Your Notes
              </Button>
            </div>

            {/* Quick Stats */}
            {stats && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{stats.totalResources}</div>
                  <div className="text-sm text-muted-foreground">Total Resources</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-success">{stats.verifiedResources}</div>
                  <div className="text-sm text-muted-foreground">Verified Content</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-info">{stats.activeContributors}</div>
                  <div className="text-sm text-muted-foreground">Contributors</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-warning">{stats.totalDownloads}</div>
                  <div className="text-sm text-muted-foreground">Downloads</div>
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
                  placeholder="Search for notes, guides, past papers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-12 text-lg"
                />
              </div>
            </div>

            {/* Filter Controls */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-6">
              {/* Type */}
              <Select value={selectedType || 'all'} onValueChange={setSelectedType}>
                <SelectTrigger>
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="notes">📝 Notes</SelectItem>
                  <SelectItem value="video">📹 Videos</SelectItem>
                  <SelectItem value="document">📄 Documents</SelectItem>
                  <SelectItem value="slides">📊 Slides</SelectItem>
                  <SelectItem value="quiz">❓ Quizzes</SelectItem>
                  <SelectItem value="assignment">📋 Assignments</SelectItem>
                </SelectContent>
              </Select>

              {/* Subject */}
              <Select value={selectedSubject || 'all'} onValueChange={setSelectedSubject}>
                <SelectTrigger>
                  <SelectValue placeholder="Subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Subjects</SelectItem>
                  {filters?.subjects.map((subject: string) => (
                    <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Level */}
              <Select value={selectedLevel || 'all'} onValueChange={setSelectedLevel}>
                <SelectTrigger>
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="beginner">🌱 Beginner</SelectItem>
                  <SelectItem value="intermediate">📈 Intermediate</SelectItem>
                  <SelectItem value="advanced">🎯 Advanced</SelectItem>
                </SelectContent>
              </Select>

              {/* Format */}
              <Select value={selectedFormat || 'all'} onValueChange={setSelectedFormat}>
                <SelectTrigger>
                  <SelectValue placeholder="Format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Formats</SelectItem>
                  <SelectItem value="pdf">PDF</SelectItem>
                  <SelectItem value="docx">Word</SelectItem>
                  <SelectItem value="pptx">PowerPoint</SelectItem>
                  <SelectItem value="mp4">Video</SelectItem>
                  <SelectItem value="mp3">Audio</SelectItem>
                </SelectContent>
              </Select>

              {/* Sort */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popularity">Most Popular</SelectItem>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="downloads">Most Downloaded</SelectItem>
                  <SelectItem value="views">Most Viewed</SelectItem>
                </SelectContent>
              </Select>

              {/* View Mode */}
              <div className="flex space-x-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="flex-1"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="flex-1"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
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
                  {pagination?.totalResources || 0} resources found
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                {bookmarkedItems.length > 0 && (
                  <Badge variant="secondary">
                    {bookmarkedItems.length} bookmarked
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Tabs defaultValue="resources" className="space-y-8">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="resources">Study Resources</TabsTrigger>
                <TabsTrigger value="guides">Study Guides</TabsTrigger>
                <TabsTrigger value="collections">Collections</TabsTrigger>
              </TabsList>

              <TabsContent value="resources" className="space-y-8">
                {loading ? (
                  <div className="flex items-center justify-center py-20">
                    <Loader2 className="h-8 w-8 animate-spin mr-2" />
                    <span>Loading resources...</span>
                  </div>
                ) : resources.length === 0 ? (
                  <Card className="p-12 text-center">
                    <CardContent>
                      <BookOpen className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                      <h3 className="text-xl font-semibold mb-2">No Resources Found</h3>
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
                        {resources.map((resource) => {
                          const TypeIcon = getTypeIcon(resource.type);
                          const SubjectIcon = getSubjectIcon(resource.subject);
                          
                          return (
                            <Card key={resource.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                              <div className="relative">
                                {resource.isPremium && (
                                  <Badge className="absolute top-2 left-2 z-10 bg-gradient-to-r from-yellow-400 to-yellow-600">
                                    Premium
                                  </Badge>
                                )}
                                {resource.isVerified && (
                                  <Badge variant="secondary" className="absolute top-2 right-2 z-10">
                                    <UserCheck className="h-3 w-3 mr-1" />
                                    Verified
                                  </Badge>
                                )}
                                <div className="aspect-video bg-muted flex items-center justify-center relative p-8">
                                  <div className="text-center">
                                    <TypeIcon className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                                    <div className="text-sm text-muted-foreground">
                                      {resource.content.format.toUpperCase()}
                                    </div>
                                  </div>
                                  {resource.type === 'video' && (
                                    <Button
                                      variant="secondary"
                                      size="sm"
                                      className="absolute bottom-2 right-2"
                                    >
                                      <Play className="h-4 w-4 mr-1" />
                                      {formatDuration(resource.content.duration || 0)}
                                    </Button>
                                  )}
                                </div>
                                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <div className="flex space-x-1">
                                    <Button 
                                      variant="secondary" 
                                      size="sm"
                                      onClick={() => toggleBookmark(resource.id)}
                                    >
                                      {bookmarkedItems.includes(resource.id) ? (
                                        <BookmarkCheck className="h-4 w-4" />
                                      ) : (
                                        <Bookmark className="h-4 w-4" />
                                      )}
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
                                    <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
                                      {resource.title}
                                    </CardTitle>
                                    <CardDescription className="line-clamp-2 mt-1">
                                      {resource.description}
                                    </CardDescription>
                                  </div>
                                  <div className="flex items-center space-x-1 ml-2">
                                    <Star className="h-4 w-4 fill-warning text-warning" />
                                    <span className="text-sm font-medium">{resource.metadata.rating}</span>
                                  </div>
                                </div>
                                
                                <div className="flex items-center space-x-2 mt-2">
                                  <Badge className={getTypeColor(resource.type)} variant="secondary">
                                    {resource.type}
                                  </Badge>
                                  <Badge variant="outline">
                                    {resource.subject}
                                  </Badge>
                                  <Badge variant="outline" className="text-xs">
                                    {resource.level}
                                  </Badge>
                                </div>
                              </CardHeader>
                              
                              <CardContent>
                                <div className="space-y-4">
                                  {/* Author Info */}
                                  <div className="flex items-center space-x-2">
                                    <Avatar className="h-6 w-6">
                                      <AvatarImage src={resource.author.avatar} />
                                      <AvatarFallback>{resource.author.name[0]}</AvatarFallback>
                                    </Avatar>
                                    <div className="text-sm">
                                      <span className="font-medium">{resource.author.name}</span>
                                      {resource.author.verified && (
                                        <UserCheck className="h-3 w-3 inline ml-1 text-success" />
                                      )}
                                      <div className="text-xs text-muted-foreground">
                                        {resource.author.university}
                                      </div>
                                    </div>
                                  </div>

                                  {/* Content Info */}
                                  <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                      <span className="text-muted-foreground">Size: </span>
                                      <span className="font-medium">{resource.content.size}</span>
                                    </div>
                                    <div>
                                      <span className="text-muted-foreground">Downloads: </span>
                                      <span className="font-medium">{resource.metadata.downloads}</span>
                                    </div>
                                  </div>

                                  {/* Tags */}
                                  <div className="flex flex-wrap gap-1">
                                    {resource.tags.slice(0, 3).map((tag) => (
                                      <Badge key={tag} variant="outline" className="text-xs">
                                        {tag}
                                      </Badge>
                                    ))}
                                    {resource.tags.length > 3 && (
                                      <Badge variant="outline" className="text-xs">
                                        +{resource.tags.length - 3}
                                      </Badge>
                                    )}
                                  </div>

                                  {/* Stats */}
                                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                                    <div className="flex items-center space-x-3">
                                      <div className="flex items-center space-x-1">
                                        <Eye className="h-4 w-4" />
                                        <span>{resource.metadata.views}</span>
                                      </div>
                                      <div className="flex items-center space-x-1">
                                        <ThumbsUp className="h-4 w-4" />
                                        <span>{resource.metadata.likes}</span>
                                      </div>
                                      <div className="flex items-center space-x-1">
                                        <MessageCircle className="h-4 w-4" />
                                        <span>{resource.metadata.comments}</span>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex space-x-2 pt-2">
                                    <Button size="sm" className="flex-1">
                                      <Eye className="mr-2 h-4 w-4" />
                                      Preview
                                    </Button>
                                    <Button variant="outline" size="sm">
                                      <Download className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    ) : (
                      // List View
                      <div className="space-y-4">
                        {resources.map((resource) => {
                          const TypeIcon = getTypeIcon(resource.type);
                          
                          return (
                            <Card key={resource.id} className="hover:shadow-md transition-shadow">
                              <CardContent className="p-6">
                                <div className="flex space-x-6">
                                  <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center">
                                    <TypeIcon className="h-8 w-8 text-muted-foreground" />
                                  </div>
                                  
                                  <div className="flex-1 space-y-3">
                                    <div className="flex items-start justify-between">
                                      <div>
                                        <h3 className="text-xl font-semibold hover:text-primary cursor-pointer">
                                          {resource.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                                          {resource.description}
                                        </p>
                                      </div>
                                      <div className="flex items-center space-x-1">
                                        <Star className="h-4 w-4 fill-warning text-warning" />
                                        <span className="text-sm font-medium">{resource.metadata.rating}</span>
                                        <span className="text-xs text-muted-foreground">
                                          ({resource.metadata.totalRatings})
                                        </span>
                                      </div>
                                    </div>
                                    
                                    <div className="flex items-center space-x-4">
                                      <Badge className={getTypeColor(resource.type)} variant="secondary">
                                        {resource.type}
                                      </Badge>
                                      <Badge variant="outline">{resource.subject}</Badge>
                                      <Badge variant="outline">{resource.level}</Badge>
                                      {resource.isVerified && (
                                        <Badge variant="outline">
                                          <UserCheck className="h-3 w-3 mr-1" />
                                          Verified
                                        </Badge>
                                      )}
                                    </div>
                                    
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                                        <div className="flex items-center space-x-1">
                                          <Avatar className="h-5 w-5">
                                            <AvatarImage src={resource.author.avatar} />
                                            <AvatarFallback>{resource.author.name[0]}</AvatarFallback>
                                          </Avatar>
                                          <span>{resource.author.name}</span>
                                        </div>
                                        <div>{resource.content.size}</div>
                                        <div>{resource.metadata.downloads} downloads</div>
                                        <div>{resource.metadata.views} views</div>
                                      </div>
                                      
                                      <div className="flex space-x-2">
                                        <Button size="sm">
                                          <Eye className="mr-2 h-4 w-4" />
                                          Preview
                                        </Button>
                                        <Button variant="outline" size="sm">
                                          <Download className="mr-2 h-4 w-4" />
                                          Download
                                        </Button>
                                        <Button 
                                          variant="outline" 
                                          size="sm"
                                          onClick={() => toggleBookmark(resource.id)}
                                        >
                                          {bookmarkedItems.includes(resource.id) ? (
                                            <BookmarkCheck className="h-4 w-4" />
                                          ) : (
                                            <Bookmark className="h-4 w-4" />
                                          )}
                                        </Button>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          );
                        })}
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
              </TabsContent>

              <TabsContent value="guides" className="space-y-8">
                <div className="text-center py-12">
                  <Lightbulb className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                  <h3 className="text-2xl font-semibold mb-4">Interactive Study Guides</h3>
                  <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                    Comprehensive study guides with step-by-step explanations, practice exercises, 
                    and progress tracking. Created by expert educators and top students.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {studyGuides.slice(0, 6).map((guide) => (
                      <Card key={guide.id} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <div className="flex items-center justify-between mb-2">
                            <Badge variant="outline">{guide.subject}</Badge>
                            <div className="flex items-center space-x-1">
                              <Star className="h-4 w-4 fill-warning text-warning" />
                              <span className="text-sm">{guide.stats.rating}</span>
                            </div>
                          </div>
                          <CardTitle className="text-lg">{guide.title}</CardTitle>
                          <CardDescription>{guide.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            <div className="flex items-center space-x-2">
                              <Avatar className="h-6 w-6">
                                <AvatarImage src={guide.author.avatar} />
                                <AvatarFallback>{guide.author.name[0]}</AvatarFallback>
                              </Avatar>
                              <div className="text-sm">
                                <span className="font-medium">{guide.author.name}</span>
                                <div className="text-xs text-muted-foreground">
                                  {guide.author.university}
                                </div>
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-muted-foreground">Duration: </span>
                                <span className="font-medium">{formatDuration(guide.content.estimatedTime)}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Pages: </span>
                                <span className="font-medium">{guide.content.totalPages}</span>
                              </div>
                            </div>

                            <div className="flex items-center justify-between text-sm text-muted-foreground">
                              <div className="flex items-center space-x-2">
                                <Eye className="h-4 w-4" />
                                <span>{guide.stats.views}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="h-4 w-4" />
                                <span>{guide.stats.completions} completed</span>
                              </div>
                            </div>

                            <Button className="w-full">
                              <BookOpen className="mr-2 h-4 w-4" />
                              Start Guide
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="collections" className="space-y-8">
                <div className="text-center py-12">
                  <Users className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                  <h3 className="text-2xl font-semibold mb-4">Curated Collections</h3>
                  <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                    Discover hand-picked collections of resources organized by topics, 
                    difficulty levels, and learning paths. Perfect for structured learning.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      {
                        title: "Complete Physics for Entry Tests",
                        description: "Comprehensive physics resources for NUST, FAST, and other entry tests",
                        resources: 45,
                        subject: "Physics",
                        level: "Advanced",
                        curator: "Dr. Ahmad Khan",
                        university: "NUST"
                      },
                      {
                        title: "Programming Fundamentals",
                        description: "Everything you need to master programming basics",
                        resources: 32,
                        subject: "Computer Science",
                        level: "Beginner",
                        curator: "Sarah Ahmed",
                        university: "FAST-NU"
                      },
                      {
                        title: "Business Mathematics",
                        description: "Math concepts essential for business students",
                        resources: 28,
                        subject: "Mathematics",
                        level: "Intermediate",
                        curator: "Prof. Ali Raza",
                        university: "LUMS"
                      }
                    ].map((collection, index) => (
                      <Card key={index} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <div className="flex items-center justify-between mb-2">
                            <Badge variant="outline">{collection.subject}</Badge>
                            <Badge variant="secondary">{collection.level}</Badge>
                          </div>
                          <CardTitle className="text-lg">{collection.title}</CardTitle>
                          <CardDescription>{collection.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            <div className="text-sm">
                              <span className="text-muted-foreground">Curated by: </span>
                              <span className="font-medium">{collection.curator}</span>
                              <div className="text-xs text-muted-foreground">{collection.university}</div>
                            </div>
                            
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">{collection.resources} resources</span>
                              <div className="flex items-center space-x-1">
                                <Star className="h-4 w-4 fill-warning text-warning" />
                                <span>4.8</span>
                              </div>
                            </div>

                            <Button className="w-full">
                              <BookOpen className="mr-2 h-4 w-4" />
                              Explore Collection
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-info">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready to Boost Your Academic Success?
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Access thousands of study resources, connect with top students, 
              and accelerate your learning journey today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                <Search className="mr-2 h-5 w-5" />
                Start Exploring
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary">
                <Upload className="mr-2 h-5 w-5" />
                Share Your Knowledge
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
