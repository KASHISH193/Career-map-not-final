import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import {
  GraduationCap,
  MapPin,
  BookOpen,
  Users,
  ShoppingBag,
  Target,
  Star,
  Building,
  Lightbulb,
  TrendingUp,
  Shield,
  Heart,
  ArrowRight,
  CheckCircle,
  Zap
} from "lucide-react";

export default function Index() {
  const features = [
    {
      icon: Target,
      title: "Smart Career Journey",
      description: "AI-powered career path recommendations based on your interests, skills, and aspirations.",
      color: "bg-primary/10 text-primary",
      href: "/career-guidance"
    },
    {
      icon: Building,
      title: "University Discovery",
      description: "Explore 500+ universities across Pakistan with detailed admission requirements and fees.",
      color: "bg-info/10 text-info",
      href: "/universities"
    },
    {
      icon: Users,
      title: "Peer Mentorship",
      description: "Connect with verified student mentors and tutors for academic guidance and support.",
      color: "bg-success/10 text-success",
      href: "/peer-support"
    },
    {
      icon: ShoppingBag,
      title: "Student Marketplace",
      description: "Buy and sell used books, laptops, and study materials from verified student accounts.",
      color: "bg-warning/10 text-warning",
      href: "/marketplace"
    },
    {
      icon: MapPin,
      title: "Safe Hostels",
      description: "Find verified hostels near your university with detailed reviews and safety ratings.",
      color: "bg-purple-100 text-purple-600",
      href: "/hostels"
    },
    {
      icon: BookOpen,
      title: "Complaints",
      description: "Submit and track your complaints. Our team will review and respond.",
      color: "bg-blue-100 text-blue-600",
      href: "/complaints"
    }
  ];

  const stats = [
    { number: "50,000+", label: "Active Students", icon: Users },
    { number: "500+", label: "Universities", icon: Building },
    { number: "2,000+", label: "Mentors", icon: Star },
    { number: "15,000+", label: "Success Stories", icon: TrendingUp }
  ];

  const testimonials = [
    {
      name: "Ayesha Khan",
      role: "MBBS Student, Aga Khan University",
      content: "CareerMap helped me navigate from pre-med to medical school. The mentor guidance was invaluable!",
      avatar: "AK"
    },
    {
      name: "Hassan Ali",
      role: "Computer Science Graduate",
      content: "Found my dream university and even my hostel through CareerMap. Saved me months of research!",
      avatar: "HA"
    },
    {
      name: "Fatima Sheikh",
      role: "Business Student, LUMS",
      content: "The peer support system is amazing. Got help with everything from notes to career advice.",
      avatar: "FS"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-info/5 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  <Zap className="w-4 h-4 mr-2" />
                  Pakistan's #1 Student Platform
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                  Your Journey to
                  <span className="text-primary block">Academic Success</span>
                  Starts Here
                </h1>
                <p className="text-xl text-muted-foreground max-w-md">
                  Navigate your educational journey with AI-powered guidance, connect with mentors, 
                  and access everything you need to succeed as a student in Pakistan.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg px-8" asChild>
                  <Link to="/career-guidance">
                    Start Your Journey
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8" asChild>
                  <Link to="/universities">
                    Explore Universities
                  </Link>
                </Button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                {stats.slice(0, 2).map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-primary">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5">
                  <Target className="h-8 w-8 text-primary mb-4" />
                  <h3 className="font-semibold mb-2">Career Guidance</h3>
                  <p className="text-sm text-muted-foreground">AI-powered recommendations</p>
                </Card>
                <Card className="p-6 bg-gradient-to-br from-info/10 to-info/5 mt-8">
                  <Building className="h-8 w-8 text-info mb-4" />
                  <h3 className="font-semibold mb-2">Universities</h3>
                  <p className="text-sm text-muted-foreground">500+ verified institutions</p>
                </Card>
                <Card className="p-6 bg-gradient-to-br from-success/10 to-success/5 -mt-4">
                  <Users className="h-8 w-8 text-success mb-4" />
                  <h3 className="font-semibold mb-2">Mentorship</h3>
                  <p className="text-sm text-muted-foreground">Peer support network</p>
                </Card>
                <Card className="p-6 bg-gradient-to-br from-warning/10 to-warning/5 mt-4">
                  <MapPin className="h-8 w-8 text-warning mb-4" />
                  <h3 className="font-semibold mb-2">Safe Hostels</h3>
                  <p className="text-sm text-muted-foreground">Verified accommodations</p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              <Lightbulb className="w-4 h-4 mr-2" />
              Complete Platform
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Everything You Need for Academic Success
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From career guidance to university selection, peer support to accommodation - 
              we've got every aspect of your educational journey covered.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 cursor-pointer" asChild>
                <Link to={feature.href}>
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4`}>
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="group-hover:text-primary transition-colors">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center`}>
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              <Heart className="w-4 h-4 mr-2" />
              Student Stories
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Trusted by Students Across Pakistan
            </h2>
            <p className="text-xl text-muted-foreground">
              Real stories from students who transformed their academic journey with CareerMap
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <CardContent className="space-y-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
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
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Ready to Transform Your Academic Journey?
            </h2>
            <p className="text-xl text-white/80">
              Join thousands of students who are already using CareerMap to navigate 
              their path to success. Start your journey today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8" asChild>
                <Link to="/career-guidance">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent border-white text-white hover:bg-white hover:text-primary" asChild>
                <Link to="/universities">
                  Browse Universities
                </Link>
              </Button>
            </div>

            <div className="flex items-center justify-center space-x-8 pt-8">
              <div className="flex items-center space-x-2 text-white/80">
                <CheckCircle className="h-5 w-5" />
                <span>Free to use</span>
              </div>
              <div className="flex items-center space-x-2 text-white/80">
                <Shield className="h-5 w-5" />
                <span>Verified mentors</span>
              </div>
              <div className="flex items-center space-x-2 text-white/80">
                <Star className="h-5 w-5" />
                <span>5000+ reviews</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <GraduationCap className="h-6 w-6" />
                <span className="text-xl font-bold">CareerMap</span>
              </div>
              <p className="text-background/70">
                Empowering Pakistani students to achieve their academic and career goals through 
                smart guidance and peer support.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-background/70">
                <li><Link to="/career-guidance" className="hover:text-background">Career Guidance</Link></li>
                <li><Link to="/universities" className="hover:text-background">Universities</Link></li>
                <li><Link to="/peer-support" className="hover:text-background">Peer Support</Link></li>
                <li><Link to="/marketplace" className="hover:text-background">Marketplace</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-background/70">
                <li><Link to="/hostels" className="hover:text-background">Hostels</Link></li>
                <li><Link to="/blog" className="hover:text-background">Blog</Link></li>
                <li><Link to="/success-stories" className="hover:text-background">Success Stories</Link></li>
                <li><Link to="/help" className="hover:text-background">Help Center</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-background/70">
                <li><Link to="/about" className="hover:text-background">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-background">Contact</Link></li>
                <li><Link to="/privacy" className="hover:text-background">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-background">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-background/20 mt-8 pt-8 text-center text-background/70">
            <p>&copy; 2024 CareerMap. All rights reserved. Made with ❤️ for Pakistani students.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
