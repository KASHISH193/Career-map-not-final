import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import Navigation from "@/components/Navigation";
import {
  Target,
  Lightbulb,
  TrendingUp,
  BookOpen,
  Users,
  Building,
  Star,
  ArrowRight,
  CheckCircle,
  Clock,
  DollarSign,
  Award,
  Code,
  Stethoscope,
  Calculator,
  Palette,
  Briefcase,
  Cpu
} from "lucide-react";

export default function CareerGuidance() {
  const [selectedField, setSelectedField] = useState("");
  const [currentStep, setCurrentStep] = useState(0);

  const careerFields = [
    {
      id: "engineering",
      name: "Engineering & Technology",
      icon: Cpu,
      color: "bg-blue-100 text-blue-600",
      description: "Build the future with cutting-edge technology",
      salaryRange: "Rs. 50,000 - 200,000+",
      jobGrowth: "15%",
      degrees: ["Computer Science", "Electrical Engineering", "Mechanical Engineering", "Software Engineering"],
      skills: ["Programming", "Problem Solving", "Mathematics", "Critical Thinking"]
    },
    {
      id: "medical",
      name: "Medical & Healthcare",
      icon: Stethoscope,
      color: "bg-red-100 text-red-600",
      description: "Save lives and improve human health",
      salaryRange: "Rs. 80,000 - 300,000+",
      jobGrowth: "12%",
      degrees: ["MBBS", "BDS", "Pharmacy", "Nursing", "Physiotherapy"],
      skills: ["Empathy", "Attention to Detail", "Biology", "Communication"]
    },
    {
      id: "business",
      name: "Business & Finance",
      icon: Briefcase,
      color: "bg-green-100 text-green-600",
      description: "Lead organizations and drive economic growth",
      salaryRange: "Rs. 40,000 - 250,000+",
      jobGrowth: "10%",
      degrees: ["BBA", "MBA", "Commerce", "Accounting", "Economics"],
      skills: ["Leadership", "Analytics", "Communication", "Strategic Thinking"]
    },
    {
      id: "arts",
      name: "Arts & Design",
      icon: Palette,
      color: "bg-purple-100 text-purple-600",
      description: "Express creativity and shape cultural narratives",
      salaryRange: "Rs. 30,000 - 150,000+",
      jobGrowth: "8%",
      degrees: ["Fine Arts", "Graphic Design", "Mass Communication", "Literature"],
      skills: ["Creativity", "Visual Thinking", "Communication", "Cultural Awareness"]
    }
  ];

  const journeySteps = [
    {
      title: "Discover Your Interests",
      description: "Take our assessment to identify your passions and strengths",
      icon: Target,
      status: currentStep >= 0 ? "completed" : "pending"
    },
    {
      title: "Explore Career Paths",
      description: "Learn about different careers that match your interests",
      icon: Lightbulb,
      status: currentStep >= 1 ? "completed" : "pending"
    },
    {
      title: "Choose Your Degree",
      description: "Select the right academic program for your chosen career",
      icon: BookOpen,
      status: currentStep >= 2 ? "completed" : "pending"
    },
    {
      title: "Find Universities",
      description: "Discover universities that offer your preferred program",
      icon: Building,
      status: currentStep >= 3 ? "completed" : "pending"
    },
    {
      title: "Connect with Mentors",
      description: "Get guidance from students and professionals in your field",
      icon: Users,
      status: currentStep >= 4 ? "completed" : "pending"
    }
  ];

  const popularCareers = [
    {
      title: "Software Developer",
      field: "Engineering",
      demand: "Very High",
      salary: "Rs. 60,000 - 200,000+",
      skills: ["Programming", "Problem Solving", "Algorithms"],
      growth: "+22%"
    },
    {
      title: "Doctor",
      field: "Medical",
      demand: "High",
      salary: "Rs. 100,000 - 300,000+",
      skills: ["Medical Knowledge", "Empathy", "Decision Making"],
      growth: "+15%"
    },
    {
      title: "Financial Analyst",
      field: "Business",
      demand: "High",
      salary: "Rs. 50,000 - 150,000+",
      skills: ["Analytics", "Finance", "Communication"],
      growth: "+12%"
    },
    {
      title: "Graphic Designer",
      field: "Arts",
      demand: "Moderate",
      salary: "Rs. 35,000 - 100,000+",
      skills: ["Design", "Creativity", "Software Skills"],
      growth: "+8%"
    }
  ];

  const handleFieldSelect = (fieldId: string) => {
    setSelectedField(fieldId);
    setCurrentStep(1);
  };

  const nextStep = () => {
    if (currentStep < journeySteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-info/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-4">
              <Target className="w-4 h-4 mr-2" />
              AI-Powered Career Guidance
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Discover Your Perfect
              <span className="text-primary block">Career Path</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Get personalized career recommendations based on your interests, skills, and goals. 
              Our smart journey generator guides you from exploration to achievement.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" onClick={() => setCurrentStep(0)}>
                Start Career Assessment
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/universities">
                  Browse Universities
                </Link>
              </Button>
            </div>

            {/* Progress Indicator */}
            <div className="max-w-2xl mx-auto">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-muted-foreground">Your Journey Progress</span>
                <span className="text-sm font-medium">{currentStep + 1} of {journeySteps.length}</span>
              </div>
              <Progress value={(currentStep + 1) / journeySteps.length * 100} className="h-2" />
            </div>
          </div>
        </div>
      </section>

      {/* Journey Steps */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Your Career Journey in 5 Steps</h2>
            <p className="text-xl text-muted-foreground">
              Follow our proven path to discover and achieve your dream career
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {journeySteps.map((step, index) => (
              <Card 
                key={index} 
                className={`relative ${
                  step.status === "completed" ? "bg-primary/5 border-primary/20" : ""
                } ${index === currentStep ? "ring-2 ring-primary" : ""}`}
              >
                <CardHeader className="text-center">
                  <div className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-4 ${
                    step.status === "completed" 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-muted text-muted-foreground"
                  }`}>
                    {step.status === "completed" ? (
                      <CheckCircle className="h-6 w-6" />
                    ) : (
                      <step.icon className="h-6 w-6" />
                    )}
                  </div>
                  <div className="text-sm font-semibold text-primary mb-2">Step {index + 1}</div>
                  <CardTitle className="text-base">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-sm">
                    {step.description}
                  </CardDescription>
                </CardContent>
                
                {index < journeySteps.length - 1 && (
                  <ArrowRight className="hidden md:block absolute -right-4 top-1/2 transform -translate-y-1/2 h-6 w-6 text-muted-foreground" />
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Career Fields Explorer */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Explore Career Fields</h2>
            <p className="text-xl text-muted-foreground">
              Discover different career paths and find the one that excites you most
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {careerFields.map((field) => (
              <Card 
                key={field.id} 
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  selectedField === field.id ? "ring-2 ring-primary bg-primary/5" : ""
                }`}
                onClick={() => handleFieldSelect(field.id)}
              >
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg ${field.color} flex items-center justify-center mb-4`}>
                    <field.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg">{field.name}</CardTitle>
                  <CardDescription>{field.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Salary Range:</span>
                      <span className="font-medium">{field.salaryRange}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Job Growth:</span>
                      <Badge variant="secondary" className="text-xs">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        {field.jobGrowth}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {selectedField && (
            <div className="mt-12 max-w-4xl mx-auto">
              <Card className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-4">
                    Great choice! Let's explore {careerFields.find(f => f.id === selectedField)?.name}
                  </h3>
                  <Button onClick={nextStep}>
                    Continue Your Journey
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </Card>
            </div>
          )}
        </div>
      </section>

      {/* Popular Careers */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Popular Career Paths</h2>
            <p className="text-xl text-muted-foreground">
              Trending careers with high demand in Pakistan's job market
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularCareers.map((career, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{career.field}</Badge>
                    <Badge className="bg-success/10 text-success">
                      {career.growth}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{career.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center text-sm text-muted-foreground mb-1">
                        <DollarSign className="w-4 h-4 mr-1" />
                        Salary Range
                      </div>
                      <div className="font-medium">{career.salary}</div>
                    </div>
                    
                    <div>
                      <div className="flex items-center text-sm text-muted-foreground mb-2">
                        <Award className="w-4 h-4 mr-1" />
                        Key Skills
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {career.skills.slice(0, 2).map((skill, skillIndex) => (
                          <Badge key={skillIndex} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {career.skills.length > 2 && (
                          <Badge variant="secondary" className="text-xs">
                            +{career.skills.length - 2} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Demand:</span>
                      <span className={`font-medium ${
                        career.demand === "Very High" ? "text-success" :
                        career.demand === "High" ? "text-info" : "text-warning"
                      }`}>
                        {career.demand}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-info">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready to Start Your Career Journey?
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Get personalized guidance, connect with mentors, and take the first step 
              towards your dream career today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                Take Career Assessment
                <Target className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary" asChild>
                <Link to="/peer-support">
                  Find a Mentor
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
