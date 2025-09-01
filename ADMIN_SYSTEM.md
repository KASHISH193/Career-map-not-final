# Admin System Documentation

## 🔐 Admin Account System

The Career Map application now includes a comprehensive admin system that allows a single administrator to manage all users and platform data.

## ✨ Key Features

### 🎯 **Single Admin Policy**
- Only **ONE** admin account can exist in the system
- Only **ONE** admin can be logged in at a time
- Admin sessions expire after 24 hours of inactivity

### 👑 **Admin Registration**
- Admin accounts require **CNIC verification** (13-digit Pakistani CNIC)
- Special registration flow with role selection
- Enhanced security validation

### 📊 **Admin Dashboard**
- Complete platform statistics and analytics
- User management with CRUD operations
- Real-time user activity monitoring
- Bulk user operations

## 🚀 Getting Started

### Creating an Admin Account

1. **Navigate to Registration**: Click "Get Started" or "Sign In"
2. **Fill Basic Information**: 
   - First Name
   - Last Name
   - Email Address
   - Password (minimum 6 characters)

3. **Select Account Type**: Choose "Admin" option
4. **CNIC Verification**: Enter your 13-digit CNIC number
5. **Submit**: Complete registration

> **Note**: If an admin account already exists, you'll receive an error message.

### Admin Login

1. **Login Process**: Use your email and password
2. **Single Session**: If another admin is active, you'll be denied access
3. **Dashboard Access**: Successful login redirects to `/admin`

## 🛠️ Admin Capabilities

### 👥 **User Management**
- **View All Users**: Complete user list with search and filtering
- **User Details**: Full profile information including:
  - Personal information (name, email, CNIC for admins)
  - Education details (degree, institution, graduation year)
  - Skills and career interests
  - Progress tracking (courses, certifications, career paths)
  - Activity history (last active, join date)

- **CRUD Operations**:
  - ✅ **Create**: Register new users (admin registration restricted)
  - ✅ **Read**: View detailed user profiles
  - ✅ **Update**: Modify user information
  - ✅ **Delete**: Remove user accounts (except other admins)

### 📈 **Dashboard Analytics**
- **User Statistics**:
  - Total registered users
  - Active users (last 7 days)
  - New signups (last 30 days)
  - Admin count

- **Content Statistics**:
  - Available career paths
  - Active skills in database
  - Course catalog size
  - Job opportunities

### 🔍 **Advanced Features**
- **User Search**: Find users by name, email, or other criteria
- **Activity Monitoring**: Track user engagement and platform usage
- **Bulk Operations**: Perform actions on multiple users
- **Real-time Updates**: Live dashboard data

## 🔒 Security Features

### 🛡️ **Access Control**
- **Role-based Authentication**: JWT tokens include role information
- **Admin Middleware**: Protected routes require admin privileges
- **Session Management**: Automatic logout after inactivity

### 🔐 **Data Protection**
- **Password Hashing**: Secure bcrypt encryption
- **CNIC Validation**: 13-digit format verification
- **Input Sanitization**: Prevent injection attacks

### 🚫 **Restrictions**
- **Self-Protection**: Admins cannot delete their own accounts
- **Admin Immunity**: Cannot delete other admin accounts
- **Single Login**: Prevents multiple admin sessions

## 📱 Frontend Components

### 🎨 **Admin Dashboard** (`/admin`)
- Modern React interface with TypeScript
- Responsive design for all screen sizes
- Real-time data updates
- Interactive user management

### ��� **Enhanced Registration**
- Dynamic form with role selection
- CNIC input validation
- Real-time feedback
- Error handling

### 🧭 **Navigation Updates**
- Admin dashboard link for admin users
- Role-based menu items
- User dropdown with admin indicators

## 🚦 API Endpoints

### 🔐 **Authentication**
```
POST /api/auth/register   # Enhanced with role and CNIC
POST /api/auth/login      # Single admin session check
GET  /api/auth/me         # Current user with role
```

### 👑 **Admin Routes** (Requires Admin Token)
```
GET    /api/admin/users                    # List all users
GET    /api/admin/users/:id                # Get user details
PUT    /api/admin/users/:id                # Update user
DELETE /api/admin/users/:id                # Delete user
GET    /api/admin/dashboard/stats          # Dashboard statistics
GET    /api/admin/users/recent-activities  # Recent user activities
POST   /api/admin/users/bulk-action        # Bulk operations
```

## 💻 Usage Examples

### 🎯 **Admin Registration**
```typescript
const registerAdmin = async () => {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'admin@careermap.com',
      password: 'securepassword',
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      cnic: '1234567890123'
    })
  });
};
```

### 📊 **Fetching Dashboard Data**
```typescript
const fetchDashboardStats = async (token: string) => {
  const response = await fetch('/api/admin/dashboard/stats', {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return response.json();
};
```

### 👤 **Managing Users**
```typescript
const deleteUser = async (userId: string, token: string) => {
  const response = await fetch(`/api/admin/users/${userId}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${token}` }
  });
};
```

## 🎛️ Admin Dashboard Features

### 📋 **User Table**
- Sortable columns (name, role, last active)
- Search functionality
- Action buttons (view, edit, delete)
- Role badges (admin/user distinction)
- Avatar display

### 📄 **User Details Modal**
- Complete user profile view
- Education information
- Skills and interests display
- Progress tracking statistics
- Activity timeline

### 📊 **Statistics Cards**
- Real-time counters
- Visual progress indicators
- Trend information
- Color-coded metrics

## 🔧 Technical Implementation

### 🗄️ **Database Changes**
```typescript
// User model updates
{
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  cnic: { type: String, sparse: true, unique: true }
}
```

### 🛡️ **Middleware**
```typescript
// Admin-only route protection
export const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
};
```

### ⚛️ **React Context**
```typescript
// Enhanced auth context with role support
interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  register: (email, password, firstName, lastName, role?, cnic?) => Promise<void>;
}
```

## 🎉 Success Scenarios

### ✅ **Admin Account Creation**
1. First admin registers successfully with CNIC
2. Receives confirmation and automatic login
3. Access to admin dashboard immediately

### ✅ **User Management**
1. Admin views comprehensive user list
2. Searches and filters users effectively
3. Views detailed user profiles
4. Performs user operations successfully

### ✅ **Security Enforcement**
1. Second admin registration blocked
2. Concurrent admin login prevented
3. Protected routes secure from regular users

## ⚠️ Important Notes

### 🚨 **Single Admin Rule**
- Only one admin account can exist
- Multiple admin registrations will fail
- Admin deletion requires special handling

### 🔒 **Security Considerations**
- CNIC is sensitive data - store securely
- Admin sessions have extended timeout
- Regular security audits recommended

### 📱 **Browser Support**
- Modern browsers with JavaScript enabled
- Responsive design for mobile devices
- Progressive web app capabilities

## 🎯 Next Steps

The admin system is now fully operational and ready for production use. The single admin can:

1. ✅ Register with CNIC verification
2. ✅ Access comprehensive dashboard
3. ✅ Manage all user accounts
4. ✅ View detailed user information
5. ✅ Perform CRUD operations safely
6. ✅ Monitor platform statistics

The system enforces security best practices while providing powerful management capabilities for the Career Map platform.
