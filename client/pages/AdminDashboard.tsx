import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { useToast } from '../hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
  Users,
  UserCheck,
  BookOpen,
  Briefcase,
  Target,
  Wrench,
  Search,
  Trash2,
  Edit,
  Eye,
  MoreHorizontal,
  Calendar,
  Mail,
  MapPin,
  GraduationCap,
  Building,
  Home,
  UserCog,
  ShoppingBag,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  Activity
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/ui/dialog';
import Navigation from '../components/Navigation';

interface DashboardStats {
  users: {
    total: number;
    admins: number;
    recentSignups: number;
    activeLastWeek: number;
  };
  content: {
    careerPaths: number;
    skills: number;
    courses: number;
    jobs: number;
  };
}

interface DetailedStats {
  users: {
    total: number;
    active24h: number;
    active7d: number;
    newToday: number;
    newThisWeek: number;
  };
  verification: {
    pendingTotal: number;
    universities: number;
    hostels: number;
    mentors: number;
    marketplace: number;
  };
  engagement: {
    dailyActiveRate: string;
    weeklyActiveRate: string;
    growthRate: number;
  };
}

interface VerificationItem {
  id: number;
  name?: string;
  title?: string;
  status: 'pending' | 'verified' | 'rejected';
  submittedAt: Date;
  verified: boolean;
}

interface University extends VerificationItem {
  name: string;
  location: string;
  programs: number;
  students: number;
}

interface Hostel extends VerificationItem {
  name: string;
  location: string;
  owner: string;
  contact: string;
  rooms: number;
  rent: number;
}

interface Mentor extends VerificationItem {
  name: string;
  field: string;
  university: string;
  experience: string;
  applications: number;
  rating: number;
}

interface MarketplacePost extends VerificationItem {
  title: string;
  seller: string;
  category: string;
  price: number;
  condition: string;
  images: number;
}

interface Report {
  id: number;
  type: string;
  reportedItem: string;
  reportedBy: string;
  reason: string;
  status: 'pending' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  submittedAt: Date;
  resolved: boolean;
}

interface User {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'user' | 'admin';
  cnic?: string;
  avatar?: string;
  bio?: string;
  location?: string;
  education: {
    degree?: string;
    institution?: string;
    graduationYear?: number;
    currentYear?: number;
  };
  skills: string[];
  careerInterests: string[];
  experience: any[];
  progress: {
    skillsCompleted: string[];
    coursesCompleted: string[];
    certificationsEarned: string[];
    careerPathsExplored: string[];
  };
  preferences: {
    preferredIndustries: string[];
    workType: 'remote' | 'hybrid' | 'onsite' | 'any';
    salaryExpectation?: {
      min: number;
      max: number;
      currency: string;
    };
  };
  isVerified: boolean;
  lastActive: string;
  createdAt: string;
  updatedAt: string;
}

export default function AdminDashboard() {
  const { user, token, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [detailedStats, setDetailedStats] = useState<DetailedStats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [universities, setUniversities] = useState<University[]>([]);
  const [hostels, setHostels] = useState<Hostel[]>([]);
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [marketplacePosts, setMarketplacePosts] = useState<MarketplacePost[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [activeUsers, setActiveUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showUserDetails, setShowUserDetails] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      return;
    }

    fetchDashboardData();
    fetchDetailedStats();
    fetchUsers();
    fetchActiveUsers();
    if (activeTab === 'verification') {
      fetchVerificationData();
    }
  }, [isAuthenticated, user, activeTab]);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch('/api/admin/dashboard/stats', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setStats(data.data);
        }
      }
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    }
  };

  const fetchDetailedStats = async () => {
    try {
      const response = await fetch('/api/admin/dashboard/detailed-stats', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setDetailedStats(data.data);
        }
      }
    } catch (error) {
      console.error('Error fetching detailed stats:', error);
    }
  };

  const fetchActiveUsers = async () => {
    try {
      const response = await fetch('/api/admin/dashboard/active-users', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setActiveUsers(data.data);
        }
      }
    } catch (error) {
      console.error('Error fetching active users:', error);
    }
  };

  const fetchVerificationData = async () => {
    try {
      const [universitiesRes, hostelsRes, mentorsRes, marketplaceRes, reportsRes] = await Promise.all([
        fetch('/api/admin/universities', { headers: { 'Authorization': `Bearer ${token}` } }),
        fetch('/api/admin/hostels', { headers: { 'Authorization': `Bearer ${token}` } }),
        fetch('/api/admin/mentors', { headers: { 'Authorization': `Bearer ${token}` } }),
        fetch('/api/admin/marketplace', { headers: { 'Authorization': `Bearer ${token}` } }),
        fetch('/api/admin/reports', { headers: { 'Authorization': `Bearer ${token}` } })
      ]);

      if (universitiesRes.ok) {
        const data = await universitiesRes.json();
        if (data.success) setUniversities(data.data);
      }

      if (hostelsRes.ok) {
        const data = await hostelsRes.json();
        if (data.success) setHostels(data.data);
      }

      if (mentorsRes.ok) {
        const data = await mentorsRes.json();
        if (data.success) setMentors(data.data);
      }

      if (marketplaceRes.ok) {
        const data = await marketplaceRes.json();
        if (data.success) setMarketplacePosts(data.data);
      }

      if (reportsRes.ok) {
        const data = await reportsRes.json();
        if (data.success) setReports(data.data);
      }
    } catch (error) {
      console.error('Error fetching verification data:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      if (searchQuery) queryParams.append('search', searchQuery);

      const response = await fetch(`/api/admin/users?${queryParams}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setUsers(data.data.users);
        }
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'User deleted successfully'
        });
        fetchUsers();
      } else {
        const errorData = await response.json();
        toast({
          title: 'Error',
          description: errorData.message || 'Failed to delete user',
          variant: 'destructive'
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete user',
        variant: 'destructive'
      });
    }
  };

  const handleViewUser = async (userId: string) => {
    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setSelectedUser(data.data);
          setShowUserDetails(true);
        }
      }
    } catch (error) {
      console.error('Error fetching user details:', error);
    }
  };

  const handleVerification = async (type: string, id: number, verified: boolean, notes?: string) => {
    try {
      const response = await fetch(`/api/admin/${type}/${id}/verify`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ verified, notes })
      });

      if (response.ok) {
        toast({
          title: 'Success',
          description: `${type} ${verified ? 'verified' : 'rejected'} successfully`
        });
        fetchVerificationData();
      } else {
        throw new Error('Verification failed');
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update verification status',
        variant: 'destructive'
      });
    }
  };

  const handleReportResolution = async (reportId: number, action: string, notes?: string) => {
    try {
      const response = await fetch(`/api/admin/reports/${reportId}/resolve`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ action, notes })
      });

      if (response.ok) {
        toast({
          title: 'Success',
          description: `Report resolved with action: ${action}`
        });
        fetchVerificationData();
      } else {
        throw new Error('Report resolution failed');
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to resolve report',
        variant: 'destructive'
      });
    }
  };

  if (!isAuthenticated || user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-destructive mb-4">Access Denied</h1>
            <p className="text-muted-foreground">You don't have permission to access the admin dashboard.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user.firstName}! Manage your Career Map platform.</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="verification">Verification</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-8">

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.users.total}</div>
                <p className="text-xs text-muted-foreground">
                  +{stats.users.recentSignups} new this month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Users</CardTitle>
                <UserCheck className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.users.activeLastWeek}</div>
                <p className="text-xs text-muted-foreground">
                  Active in last 7 days
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Career Paths</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.content.careerPaths}</div>
                <p className="text-xs text-muted-foreground">
                  Available paths
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
                <Briefcase className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.content.jobs}</div>
                <p className="text-xs text-muted-foreground">
                  Job opportunities
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Users Management */}
        <Card>
          <CardHeader>
            <CardTitle>User Management</CardTitle>
            <CardDescription>View and manage all registered users</CardDescription>

            <div className="flex items-center space-x-2">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && fetchUsers()}
                  className="pl-8"
                />
              </div>
              <Button onClick={fetchUsers}>Search</Button>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8">Loading users...</div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Skills</TableHead>
                    <TableHead>Last Active</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user._id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={user.avatar} alt={user.firstName} />
                            <AvatarFallback>
                              {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{user.firstName} {user.lastName}</div>
                            <div className="text-sm text-muted-foreground">{user.email}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.role === 'admin' ? 'destructive' : 'secondary'}>
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {user.skills.length > 0 ? `${user.skills.length} skills` : 'No skills'}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {new Date(user.lastActive).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleViewUser(user._id)}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            {user.role !== 'admin' && (
                              <DropdownMenuItem
                                onClick={() => handleDeleteUser(user._id)}
                                className="text-destructive"
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* User Details Dialog */}
        <Dialog open={showUserDetails} onOpenChange={setShowUserDetails}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>User Details</DialogTitle>
              <DialogDescription>
                Complete information about the selected user
              </DialogDescription>
            </DialogHeader>

            {selectedUser && (
              <div className="space-y-6">
                {/* Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Personal Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={selectedUser.avatar} alt={selectedUser.firstName} />
                          <AvatarFallback>
                            {selectedUser.firstName.charAt(0)}{selectedUser.lastName.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold">{selectedUser.firstName} {selectedUser.lastName}</h3>
                          <Badge variant={selectedUser.role === 'admin' ? 'destructive' : 'secondary'}>
                            {selectedUser.role}
                          </Badge>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{selectedUser.email}</span>
                        </div>

                        {selectedUser.location && (
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">{selectedUser.location}</span>
                          </div>
                        )}

                        {selectedUser.cnic && (
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium">CNIC:</span>
                            <span className="text-sm">{selectedUser.cnic}</span>
                          </div>
                        )}

                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">Joined {new Date(selectedUser.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>

                      {selectedUser.bio && (
                        <div>
                          <h4 className="font-medium mb-1">Bio</h4>
                          <p className="text-sm text-muted-foreground">{selectedUser.bio}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Education</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {selectedUser.education.degree || selectedUser.education.institution ? (
                        <div className="space-y-2">
                          {selectedUser.education.degree && (
                            <div>
                              <span className="font-medium">Degree: </span>
                              <span className="text-sm">{selectedUser.education.degree}</span>
                            </div>
                          )}
                          {selectedUser.education.institution && (
                            <div>
                              <span className="font-medium">Institution: </span>
                              <span className="text-sm">{selectedUser.education.institution}</span>
                            </div>
                          )}
                          {selectedUser.education.graduationYear && (
                            <div>
                              <span className="font-medium">Graduation Year: </span>
                              <span className="text-sm">{selectedUser.education.graduationYear}</span>
                            </div>
                          )}
                          {selectedUser.education.currentYear && (
                            <div>
                              <span className="font-medium">Current Year: </span>
                              <span className="text-sm">{selectedUser.education.currentYear}</span>
                            </div>
                          )}
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">No education information provided</p>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Skills and Interests */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Skills</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {selectedUser.skills.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {selectedUser.skills.map((skill, index) => (
                            <Badge key={index} variant="outline">{skill}</Badge>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">No skills added</p>
                      )}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Career Interests</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {selectedUser.careerInterests.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {selectedUser.careerInterests.map((interest, index) => (
                            <Badge key={index} variant="secondary">{interest}</Badge>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">No career interests specified</p>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Progress */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Progress</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">{selectedUser.progress.coursesCompleted.length}</div>
                        <div className="text-sm text-muted-foreground">Courses Completed</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">{selectedUser.progress.skillsCompleted.length}</div>
                        <div className="text-sm text-muted-foreground">Skills Mastered</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">{selectedUser.progress.certificationsEarned.length}</div>
                        <div className="text-sm text-muted-foreground">Certifications</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">{selectedUser.progress.careerPathsExplored.length}</div>
                        <div className="text-sm text-muted-foreground">Paths Explored</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}