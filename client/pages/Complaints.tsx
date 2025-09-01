import React, { useEffect, useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

interface Complaint {
  _id: string;
  title: string;
  category: 'general' | 'technical' | 'billing' | 'abuse' | 'other';
  description: string;
  status: 'open' | 'in_progress' | 'resolved';
  createdAt: string;
}

const ComplaintsPage: React.FC = () => {
  const { token, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState<Complaint[]>([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'general' | 'technical' | 'billing' | 'abuse' | 'other'>('general');
  const [description, setDescription] = useState('');

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/complaints', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && data.success) setList(data.data || []);
    } catch (e) {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated && token) fetchComplaints();
  }, [isAuthenticated, token]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      toast({ title: 'Error', description: 'Please fill title and description', variant: 'destructive' });
      return;
    }
    try {
      setLoading(true);
      const res = await fetch('/api/complaints', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ title, category, description })
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Failed to submit');
      toast({ title: 'Submitted', description: 'Complaint submitted successfully' });
      setTitle('');
      setCategory('general');
      setDescription('');
      fetchComplaints();
    } catch (e: any) {
      toast({ title: 'Error', description: e?.message || 'Failed to submit', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const statusBadge = (s: Complaint['status']) => (
    <Badge variant={s === 'resolved' ? 'default' : s === 'in_progress' ? 'warning' as any : 'secondary'}>
      {s.replace('_', ' ')}
    </Badge>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 py-8 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Submit a Complaint</CardTitle>
            <CardDescription>Share your issue; our team will review it.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={submit}>
              <div>
                <Input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
              </div>
              <div>
                <Select value={category} onValueChange={(v: any) => setCategory(v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General</SelectItem>
                    <SelectItem value="technical">Technical</SelectItem>
                    <SelectItem value="billing">Billing</SelectItem>
                    <SelectItem value="abuse">Abuse</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Textarea placeholder="Describe your issue" value={description} onChange={e => setDescription(e.target.value)} />
              </div>
              <Button type="submit" disabled={loading}>Submit</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Your Complaints</CardTitle>
            <CardDescription>Track status inside this card.</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p>Loading...</p>
            ) : list.length === 0 ? (
              <p className="text-muted-foreground">No complaints yet.</p>
            ) : (
              <div className="space-y-3">
                {list.map((c) => (
                  <div key={c._id} className="p-3 border rounded-md">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">{c.title}</div>
                      {statusBadge(c.status)}
                    </div>
                    <div className="text-xs text-muted-foreground">{new Date(c.createdAt).toLocaleString()}</div>
                    <div className="text-sm mt-1">{c.description}</div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ComplaintsPage;
