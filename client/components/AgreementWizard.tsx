import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { useToast } from '../hooks/use-toast';
import { Separator } from './ui/separator';
import { Calendar } from './ui/calendar';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import {
  User,
  BookOpen,
  Clock,
  Calendar as CalendarIcon,
  DollarSign,
  FileText,
  CreditCard,
  Check,
  ArrowLeft,
  ArrowRight,
  Star,
  MapPin,
  Video,
  Users,
  Shield
} from 'lucide-react';
import { CreateAgreementForm, TutorProfile } from '../../shared/agreements';
import { PaymentProcessor } from './PaymentSystem';

interface AgreementWizardProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  tutor: TutorProfile;
  onAgreementCreated: (agreementId: string) => void;
}

interface WizardStep {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const steps: WizardStep[] = [
  {
    id: 'service',
    title: 'Service Details',
    description: 'Choose subject and session preferences',
    icon: <BookOpen className="h-5 w-5" />
  },
  {
    id: 'schedule',
    title: 'Schedule & Duration',
    description: 'Set timeline and meeting preferences',
    icon: <CalendarIcon className="h-5 w-5" />
  },
  {
    id: 'terms',
    title: 'Terms & Conditions',
    description: 'Define policies and expectations',
    icon: <FileText className="h-5 w-5" />
  },
  {
    id: 'payment',
    title: 'Payment & Review',
    description: 'Review agreement and make payment',
    icon: <CreditCard className="h-5 w-5" />
  }
];

export const AgreementWizard: React.FC<AgreementWizardProps> = ({
  isOpen,
  onOpenChange,
  tutor,
  onAgreementCreated
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<CreateAgreementForm>>({
    tutorId: tutor._id,
    meetingType: 'online'
  });
  const [loading, setLoading] = useState(false);
  const [createdAgreementId, setCreatedAgreementId] = useState<string | null>(null);
  const { toast } = useToast();

  // Calculate total cost when relevant fields change
  useEffect(() => {
    if (formData.hourlyRate && formData.totalHours) {
      const total = formData.hourlyRate * formData.totalHours;
      setFormData(prev => ({ ...prev, totalAmount: total }));
    }
  }, [formData.hourlyRate, formData.totalHours]);

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    if (!formData.tutorId || !formData.subject || !formData.hourlyRate || !formData.totalHours) {
      toast({ title: 'Missing fields', description: 'Please complete Service Details before proceeding.', variant: 'destructive' });
      return;
    }
    setLoading(true);
    try {
      const response = await fetch('/api/agreements', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(formData)
      });

      const text = await response.text();
      const data = text ? JSON.parse(text) : { success: false, message: `Request failed (status ${response.status})` };

      if (response.ok && data.success) {
        toast({
          title: 'Agreement Created',
          description: 'Your tutoring agreement has been created successfully!'
        });
        setCreatedAgreementId(data.data._id);
        onAgreementCreated(data.data._id);
      } else {
        throw new Error(data.message || `Failed with status ${response.status}`);
      }
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to create agreement',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (steps[currentStep].id) {
      case 'service':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">{tutor.user?.firstName} {tutor.user?.lastName}</h3>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm">{tutor.rating.toFixed(1)} ({tutor.totalSessions} sessions)</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Select value={formData.subject} onValueChange={(value) => 
                  setFormData(prev => ({ ...prev, subject: value }))
                }>
                  <SelectTrigger>
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {tutor.subjects.map((subject) => (
                      <SelectItem key={subject} value={subject}>
                        {subject}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="hourlyRate">Hourly Rate (PKR)</Label>
                <Input
                  id="hourlyRate"
                  type="number"
                  value={formData.hourlyRate || ''}
                  onChange={(e) => setFormData(prev => ({ 
                    ...prev, 
                    hourlyRate: parseInt(e.target.value) 
                  }))}
                  placeholder="Enter rate"
                />
                {formData.subject && tutor.hourlyRates?.get?.(formData.subject) && (
                  <p className="text-sm text-muted-foreground">
                    Suggested rate: PKR {tutor.hourlyRates.get(formData.subject)}/hour
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="sessionDuration">Session Duration (minutes)</Label>
                <Select value={formData.sessionDuration?.toString()} onValueChange={(value) => 
                  setFormData(prev => ({ ...prev, sessionDuration: parseInt(value) }))
                }>
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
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
                <Label htmlFor="sessionsPerWeek">Sessions per Week</Label>
                <Select value={formData.sessionsPerWeek?.toString()} onValueChange={(value) => 
                  setFormData(prev => ({ ...prev, sessionsPerWeek: parseInt(value) }))
                }>
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 session per week</SelectItem>
                    <SelectItem value="2">2 sessions per week</SelectItem>
                    <SelectItem value="3">3 sessions per week</SelectItem>
                    <SelectItem value="4">4 sessions per week</SelectItem>
                    <SelectItem value="5">5 sessions per week</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="totalHours">Total Hours</Label>
              <Input
                id="totalHours"
                type="number"
                value={formData.totalHours || ''}
                onChange={(e) => setFormData(prev => ({ 
                  ...prev, 
                  totalHours: parseInt(e.target.value) 
                }))}
                placeholder="Enter total hours"
              />
              <p className="text-sm text-muted-foreground">
                Total number of tutoring hours for this agreement
              </p>
            </div>

            {formData.hourlyRate && formData.totalHours && (
              <div className="p-4 bg-primary/10 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Total Cost:</span>
                  <span className="text-xl font-bold text-primary">
                    PKR {(formData.hourlyRate * formData.totalHours).toLocaleString()}
                  </span>
                </div>
              </div>
            )}
          </div>
        );

      case 'schedule':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="meetingType">Meeting Type</Label>
                <Select value={formData.meetingType} onValueChange={(value: any) => 
                  setFormData(prev => ({ ...prev, meetingType: value }))
                }>
                  <SelectTrigger>
                    <SelectValue placeholder="Select meeting type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="online">
                      <div className="flex items-center gap-2">
                        <Video className="h-4 w-4" />
                        Online Sessions
                      </div>
                    </SelectItem>
                    <SelectItem value="in-person">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        In-Person Sessions
                      </div>
                    </SelectItem>
                    <SelectItem value="hybrid">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Hybrid (Both)
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="specialRequirements">Special Requirements</Label>
              <Textarea
                id="specialRequirements"
                value={formData.specialRequirements || ''}
                onChange={(e) => setFormData(prev => ({ 
                  ...prev, 
                  specialRequirements: e.target.value 
                }))}
                placeholder="Any specific requirements or preferences..."
                rows={3}
              />
            </div>

            <div className="space-y-4">
              <h4 className="font-medium">Tutor Availability</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {tutor.availability?.map((slot, index) => (
                  <div key={index} className="p-2 border rounded text-sm">
                    <div className="font-medium">
                      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][slot.dayOfWeek]}
                    </div>
                    <div className="text-muted-foreground">
                      {slot.startTime} - {slot.endTime}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'terms':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cancellationPolicy">Cancellation Policy</Label>
                <Select 
                  value={formData.terms?.cancellationPolicy} 
                  onValueChange={(value) => setFormData(prev => ({ 
                    ...prev, 
                    terms: { ...prev.terms, cancellationPolicy: value } 
                  }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select cancellation policy" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="24h">24 hours notice required</SelectItem>
                    <SelectItem value="12h">12 hours notice required</SelectItem>
                    <SelectItem value="4h">4 hours notice required</SelectItem>
                    <SelectItem value="2h">2 hours notice required</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reschedulePolicy">Reschedule Policy</Label>
                <Select 
                  value={formData.terms?.reschedulePolicy} 
                  onValueChange={(value) => setFormData(prev => ({ 
                    ...prev, 
                    terms: { ...prev.terms, reschedulePolicy: value } 
                  }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select reschedule policy" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unlimited">Unlimited rescheduling with notice</SelectItem>
                    <SelectItem value="2-per-week">Up to 2 reschedules per week</SelectItem>
                    <SelectItem value="1-per-week">Up to 1 reschedule per week</SelectItem>
                    <SelectItem value="2-per-month">Up to 2 reschedules per month</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="refundPolicy">Refund Policy</Label>
                <Select 
                  value={formData.terms?.refundPolicy} 
                  onValueChange={(value) => setFormData(prev => ({ 
                    ...prev, 
                    terms: { ...prev.terms, refundPolicy: value } 
                  }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select refund policy" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7-days">Full refund within 7 days</SelectItem>
                    <SelectItem value="unused-sessions">Refund for unused sessions only</SelectItem>
                    <SelectItem value="50-percent">50% refund for unused sessions</SelectItem>
                    <SelectItem value="no-refund">No refunds after agreement</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label htmlFor="expectations">Learning Expectations</Label>
              <Textarea
                id="expectations"
                value={formData.terms?.expectations?.join('\n') || ''}
                onChange={(e) => setFormData(prev => ({ 
                  ...prev, 
                  terms: { 
                    ...prev.terms, 
                    expectations: e.target.value.split('\n').filter(exp => exp.trim()) 
                  } 
                }))}
                placeholder="Enter your learning goals and expectations (one per line)..."
                rows={4}
              />
            </div>

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-start gap-2">
                <Shield className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-yellow-800">Secure Agreement</p>
                  <p className="text-yellow-700">
                    This agreement is legally binding and payments are held in escrow for your protection.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'payment':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Agreement Summary</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tutor:</span>
                    <span>{tutor.user?.firstName} {tutor.user?.lastName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subject:</span>
                    <span>{formData.subject}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Session Duration:</span>
                    <span>{formData.sessionDuration} minutes</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sessions per Week:</span>
                    <span>{formData.sessionsPerWeek}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Hourly Rate:</span>
                    <span>PKR {formData.hourlyRate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Hours:</span>
                    <span>{formData.totalHours}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Meeting Type:</span>
                    <span className="capitalize">{formData.meetingType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Start Date:</span>
                    <span>{formData.startDate}</span>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between text-lg">
                  <span>Subtotal:</span>
                  <span>PKR {((formData.hourlyRate || 0) * (formData.totalHours || 0)).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Platform Fee (5%):</span>
                  <span>PKR {(((formData.hourlyRate || 0) * (formData.totalHours || 0)) * 0.05).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-primary">
                  <span>Total:</span>
                  <span>PKR {(((formData.hourlyRate || 0) * (formData.totalHours || 0)) * 1.05).toLocaleString()}</span>
                </div>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-blue-800">Escrow Protection</p>
                    <p className="text-blue-700">
                      Your payment will be held securely until sessions are completed.
                      Refunds available according to the cancellation policy.
                    </p>
                  </div>
                </div>
              </div>

              {createdAgreementId ? (
                <div className="space-y-6">
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => {
                      const html = `<!doctype html><html><head><meta charset='utf-8'><title>Tutoring Agreement</title>
                        <style>body{font-family:ui-sans-serif,system-ui,-apple-system;line-height:1.5;padding:24px}h1{font-size:20px;margin-bottom:8px}h2{font-size:16px;margin:16px 0 6px}table{width:100%;border-collapse:collapse}td{padding:6px 8px;border-bottom:1px solid #e5e7eb}</style>
                      </head><body>
                        <h1>Tutoring Agreement</h1>
                        <div>Agreement ID: ${createdAgreementId}</div>
                        <h2>Parties</h2>
                        <table>
                          <tr><td>Tutor</td><td>${tutor.user?.firstName || ''} ${tutor.user?.lastName || ''}</td></tr>
                          <tr><td>Subject</td><td>${formData.subject || ''}</td></tr>
                        </table>
                        <h2>Terms</h2>
                        <table>
                          <tr><td>Hourly Rate</td><td>PKR ${formData.hourlyRate}</td></tr>
                          <tr><td>Total Hours</td><td>${formData.totalHours}</td></tr>
                          <tr><td>Session Duration</td><td>${formData.sessionDuration} minutes</td></tr>
                          <tr><td>Sessions per Week</td><td>${formData.sessionsPerWeek}</td></tr>
                          <tr><td>Meeting Type</td><td>${formData.meetingType}</td></tr>
                          <tr><td>Start Date</td><td>${formData.startDate}</td></tr>
                        </table>
                        <h2>Policies</h2>
                        <table>
                          <tr><td>Cancellation</td><td>${formData.terms?.cancellationPolicy || ''}</td></tr>
                          <tr><td>Reschedule</td><td>${formData.terms?.reschedulePolicy || ''}</td></tr>
                          <tr><td>Refund</td><td>${formData.terms?.refundPolicy || ''}</td></tr>
                        </table>
                        ${formData.terms?.expectations?.length ? `<h2>Expectations</h2><ul>${formData.terms.expectations.map(e=>`<li>${e}</li>`).join('')}</ul>` : ''}
                      </body></html>`;
                      const blob = new Blob([html], { type: 'text/html' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `tutoring-agreement-${createdAgreementId}.html`;
                      document.body.appendChild(a);
                      a.click();
                      a.remove();
                      URL.revokeObjectURL(url);
                    }}>Download Agreement</Button>
                  </div>

                  <PaymentProcessor
                    agreementId={createdAgreementId}
                    amount={(((formData.hourlyRate || 0) * (formData.totalHours || 0)) * 1.05)}
                    currency={'PKR'}
                    onPaymentComplete={() => {
                      toast({ title: 'Payment Completed', description: 'Your payment is secured in escrow.' });
                      onOpenChange(false);
                    }}
                    onCancel={() => onOpenChange(false)}
                  />
                </div>
              ) : (
                <div className="p-3 rounded-md bg-muted text-sm text-muted-foreground">
                  Create the agreement to enable download and payment.
                </div>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create Tutoring Agreement</DialogTitle>
          <DialogDescription>
            Set up a secure tutoring agreement with payment protection
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Progress Steps */}
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`flex items-center ${index < steps.length - 1 ? 'flex-1' : ''}`}
              >
                <div className={`flex items-center gap-2 ${
                  index <= currentStep ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                    index < currentStep 
                      ? 'bg-primary border-primary text-primary-foreground'
                      : index === currentStep
                      ? 'border-primary bg-primary/10'
                      : 'border-muted'
                  }`}>
                    {index < currentStep ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      step.icon
                    )}
                  </div>
                  <div className="hidden md:block">
                    <div className="font-medium text-sm">{step.title}</div>
                  </div>
                </div>
                
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-4 ${
                    index < currentStep ? 'bg-primary' : 'bg-muted'
                  }`} />
                )}
              </div>
            ))}
          </div>

          {/* Step Content */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {steps[currentStep].icon}
                {steps[currentStep].title}
              </CardTitle>
              <CardDescription>
                {steps[currentStep].description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {renderStepContent()}
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 0}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>

            {currentStep < steps.length - 1 ? (
              <Button onClick={nextStep}>
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              createdAgreementId ? (
                <Button onClick={() => setCurrentStep(currentStep)}>
                  Continue Below
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              ) : (
                <Button onClick={handleSubmit} disabled={loading}>
                  {loading ? 'Creating Agreement...' : 'Create Agreement & Pay'}
                  <CreditCard className="h-4 w-4 ml-2" />
                </Button>
              )
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
