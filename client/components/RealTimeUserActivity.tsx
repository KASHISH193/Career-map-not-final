import React, { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { ScrollArea } from './ui/scroll-area';
import { Users, UserPlus, Clock, Activity } from 'lucide-react';

interface UserActivity {
  type: 'user_registered' | 'user_login' | 'user_logout';
  user: {
    _id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
  };
  timestamp: string;
  message: string;
}

interface RealTimeStats {
  totalUsers: number;
  activeUsers: number;
  newSignupsToday: number;
  onlineNow: number;
}

export const RealTimeUserActivity: React.FC = () => {
  const [activities, setActivities] = useState<UserActivity[]>([]);
  const [stats, setStats] = useState<RealTimeStats>({
    totalUsers: 3,
    activeUsers: 2,
    newSignupsToday: 1,
    onlineNow: 1
  });
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Initialize socket connection
    const socketInstance = io();
    setSocket(socketInstance);

    socketInstance.on('connect', () => {
      setIsConnected(true);
      console.log('Admin connected to real-time updates');
    });

    socketInstance.on('disconnect', () => {
      setIsConnected(false);
      console.log('Admin disconnected from real-time updates');
    });

    // Listen for new user registrations
    socketInstance.on('admin:new-user', (data: UserActivity) => {
      setActivities(prev => [data, ...prev.slice(0, 9)]); // Keep only last 10 activities
      
      // Update stats
      setStats(prev => ({
        ...prev,
        totalUsers: prev.totalUsers + 1,
        newSignupsToday: prev.newSignupsToday + 1,
        onlineNow: prev.onlineNow + 1
      }));
    });

    // Listen for user login/logout events
    socketInstance.on('admin:user-activity', (data: UserActivity) => {
      setActivities(prev => [data, ...prev.slice(0, 9)]);
      
      if (data.type === 'user_login') {
        setStats(prev => ({ ...prev, onlineNow: prev.onlineNow + 1 }));
      } else if (data.type === 'user_logout') {
        setStats(prev => ({ ...prev, onlineNow: Math.max(0, prev.onlineNow - 1) }));
      }
    });

    // Cleanup on unmount
    return () => {
      socketInstance.disconnect();
    };
  }, []);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'user_registered':
        return <UserPlus className="h-4 w-4 text-green-500" />;
      case 'user_login':
        return <Activity className="h-4 w-4 text-blue-500" />;
      case 'user_logout':
        return <Clock className="h-4 w-4 text-gray-500" />;
      default:
        return <Users className="h-4 w-4 text-gray-400" />;
    }
  };

  const getBadgeVariant = (role: string) => {
    return role === 'admin' ? 'destructive' : 'secondary';
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  return (
    <div className="space-y-6">
      {/* Real-time Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalUsers}</div>
            <p className="text-xs text-muted-foreground">Registered users</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeUsers}</div>
            <p className="text-xs text-muted-foreground">Last 7 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Today</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.newSignupsToday}</div>
            <p className="text-xs text-muted-foreground">New signups</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Online Now</CardTitle>
            <div className={`h-3 w-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.onlineNow}</div>
            <p className="text-xs text-muted-foreground">Currently active</p>
          </CardContent>
        </Card>
      </div>

      {/* Real-time Activity Feed */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Live User Activity
            {isConnected && (
              <Badge variant="outline" className="text-green-600 border-green-600">
                🟢 Live
              </Badge>
            )}
          </CardTitle>
          <CardDescription>
            Real-time updates of user registrations and activity
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px]">
            {activities.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Activity className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Waiting for user activity...</p>
                <p className="text-sm">New user registrations will appear here in real-time</p>
              </div>
            ) : (
              <div className="space-y-4">
                {activities.map((activity, index) => (
                  <div
                    key={`${activity.timestamp}-${index}`}
                    className="flex items-start gap-3 p-3 rounded-lg border bg-card/50 hover:bg-card transition-colors"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs">
                        {getInitials(activity.user.firstName, activity.user.lastName)}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        {getActivityIcon(activity.type)}
                        <span className="font-medium text-sm">
                          {activity.user.firstName} {activity.user.lastName}
                        </span>
                        <Badge variant={getBadgeVariant(activity.user.role)} className="text-xs">
                          {activity.user.role}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground">
                        {activity.message}
                      </p>
                      
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{activity.user.email}</span>
                        <span>•</span>
                        <span>{formatTime(activity.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
};
