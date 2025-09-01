import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  User,
  Camera,
  Save,
  X,
  MapPin,
  Building,
  GraduationCap,
  Target,
  Mail,
  Phone,
  Calendar,
  Book
} from "lucide-react";

interface StudentData {
  name: string;
  email: string;
  phone: string;
  city: string;
  classLevel: string;
  university: string;
  department: string;
  semester: string;
  cgpa: string;
  interestedField: string;
  careerPath: string;
  joinDate: string;
  bio?: string;
  skills?: string[];
  dateOfBirth?: string;
  profileImage?: string;
}

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentData: StudentData;
  onSave: (data: StudentData) => void;
}

export default function EditProfileModal({ isOpen, onClose, studentData, onSave }: EditProfileModalProps) {
  const [formData, setFormData] = useState<StudentData>(studentData);
  const [activeTab, setActiveTab] = useState("personal");
  const [isLoading, setIsLoading] = useState(false);

  const cities = [
    "Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", 
    "Multan", "Peshawar", "Quetta", "Sialkot", "Gujranwala", "Other"
  ];

  const classLevels = [
    "Matric", "Inter", "Bachelor's", "Master's", "PhD"
  ];

  const interestedFields = [
    "Engineering & Technology",
    "Medical & Healthcare", 
    "Business & Finance",
    "Arts & Design",
    "Social Sciences",
    "Science & Research",
    "Education"
  ];

  const universities = [
    "University of Karachi",
    "University of Punjab",
    "National University of Sciences & Technology (NUST)",
    "Lahore University of Management Sciences (LUMS)",
    "Aga Khan University",
    "Institute of Business Administration (IBA)",
    "Quaid-i-Azam University",
    "University of Engineering & Technology (UET)",
    "COMSATS University",
    "Fast University",
    "Other"
  ];

  const departments = [
    "Computer Science",
    "Software Engineering", 
    "Electrical Engineering",
    "Mechanical Engineering",
    "Business Administration",
    "Medicine",
    "Dentistry",
    "Pharmacy",
    "Psychology",
    "Economics",
    "Other"
  ];

  const handleInputChange = (field: keyof StudentData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    onSave(formData);
    setIsLoading(false);
    onClose();
  };

  const handleCancel = () => {
    setFormData(studentData); // Reset form data
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleCancel}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center text-2xl">
            <User className="mr-2 h-6 w-6" />
            Edit Profile
          </DialogTitle>
          <DialogDescription>
            Update your profile information to help mentors and peers connect with you better.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="personal">Personal Info</TabsTrigger>
            <TabsTrigger value="academic">Academic Details</TabsTrigger>
            <TabsTrigger value="career">Career & Skills</TabsTrigger>
          </TabsList>

          {/* Personal Information Tab */}
          <TabsContent value="personal" className="space-y-6 mt-6">
            {/* Profile Picture Section */}
            <div className="flex items-center space-x-6">
              <Avatar className="h-24 w-24">
                <AvatarImage src={formData.profileImage || "/placeholder.svg"} alt={formData.name} />
                <AvatarFallback className="text-2xl font-bold bg-primary text-primary-foreground">
                  {formData.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <Button variant="outline" size="sm">
                  <Camera className="mr-2 h-4 w-4" />
                  Change Photo
                </Button>
                <p className="text-xs text-muted-foreground">
                  JPG, PNG or GIF. Maximum size of 2MB.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Enter your full name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="Enter your email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="+92 300 1234567"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Select value={formData.city} onValueChange={(value) => handleInputChange('city', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your city" />
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map((city) => (
                      <SelectItem key={city} value={city}>{city}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="bio">Bio (Optional)</Label>
                <Textarea
                  id="bio"
                  value={formData.bio || ''}
                  onChange={(e) => handleInputChange('bio', e.target.value)}
                  placeholder="Tell us about yourself..."
                  className="min-h-[100px]"
                />
              </div>
            </div>
          </TabsContent>

          {/* Academic Details Tab */}
          <TabsContent value="academic" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="classLevel">Education Level</Label>
                <Select value={formData.classLevel} onValueChange={(value) => handleInputChange('classLevel', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select education level" />
                  </SelectTrigger>
                  <SelectContent>
                    {classLevels.map((level) => (
                      <SelectItem key={level} value={level}>{level}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="university">University/Institution</Label>
                <Select value={formData.university} onValueChange={(value) => handleInputChange('university', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your university" />
                  </SelectTrigger>
                  <SelectContent>
                    {universities.map((uni) => (
                      <SelectItem key={uni} value={uni}>{uni}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="department">Department/Field of Study</Label>
                <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((dept) => (
                      <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="semester">Current Semester/Year</Label>
                <Input
                  id="semester"
                  value={formData.semester}
                  onChange={(e) => handleInputChange('semester', e.target.value)}
                  placeholder="e.g. 6th Semester, 3rd Year"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cgpa">CGPA/Grade</Label>
                <Input
                  id="cgpa"
                  value={formData.cgpa}
                  onChange={(e) => handleInputChange('cgpa', e.target.value)}
                  placeholder="e.g. 3.8, A Grade"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="joinDate">Enrollment Date</Label>
                <Input
                  id="joinDate"
                  type="month"
                  value={formData.joinDate}
                  onChange={(e) => handleInputChange('joinDate', e.target.value)}
                />
              </div>
            </div>
          </TabsContent>

          {/* Career & Skills Tab */}
          <TabsContent value="career" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="interestedField">Interested Field</Label>
                <Select value={formData.interestedField} onValueChange={(value) => handleInputChange('interestedField', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your field of interest" />
                  </SelectTrigger>
                  <SelectContent>
                    {interestedFields.map((field) => (
                      <SelectItem key={field} value={field}>{field}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="careerPath">Career Path/Goal</Label>
                <Input
                  id="careerPath"
                  value={formData.careerPath}
                  onChange={(e) => handleInputChange('careerPath', e.target.value)}
                  placeholder="e.g. Software Development, Medicine"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label>Skills & Interests</Label>
                <Textarea
                  placeholder="List your skills, hobbies, and interests (comma-separated)"
                  className="min-h-[100px]"
                />
                <p className="text-xs text-muted-foreground">
                  Help others find you by listing relevant skills and interests
                </p>
              </div>
            </div>

            {/* Career Progress Display */}
            <div className="border rounded-lg p-4 bg-muted/30">
              <h4 className="font-semibold mb-3 flex items-center">
                <Target className="mr-2 h-4 w-4" />
                Career Journey Progress
              </h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Profile Setup</span>
                  <Badge variant="secondary">Completed</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Career Assessment</span>
                  <Badge variant="secondary">Completed</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>University Selection</span>
                  <Badge variant="secondary">In Progress</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Mentor Connection</span>
                  <Badge variant="outline">Pending</Badge>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter className="mt-8">
          <Button variant="outline" onClick={handleCancel} disabled={isLoading}>
            <X className="mr-2 h-4 w-4" />
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? (
              <>
                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
