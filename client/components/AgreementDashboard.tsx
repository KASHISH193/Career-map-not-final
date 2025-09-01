import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useToast } from '../hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import {
  FileText,
  DollarSign,
  Calendar,
  Clock,
  Star,
  Video,
  Users,
  AlertCircle,
  CheckCircle,
  XCircle,
  Eye,
  Edit,
  MessageSquare,
  TrendingUp,
  Award,
  BookOpen,
  Target,
  Download
} from 'lucide-react';
import { 
  TutoringAgreement, 
  TutoringSession, 
  PaymentTransaction,
  TutorEarnings 
} from '../../shared/agreements';
import { SessionBooker, SessionCalendar } from './SessionManagement';
import { PaymentHistory, EscrowStatus } from './PaymentSystem';
import { useAuth } from '../contexts/AuthContext';

interface AgreementDashboardProps {
  userRole: 'tutor' | 'student';
}

interface AgreementCardProps {
  agreement: TutoringAgreement;
  userRole: 'tutor' | 'student';
  onView: (agreement: TutoringAgreement) => void;
}

interface EarningsOverviewProps {
  earnings: TutorEarnings;
}

export const AgreementDashboard: React.FC<AgreementDashboardProps> = ({ userRole }) => {
  const [agreements, setAgreements] = useState<TutoringAgreement[]>([]);
  const [selectedAgreement, setSelectedAgreement] = useState<TutoringAgreement | null>(null);
  const [earnings, setEarnings] = useState<TutorEarnings | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    const fetchAgreements = async () => {
      try {
        const response = await fetch(`/api/agreements/my-agreements?role=${userRole}`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        const data = await response.json();
        if (data.success) {
          setAgreements(data.data);
        }
      } catch (error) {
        console.error('Failed to fetch agreements:', error);
      } finally {
        setLoading(false);
      }
    };

    const fetchEarnings = async () => {
      if (userRole === 'tutor') {
        try {
          const response = await fetch('/api/tutors/earnings', {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
          });
          const data = await response.json();
          if (data.success) {
            setEarnings(data.data);
          }
        } catch (error) {
          console.error('Failed to fetch earnings:', error);
        }
      }
    };

    fetchAgreements();
    fetchEarnings();
  }, [userRole]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'disputed': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'completed': return <Award className="h-4 w-4" />;
      case 'cancelled': return <XCircle className="h-4 w-4" />;
      case 'disputed': return <AlertCircle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  if (loading) {
    return <div>Loading your agreements...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Agreements</h1>
          <p className="text-muted-foreground">
            {userRole === 'tutor' ? 'Manage your tutoring agreements and earnings' : 'Track your learning progress and sessions'}
          </p>
        </div>
      </div>

      {userRole === 'tutor' && earnings && (
        <EarningsOverview earnings={earnings} />
      )}

      <Tabs defaultValue="active" className="space-y-6">
        <TabsList>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="all">All</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          <AgreementsList 
            agreements={agreements.filter(a => a.status === 'active')}
            userRole={userRole}
            onView={setSelectedAgreement}
          />
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          <AgreementsList 
            agreements={agreements.filter(a => a.status === 'pending')}
            userRole={userRole}
            onView={setSelectedAgreement}
          />
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <AgreementsList 
            agreements={agreements.filter(a => a.status === 'completed')}
            userRole={userRole}
            onView={setSelectedAgreement}
          />
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          <AgreementsList 
            agreements={agreements}
            userRole={userRole}
            onView={setSelectedAgreement}
          />
        </TabsContent>
      </Tabs>

      {selectedAgreement && (
        <Dialog open={!!selectedAgreement} onOpenChange={() => setSelectedAgreement(null)}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
            <AgreementDetails 
              agreement={selectedAgreement}
              userRole={userRole}
              onUpdate={(updated) => {
                setAgreements(prev => prev.map(a => a._id === updated._id ? updated : a));
                setSelectedAgreement(updated);
              }}
            />
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

const AgreementsList: React.FC<{
  agreements: TutoringAgreement[];
  userRole: 'tutor' | 'student';
  onView: (agreement: TutoringAgreement) => void;
}> = ({ agreements, userRole, onView }) => {
  if (agreements.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-8">
          <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground">No agreements found in this category</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {agreements.map((agreement) => (
        <AgreementCard
          key={agreement._id}
          agreement={agreement}
          userRole={userRole}
          onView={onView}
        />
      ))}
    </div>
  );
};

const AgreementCard: React.FC<AgreementCardProps> = ({ 
  agreement, 
  userRole, 
  onView 
}) => {
  const otherUser = userRole === 'tutor' ? agreement.student : agreement.tutor;
  const completedSessions = agreement.sessions?.filter(s => s.status === 'completed').length || 0;
  const totalSessions = Math.floor(agreement.totalHours / (agreement.terms.sessionDuration / 60));
  const progress = totalSessions > 0 ? (completedSessions / totalSessions) * 100 : 0;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'disputed': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'completed': return <Award className="h-4 w-4" />;
      case 'cancelled': return <XCircle className="h-4 w-4" />;
      case 'disputed': return <AlertCircle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => onView(agreement)}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{agreement.subject}</CardTitle>
          <Badge className={getStatusColor(agreement.status)}>
            {getStatusIcon(agreement.status)}
            <span className="ml-1 capitalize">{agreement.status}</span>
          </Badge>
        </div>
        <CardDescription>
          {userRole === 'tutor' ? 'Student' : 'Tutor'}: {otherUser?.user?.firstName} {otherUser?.user?.lastName}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Rate:</span>
          <span className="font-medium">PKR {agreement.hourlyRate}/hour</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Total Value:</span>
          <span className="font-medium">PKR {agreement.totalAmount.toLocaleString()}</span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress:</span>
            <span className="font-medium">{completedSessions}/{totalSessions} sessions</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Separator />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Started {new Date(agreement.startDate).toLocaleDateString()}</span>
          </div>
          <Button size="sm" variant="outline">
            <Eye className="h-4 w-4 mr-1" />
            View
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

const EarningsOverview: React.FC<EarningsOverviewProps> = ({ earnings }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Earned</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">PKR {earnings.totalEarned.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">
            All time earnings
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pending</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">PKR {earnings.pending.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">
            In escrow
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">This Month</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">PKR {earnings.thisMonth.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">
            Current month
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Sessions</CardTitle>
          <BookOpen className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{earnings.sessionsCompleted}</div>
          <div className="flex items-center text-xs text-muted-foreground">
            <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
            {earnings.averageRating.toFixed(1)} rating
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const AgreementDetails: React.FC<{
  agreement: TutoringAgreement;
  userRole: 'tutor' | 'student';
  onUpdate: (agreement: TutoringAgreement) => void;
}> = ({ agreement, userRole, onUpdate }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const otherUser = userRole === 'tutor' ? agreement.student : agreement.tutor;

  return (
    <div className="space-y-6">
      <DialogHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <DialogTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              {agreement.subject} Agreement
            </DialogTitle>
            <DialogDescription>
              Agreement with {otherUser?.user?.firstName} {otherUser?.user?.lastName}
            </DialogDescription>
          </div>
          <Button
            variant="outline"
            onClick={() => {
              const html = `<!doctype html><html><head><meta charset='utf-8'><title>Tutoring Agreement</title>
                <style>body{font-family:ui-sans-serif,system-ui,-apple-system;line-height:1.5;padding:24px}h1{font-size:20px;margin-bottom:8px}h2{font-size:16px;margin:16px 0 6px}table{width:100%;border-collapse:collapse}td{padding:6px 8px;border-bottom:1px solid #e5e7eb}</style>
              </head><body>
                <h1>Tutoring Agreement</h1>
                <div>Agreement ID: ${agreement._id}</div>
                <h2>Parties</h2>
                <table>
                  <tr><td>${userRole === 'tutor' ? 'Student' : 'Tutor'}</td><td>${otherUser?.user?.firstName || ''} ${otherUser?.user?.lastName || ''}</td></tr>
                </table>
                <h2>Details</h2>
                <table>
                  <tr><td>Subject</td><td>${agreement.subject}</td></tr>
                  <tr><td>Hourly Rate</td><td>PKR ${agreement.hourlyRate}</td></tr>
                  <tr><td>Total Hours</td><td>${agreement.totalHours}</td></tr>
                  <tr><td>Total Amount</td><td>PKR ${agreement.totalAmount}</td></tr>
                  <tr><td>Session Duration</td><td>${agreement.terms.sessionDuration} minutes</td></tr>
                  <tr><td>Sessions per Week</td><td>${agreement.terms.sessionsPerWeek}</td></tr>
                  <tr><td>Meeting Type</td><td>${agreement.terms.meetingType}</td></tr>
                  <tr><td>Start Date</td><td>${new Date(agreement.startDate).toLocaleDateString()}</td></tr>
                </table>
                <h2>Policies</h2>
                <table>
                  <tr><td>Cancellation</td><td>${agreement.terms.cancellationPolicy}</td></tr>
                  <tr><td>Reschedule</td><td>${agreement.terms.reschedulePolicy}</td></tr>
                  <tr><td>Refund</td><td>${agreement.terms.refundPolicy}</td></tr>
                </table>
              </body></html>`;
              const blob = new Blob([html], { type: 'text/html' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `tutoring-agreement-${agreement._id}.html`;
              document.body.appendChild(a);
              a.click();
              a.remove();
              URL.revokeObjectURL(url);
            }}
          >
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
        </div>
      </DialogHeader>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sessions">Sessions</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="progress">Progress</TabsTrigger>
          <TabsTrigger value="terms">Terms</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Agreement Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subject:</span>
                  <span className="font-medium">{agreement.subject}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Hourly Rate:</span>
                  <span className="font-medium">PKR {agreement.hourlyRate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Hours:</span>
                  <span className="font-medium">{agreement.totalHours}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Amount:</span>
                  <span className="font-medium">PKR {agreement.totalAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Session Duration:</span>
                  <span className="font-medium">{agreement.terms.sessionDuration} minutes</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Meeting Type:</span>
                  <span className="font-medium capitalize">{agreement.terms.meetingType}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  {userRole === 'tutor' ? 'Student' : 'Tutor'} Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>
                      {otherUser?.user?.firstName?.charAt(0)}{otherUser?.user?.lastName?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">
                      {otherUser?.user?.firstName} {otherUser?.user?.lastName}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {otherUser?.user?.email}
                    </div>
                  </div>
                </div>
                {userRole === 'student' && agreement.tutor && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">
                        {agreement.tutor.rating.toFixed(1)} ({agreement.tutor.totalSessions} sessions)
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {agreement.tutor.experience} years experience
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sessions">
          <div className="space-y-4">
            {userRole === 'student' && (
              <SessionBooker 
                agreement={agreement}
                onSessionBooked={(session) => {
                  onUpdate({
                    ...agreement,
                    sessions: [...(agreement.sessions || []), session]
                  });
                }}
              />
            )}
            <SessionCalendar agreementId={agreement._id} userRole={userRole} />
          </div>
        </TabsContent>

        <TabsContent value="payments">
          <div className="space-y-4">
            {agreement.payments && agreement.payments.length > 0 && (
              <EscrowStatus transaction={agreement.payments[0]} />
            )}
            <PaymentHistory agreementId={agreement._id} />
          </div>
        </TabsContent>

        <TabsContent value="progress">
          <Card>
            <CardHeader>
              <CardTitle>Learning Progress</CardTitle>
              <CardDescription>
                Track your progress through this tutoring agreement
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center py-8 text-muted-foreground">
                <Target className="h-12 w-12 mx-auto mb-4" />
                <p>Progress tracking coming soon...</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="terms">
          <Card>
            <CardHeader>
              <CardTitle>Agreement Terms</CardTitle>
              <CardDescription>
                The terms and conditions of this tutoring agreement
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium">Cancellation Policy</h4>
                  <p className="text-sm text-muted-foreground">{agreement.terms.cancellationPolicy}</p>
                </div>
                <div>
                  <h4 className="font-medium">Reschedule Policy</h4>
                  <p className="text-sm text-muted-foreground">{agreement.terms.reschedulePolicy}</p>
                </div>
                <div>
                  <h4 className="font-medium">Refund Policy</h4>
                  <p className="text-sm text-muted-foreground">{agreement.terms.refundPolicy}</p>
                </div>
                {agreement.terms.expectations && agreement.terms.expectations.length > 0 && (
                  <div>
                    <h4 className="font-medium">Expectations</h4>
                    <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
                      {agreement.terms.expectations.map((expectation, index) => (
                        <li key={index}>{expectation}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
