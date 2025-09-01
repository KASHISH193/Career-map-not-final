import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import { Construction, ArrowLeft, MessageCircle } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  features: string[];
  color?: string;
}

export default function PlaceholderPage({ 
  title, 
  description, 
  icon: Icon, 
  features, 
  color = "bg-primary/10 text-primary" 
}: PlaceholderPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* Back Button */}
            <div className="flex justify-start mb-8">
              <Button variant="ghost" asChild>
                <Link to="/">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Link>
              </Button>
            </div>

            {/* Coming Soon Card */}
            <Card className="p-12">
              <CardHeader>
                <div className={`w-20 h-20 mx-auto rounded-full ${color} flex items-center justify-center mb-6`}>
                  <Icon className="h-10 w-10" />
                </div>
                <CardTitle className="text-3xl lg:text-4xl font-bold mb-4">
                  {title}
                </CardTitle>
                <p className="text-xl text-muted-foreground mb-8">
                  {description}
                </p>
              </CardHeader>
              
              <CardContent>
                <div className="bg-warning/10 border border-warning/20 rounded-lg p-6 mb-8">
                  <div className="flex items-center justify-center mb-4">
                    <Construction className="h-8 w-8 text-warning mr-3" />
                    <h3 className="text-xl font-semibold text-warning">Coming Soon!</h3>
                  </div>
                  <p className="text-muted-foreground">
                    We're working hard to bring you this amazing feature. 
                    This page will include all the functionality you need for {title.toLowerCase()}.
                  </p>
                </div>

                {/* Planned Features */}
                <div className="text-left max-w-2xl mx-auto mb-8">
                  <h4 className="text-lg font-semibold mb-4 text-center">Planned Features:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                        <div className="w-2 h-2 rounded-full bg-primary"></div>
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild>
                    <Link to="/">
                      Explore Other Features
                    </Link>
                  </Button>
                  <Button variant="outline">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Request Early Access
                  </Button>
                </div>

                {/* Encouragement to Continue */}
                <div className="mt-12 p-6 bg-primary/5 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    💡 <strong>Want this feature built next?</strong> Continue prompting our AI assistant 
                    to help build out this specific page with all the functionality you need!
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
