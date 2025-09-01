import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { useToast } from '../hooks/use-toast';
import { Calendar } from './ui/calendar';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback } from './ui/avatar';
import {
  Calendar as CalendarIcon,
  Clock,
  Video,
  Users,
  MapPin,
  Star,
  MessageSquare,
  Upload,
  Download,
  Play,
  Pause,
  Phone,
  CheckCircle,
  XCircle,
  AlertCircle,
  FileText,
  Edit,
  Trash2
} from 'lucide-react';
import { TutoringSession, TutoringAgreement, SessionBookingForm } from '../../shared/agreements';

interface SessionBookerProps {
  agreement: TutoringAgreement;
  onSessionBooked: (session: TutoringSession) => void;
}

interface SessionCalendarProps {
  agreementId: string;
  userRole: 'tutor' | 'student';
}

interface SessionDetailsProps {
  session: TutoringSession;
  userRole: 'tutor' | 'student';
  onUpdate: (session: TutoringSession) => void;
}

export const SessionBooker: React.FC<SessionBookerProps> = ({ 
  agreement, 
  onSessionBooked 
}) => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState('');
  const [duration, setDuration] = useState(agreement.terms.sessionDuration);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  // Generate available time slots based on tutor availability
  const getAvailableTimeSlots = () => {
    if (!selectedDate) return [];
    
    const dayOfWeek = selectedDate.getDay();
    const tutorAvailability = agreement.tutor?.availability?.filter(
      slot => slot.dayOfWeek === dayOfWeek
    ) || [];

    const timeSlots: string[] = [];
    tutorAvailability.forEach(slot => {
      const start = parseInt(slot.startTime.split(':')[0]);
      const end = parseInt(slot.endTime.split(':')[0]);
      
      for (let hour = start; hour < end; hour++) {
        timeSlots.push(`${hour.toString().padStart(2, '0')}:00`);
        timeSlots.push(`${hour.toString().padStart(2, '0')}:30`);
      }
    });

    return timeSlots;
  };

  const handleBookSession = async () => {
    if (!selectedDate || !selectedTime) {
      toast({
        title: 'Missing Information',
        description: 'Please select date and time for the session',
        variant: 'destructive'
      });
      return;
    }

    setLoading(true);
    try {
      const bookingData: SessionBookingForm = {
        agreementId: agreement._id,
        date: selectedDate.toISOString().split('T')[0],
        time: selectedTime,
        duration,
        notes
      };

      const response = await fetch('/api/sessions/book', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(bookingData)
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: 'Session Booked',
          description: 'Your tutoring session has been scheduled successfully'
        });
        onSessionBooked(data.data);
      } else {
        throw new Error(data.message);
      }
    } catch (error: any) {
      toast({
        title: 'Booking Failed',
        description: error.message || 'Failed to book session',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarIcon className="h-5 w-5" />
          Book New Session
        </CardTitle>
        <CardDescription>
          Schedule a tutoring session with {agreement.tutor?.user?.firstName}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <Label>Select Date</Label>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={(date) => date < new Date()}
                className="rounded-md border"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="time">Select Time</Label>
              <Select value={selectedTime} onValueChange={setSelectedTime}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose time slot" />
                </SelectTrigger>
                <SelectContent>
                  {getAvailableTimeSlots().map((time) => (
                    <SelectItem key={time} value={time}>
                      {time}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration">Duration (minutes)</Label>
              <Select value={duration.toString()} onValueChange={(value) => setDuration(parseInt(value))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="45">45 minutes</SelectItem>
                  <SelectItem value="60">1 hour</SelectItem>
                  <SelectItem value="90">1.5 hours</SelectItem>
                  <SelectItem value="120">2 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Session Notes</Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any specific topics or questions for this session..."
                rows={3}
              />
            </div>

            <Button onClick={handleBookSession} disabled={loading} className="w-full">
              {loading ? 'Booking...' : 'Book Session'}
            </Button>
          </div>
        </div>

        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-700">
            <strong>Meeting Type:</strong> {agreement.terms.meetingType === 'online' ? 'Online Video Call' : 
                                         agreement.terms.meetingType === 'in-person' ? 'In-Person Meeting' : 'Hybrid'}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export const SessionCalendar: React.FC<SessionCalendarProps> = ({ 
  agreementId, 
  userRole 
}) => {
  const [sessions, setSessions] = useState<TutoringSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSession, setSelectedSession] = useState<TutoringSession | null>(null);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const response = await fetch(`/api/sessions/agreement/${agreementId}`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        const data = await response.json();
        if (data.success) {
          setSessions(data.data);
        }
      } catch (error) {
        console.error('Failed to fetch sessions:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSessions();
  }, [agreementId]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'ongoing': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'no-show-tutor': return 'bg-orange-100 text-orange-800';
      case 'no-show-student': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'scheduled': return <Clock className="h-4 w-4" />;
      case 'ongoing': return <Play className="h-4 w-4" />;
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'cancelled': return <XCircle className="h-4 w-4" />;
      case 'no-show-tutor': return <AlertCircle className="h-4 w-4" />;
      case 'no-show-student': return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  if (loading) {
    return <div>Loading sessions...</div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarIcon className="h-5 w-5" />
          Session Schedule
        </CardTitle>
        <CardDescription>
          Your upcoming and past tutoring sessions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sessions.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No sessions scheduled yet
            </p>
          ) : (
            sessions.map((session) => (
              <div
                key={session._id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 cursor-pointer"
                onClick={() => setSelectedSession(session)}
              >
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="font-medium">
                      {new Date(session.scheduledDate).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(session.scheduledDate).toLocaleDateString('en-US', { 
                        weekday: 'short' 
                      })}
                    </div>
                  </div>
                  
                  <div>
                    <div className="font-medium">
                      Session #{session.sessionNumber}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(session.scheduledDate).toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })} • {session.duration} minutes
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Badge className={getStatusColor(session.status)}>
                    {getStatusIcon(session.status)}
                    <span className="ml-1 capitalize">{session.status.replace('-', ' ')}</span>
                  </Badge>
                  
                  {session.status === 'scheduled' && (
                    <Button size="sm" variant="outline">
                      <Video className="h-4 w-4 mr-1" />
                      Join
                    </Button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>

      {selectedSession && (
        <Dialog open={!!selectedSession} onOpenChange={() => setSelectedSession(null)}>
          <DialogContent className="max-w-2xl">
            <SessionDetails 
              session={selectedSession} 
              userRole={userRole}
              onUpdate={(updatedSession) => {
                setSessions(prev => prev.map(s => s._id === updatedSession._id ? updatedSession : s));
                setSelectedSession(updatedSession);
              }}
            />
          </DialogContent>
        </Dialog>
      )}
    </Card>
  );
};

export const SessionDetails: React.FC<SessionDetailsProps> = ({ 
  session, 
  userRole, 
  onUpdate 
}) => {
  const [feedback, setFeedback] = useState(session.feedback || {});
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const handleFeedbackSubmit = async () => {
    try {
      const response = await fetch(`/api/sessions/${session._id}/feedback`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(feedback)
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: 'Feedback Submitted',
          description: 'Thank you for your feedback!'
        });
        onUpdate(data.data);
      } else {
        throw new Error(data.message);
      }
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to submit feedback',
        variant: 'destructive'
      });
    }
  };

  const handleFileUpload = async (file: File, type: string) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', type);
      formData.append('sessionId', session._id);

      const response = await fetch('/api/sessions/upload-material', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: 'File Uploaded',
          description: 'Session material uploaded successfully'
        });
        onUpdate(data.data);
      } else {
        throw new Error(data.message);
      }
    } catch (error: any) {
      toast({
        title: 'Upload Failed',
        description: error.message || 'Failed to upload file',
        variant: 'destructive'
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <DialogHeader>
        <DialogTitle>Session #{session.sessionNumber}</DialogTitle>
        <DialogDescription>
          {new Date(session.scheduledDate).toLocaleDateString()} at{' '}
          {new Date(session.scheduledDate).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
          })}
        </DialogDescription>
      </DialogHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Session Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Duration:</span>
              <span>{session.duration} minutes</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <Badge className={
                session.status === 'completed' ? 'bg-green-100 text-green-800' :
                session.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                'bg-gray-100 text-gray-800'
              }>
                {session.status}
              </Badge>
            </div>
            {session.meetingLink && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Meeting:</span>
                <Button size="sm" variant="outline" asChild>
                  <a href={session.meetingLink} target="_blank" rel="noopener noreferrer">
                    <Video className="h-4 w-4 mr-1" />
                    Join Call
                  </a>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Attendance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tutor:</span>
              <div className="flex items-center gap-2">
                {session.attendance.tutorPresent ? (
                  <CheckCircle className="h-4 w-4 text-green-600" />
                ) : (
                  <XCircle className="h-4 w-4 text-red-600" />
                )}
                <span>{session.attendance.tutorPresent ? 'Present' : 'Absent'}</span>
              </div>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Student:</span>
              <div className="flex items-center gap-2">
                {session.attendance.studentPresent ? (
                  <CheckCircle className="h-4 w-4 text-green-600" />
                ) : (
                  <XCircle className="h-4 w-4 text-red-600" />
                )}
                <span>{session.attendance.studentPresent ? 'Present' : 'Absent'}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {session.sessionNotes && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Session Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm">{session.sessionNotes}</p>
          </CardContent>
        </Card>
      )}

      {session.materials && session.materials.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Session Materials</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {session.materials.map((material, index) => (
                <div key={index} className="flex items-center justify-between p-2 border rounded">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    <span className="text-sm">{material.name}</span>
                    <Badge variant="outline" className="text-xs">
                      {material.type}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">
                      by {material.uploadedBy}
                    </span>
                    <Button size="sm" variant="ghost" asChild>
                      <a href={material.url} target="_blank" rel="noopener noreferrer">
                        <Download className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Session Feedback</CardTitle>
          <CardDescription>
            {userRole === 'tutor' ? 'Rate and provide feedback for this student' : 'Rate and provide feedback for your tutor'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Rating (1-5 stars)</Label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-6 w-6 cursor-pointer ${
                    star <= (feedback[userRole === 'tutor' ? 'tutorRating' : 'studentRating'] || 0)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                  onClick={() => setFeedback(prev => ({
                    ...prev,
                    [userRole === 'tutor' ? 'tutorRating' : 'studentRating']: star
                  }))}
                />
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Comments</Label>
            <Textarea
              value={feedback[userRole === 'tutor' ? 'tutorFeedback' : 'studentFeedback'] || ''}
              onChange={(e) => setFeedback(prev => ({
                ...prev,
                [userRole === 'tutor' ? 'tutorFeedback' : 'studentFeedback']: e.target.value
              }))}
              placeholder="Share your thoughts about this session..."
              rows={3}
            />
          </div>

          <Button onClick={handleFeedbackSubmit}>
            Submit Feedback
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Upload Materials</CardTitle>
          <CardDescription>
            Share documents, assignments, or other resources
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Input
              type="file"
              accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.png,.mp4,.mp3"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  handleFileUpload(file, 'document');
                }
              }}
              disabled={uploading}
            />
            <Button variant="outline" disabled={uploading}>
              <Upload className="h-4 w-4 mr-2" />
              {uploading ? 'Uploading...' : 'Upload'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
