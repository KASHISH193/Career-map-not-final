import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { RealTimeUserActivity } from '../components/RealTimeUserActivity';
import { UserManagement } from '../components/UserManagement';
import Navigation from '../components/Navigation';
import { Button } from '../components/ui/button';
import { Activity, Users, FileText, UserCog, AlertTriangle } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

const HostelsAdminSection: React.FC = () => {
  const { token } = useAuth();
  const [list, setList] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [form, setForm] = React.useState({ name: '', city: '', area: '', type: 'boys' });
  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/hostels');
      const data = await res.json();
      setList(data.hostels || []);
    } finally {
      setLoading(false);
    }
  };
  React.useEffect(() => { fetchAll(); }, []);

  const create = async () => {
    const res = await fetch('/api/hostels', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ name: form.name, city: form.city, area: form.area, type: form.type })
    });
    if (res.ok) { setForm({ name: '', city: '', area: '', type: 'boys' }); fetchAll(); }
  };
  const remove = async (id: string) => {
    const res = await fetch(`/api/hostels/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) fetchAll();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Hostels</CardTitle>
        <CardDescription>Manage hostels catalog (in-memory)</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>City</Label>
            <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>Area</Label>
            <Input value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>Type</Label>
            <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="boys">Boys</SelectItem>
                <SelectItem value="girls">Girls</SelectItem>
                <SelectItem value="co-ed">Co-ed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button onClick={create} disabled={!form.name || !form.city}>Add Hostel</Button>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="space-y-2">
            {list.map((h) => (
              <div key={h.id} className="p-3 border rounded flex items-center justify-between">
                <div>
                  <div className="font-medium">{h.name}</div>
                  <div className="text-xs text-muted-foreground">{h.location.city} • {h.type}</div>
                </div>
                <div className="space-x-2">
                  <Button size="sm" variant="destructive" onClick={() => remove(h.id)}>Delete</Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const UniversitiesAdminSection: React.FC = () => {
  const { token } = useAuth();
  const [list, setList] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [form, setForm] = React.useState({ name: '', shortName: '', city: '', type: 'public' });
  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/universities');
      const data = await res.json();
      setList(data.universities || []);
    } finally {
      setLoading(false);
    }
  };
  React.useEffect(() => { fetchAll(); }, []);

  const create = async () => {
    const res = await fetch('/api/universities', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(form)
    });
    if (res.ok) {
      setForm({ name: '', shortName: '', city: '', type: 'public' });
      fetchAll();
    }
  };

  const remove = async (id: string) => {
    const res = await fetch(`/api/universities/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) fetchAll();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Universities</CardTitle>
        <CardDescription>Manage universities catalog (in-memory)</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>Short Name</Label>
            <Input value={form.shortName} onChange={(e) => setForm({ ...form, shortName: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>City</Label>
            <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>Type</Label>
            <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="public">Public</SelectItem>
                <SelectItem value="private">Private</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button onClick={create} disabled={!form.name || !form.shortName || !form.city}>Add University</Button>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="space-y-2">
            {list.map((u) => (
              <div key={u.id} className="p-3 border rounded flex items-center justify-between">
                <div>
                  <div className="font-medium">{u.name} <span className="text-xs text-muted-foreground">({u.shortName})</span></div>
                  <div className="text-xs text-muted-foreground">{u.city} • {u.type}</div>
                </div>
                <div className="space-x-2">
                  <Button size="sm" variant="destructive" onClick={() => remove(u.id)}>Delete</Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const TutorApplicationsAdminSection: React.FC = () => {
  const { token } = useAuth();
  const [items, setItems] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(false);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/tutor-applications', { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      if (res.ok && data.success) setItems(data.data || []);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => { fetchAll(); }, []);

  const updateStatus = async (id: string, status: 'approved' | 'rejected' | 'pending') => {
    const res = await fetch(`/api/admin/tutor-applications/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status })
    });
    if (res.ok) fetchAll();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tutor Applications</CardTitle>
        <CardDescription>Review and approve or reject tutor applications</CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <p>Loading...</p>
        ) : items.length === 0 ? (
          <p className="text-muted-foreground">No applications yet.</p>
        ) : (
          <div className="space-y-3">
            {items.map((a) => (
              <div key={a._id} className="p-3 border rounded-md">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{a.user?.firstName} {a.user?.lastName} <span className="text-xs text-muted-foreground">({a.user?.email})</span></div>
                    <div className="text-xs text-muted-foreground">Subjects: {Array.isArray(a.subjects) ? a.subjects.join(', ') : ''}</div>
                  </div>
                  <div className="space-x-2">
                    <Button size="sm" variant="outline" onClick={() => updateStatus(a._id, 'pending')}>Mark Pending</Button>
                    <Button size="sm" variant="destructive" onClick={() => updateStatus(a._id, 'rejected')}>Reject</Button>
                    <Button size="sm" onClick={() => updateStatus(a._id, 'approved')}>Approve</Button>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="secondary">{a.status}</Badge>
                  <span className="text-xs text-muted-foreground">Applied {new Date(a.createdAt).toLocaleString()}</span>
                </div>
                <div className="text-sm mt-1">{a.bio}</div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const ComplaintsAdminSection: React.FC = () => {
  const { token } = useAuth();
  const [items, setItems] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(false);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/complaints', { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      if (res.ok && data.success) setItems(data.data || []);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => { fetchAll(); }, []);

  const updateStatus = async (id: string, status: 'open' | 'in_progress' | 'resolved') => {
    const res = await fetch(`/api/admin/complaints/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status })
    });
    if (res.ok) fetchAll();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Complaints</CardTitle>
        <CardDescription>Review and update complaint statuses</CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <p>Loading...</p>
        ) : items.length === 0 ? (
          <p className="text-muted-foreground">No complaints yet.</p>
        ) : (
          <div className="space-y-3">
            {items.map((c) => (
              <div key={c._id} className="p-3 border rounded-md">
                <div className="flex items-center justify-between">
                  <div className="font-medium">{c.title} <span className="text-xs text-muted-foreground">({c.category})</span></div>
                  <div className="space-x-2">
                    <Button size="sm" variant="outline" onClick={() => updateStatus(c._id, 'open')}>Open</Button>
                    <Button size="sm" variant="outline" onClick={() => updateStatus(c._id, 'in_progress')}>In Progress</Button>
                    <Button size="sm" onClick={() => updateStatus(c._id, 'resolved')}>Resolved</Button>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">from {c.userEmail} • {new Date(c.createdAt).toLocaleString()}</div>
                <div className="text-sm mt-1">{c.description}</div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const AdminDashboardEnhanced: React.FC = () => {
  const { user } = useAuth();

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-destructive">Access Denied</h1>
            <p className="text-muted-foreground">You need admin privileges to access this page.</p>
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
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {user.firstName}! Monitor and manage your platform.
          </p>
        </div>

        <Tabs defaultValue="realtime" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="realtime" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Real-time
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Users
            </TabsTrigger>
            <TabsTrigger value="complaints" className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Complaints
            </TabsTrigger>
            <TabsTrigger value="tutor-applications" className="flex items-center gap-2">
              <UserCog className="h-4 w-4" />
              Tutor Applications
            </TabsTrigger>
            <TabsTrigger value="reports" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Reports
            </TabsTrigger>
          </TabsList>

          {/* Real-time User Activity Tab */}
          <TabsContent value="realtime" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Real-time User Activity</h2>
                <p className="text-muted-foreground">
                  Monitor live user registrations and activity on your platform
                </p>
              </div>
            </div>
            <RealTimeUserActivity />
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <UserManagement />
          </TabsContent>



          {/* Complaints Tab */}
          <TabsContent value="complaints" className="space-y-6">
            <ComplaintsAdminSection />
          </TabsContent>

          {/* Tutor Applications Tab */}
          <TabsContent value="tutor-applications" className="space-y-6">
            <TutorApplicationsAdminSection />
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Reports & Abuse
                </CardTitle>
                <CardDescription>
                  Handle user reports and content moderation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Report management and abuse handling features will be available here.
                </p>
              </CardContent>
            </Card>
          </TabsContent>



        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboardEnhanced;
