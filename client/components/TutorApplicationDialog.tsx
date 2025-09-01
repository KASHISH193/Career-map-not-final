import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function TutorApplicationDialog({ open, onOpenChange }: Props) {
  const { token, isAuthenticated } = useAuth();

  const [subjects, setSubjects] = useState('');
  const [bio, setBio] = useState('');
  const [experience, setExperience] = useState<number>(0);
  const [languages, setLanguages] = useState('English');
  const [teachingStyle, setTeachingStyle] = useState('');
  const [certifications, setCertifications] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!isAuthenticated) {
      toast.error('Please log in to apply as a tutor.');
      return;
    }
    if (!subjects.trim() || !bio.trim()) {
      toast.error('Please fill in required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/tutor-applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          subjects: subjects.split(',').map(s => s.trim()).filter(Boolean),
          qualifications: [],
          experience: Number(experience) || 0,
          hourlyRates: {},
          availability: [],
          bio: bio.trim(),
          languages: languages.split(',').map(s => s.trim()).filter(Boolean),
          teachingStyle: teachingStyle.trim() || undefined,
          certifications: certifications.split(',').map(s => s.trim()).filter(Boolean)
        })
      });

      const text = await res.text();
      const data = text ? JSON.parse(text) : null;

      if (!res.ok || !data?.success) {
        toast.error(data?.message || `Failed to submit application (status ${res.status})`);
        return;
      }

      toast.success('Application submitted');
      onOpenChange(false);
      setSubjects('');
      setBio('');
      setExperience(0);
      setLanguages('English');
      setTeachingStyle('');
      setCertifications('');
    } catch (e: any) {
      toast.error(e?.message || 'Failed to submit');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[85vh]">
        <DialogHeader>
          <DialogTitle>Apply to Become a Tutor</DialogTitle>
          <DialogDescription>
            Share your expertise and help students. Provide details below to apply.
          </DialogDescription>
        </DialogHeader>

        <div className="overflow-hidden">
          <div className="space-y-4 py-2 max-h-[60vh] overflow-y-auto pr-2">
            <div className="space-y-2">
              <Label>Subjects you can teach</Label>
              <Input placeholder="e.g., Mathematics, Physics, Programming" value={subjects} onChange={(e) => setSubjects(e.target.value)} />
              <p className="text-xs text-muted-foreground">Separate multiple subjects with commas</p>
            </div>

            <div className="space-y-2">
              <Label>Short Bio</Label>
              <Textarea placeholder="Describe your teaching experience and background" value={bio} onChange={(e) => setBio(e.target.value)} className="min-h-[100px]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Experience (years)</Label>
                <Input type="number" min={0} value={experience} onChange={(e) => setExperience(Number(e.target.value))} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Languages</Label>
                <Input placeholder="e.g., English, Urdu" value={languages} onChange={(e) => setLanguages(e.target.value)} />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Teaching Style (optional)</Label>
              <Input placeholder="e.g., Conceptual, practice-based, exam-focused" value={teachingStyle} onChange={(e) => setTeachingStyle(e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label>Certifications (optional)</Label>
              <Input placeholder="Comma-separated" value={certifications} onChange={(e) => setCertifications(e.target.value)} />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Application'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
