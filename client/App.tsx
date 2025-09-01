import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import CareerGuidance from "./pages/CareerGuidance";
import StudentProfile from "./pages/StudentProfile";
import Universities from "./pages/Universities";
import UniversityDetail from "./pages/UniversityDetail";
import PeerSupport from "./pages/PeerSupport";
import Marketplace from "./pages/Marketplace";
import Hostels from "./pages/Hostels";
import StudyResources from "./pages/StudyResources";
import Complaints from "./pages/Complaints";
import PlaceholderPage from "./pages/PlaceholderPage";
import AdminDashboard from "./pages/AdminDashboardEnhanced";
import {
  Building,
  Users,
  ShoppingBag,
  MapPin,
  BookOpen,
  MessageCircle,
  Trophy,
  HelpCircle,
  Info,
  Mail,
  Shield,
  FileText,
  Rss
} from "lucide-react";

const queryClient = new QueryClient();

import { useEffect } from "react";

const App = () => {
  useEffect(() => {
    const onError = (event: any) => {
      if (event?.message === 'ResizeObserver loop completed with undelivered notifications.') {
        event.stopImmediatePropagation?.();
      }
    };
    const onRejection = (event: any) => {
      const msg = event?.reason?.message || event?.message;
      if (msg === 'ResizeObserver loop completed with undelivered notifications.') {
        event.preventDefault?.();
      }
    };
    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onRejection);
    return () => {
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onRejection);
    };
  }, []);

  return (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/career-guidance" element={<CareerGuidance />} />
          <Route path="/profile" element={<StudentProfile />} />
          <Route path="/admin" element={<AdminDashboard />} />

          {/* Universities */}
          <Route path="/universities" element={<Universities />} />
          <Route path="/universities/:id" element={<UniversityDetail />} />

          {/* Peer Support */}
          <Route path="/peer-support" element={<PeerSupport />} />

          {/* Marketplace */}
          <Route path="/marketplace" element={<Marketplace />} />

          {/* Hostels */}
          <Route path="/hostels" element={<Hostels />} />

          {/* Complaints */}
          <Route path="/complaints" element={<Complaints />} />

          {/* Other Pages */}
          <Route
            path="/blog"
            element={
              <PlaceholderPage
                title="CareerMap Blog"
                description="Read latest articles about career guidance, university life, and academic success stories from Pakistan."
                icon={Rss}
                features={[
                  "Career guidance articles",
                  "University life tips",
                  "Success stories",
                  "Academic advice",
                  "Industry insights",
                  "Student interviews"
                ]}
              />
            }
          />

          <Route
            path="/success-stories"
            element={
              <PlaceholderPage
                title="Success Stories"
                description="Get inspired by real success stories from Pakistani students who achieved their academic and career goals."
                icon={Trophy}
                features={[
                  "Student success journeys",
                  "Career transformation stories",
                  "University admission wins",
                  "Mentorship impact stories",
                  "Video testimonials",
                  "Photo galleries"
                ]}
              />
            }
          />

          <Route
            path="/help"
            element={
              <PlaceholderPage
                title="Help Center"
                description="Find answers to common questions and get support for using the CareerMap platform."
                icon={HelpCircle}
                features={[
                  "Frequently asked questions",
                  "Platform tutorials",
                  "Contact support",
                  "Live chat assistance",
                  "Video guides",
                  "Troubleshooting tips"
                ]}
              />
            }
          />

          <Route
            path="/about"
            element={
              <PlaceholderPage
                title="About CareerMap"
                description="Learn about our mission to empower Pakistani students and transform educational journeys."
                icon={Info}
                features={[
                  "Our mission and vision",
                  "Team introduction",
                  "Company history",
                  "Impact statistics",
                  "Press coverage",
                  "Partnership opportunities"
                ]}
              />
            }
          />

          <Route
            path="/contact"
            element={
              <PlaceholderPage
                title="Contact Us"
                description="Get in touch with the CareerMap team for support, partnerships, or general inquiries."
                icon={Mail}
                features={[
                  "Contact form",
                  "Office locations",
                  "Phone numbers",
                  "Email addresses",
                  "Social media links",
                  "Response time info"
                ]}
              />
            }
          />

          <Route
            path="/privacy"
            element={
              <PlaceholderPage
                title="Privacy Policy"
                description="Learn how we protect and handle your personal data on the CareerMap platform."
                icon={Shield}
                features={[
                  "Data collection practices",
                  "Information usage",
                  "Third-party sharing",
                  "Security measures",
                  "Cookie policy",
                  "User rights"
                ]}
              />
            }
          />

          <Route
            path="/terms"
            element={
              <PlaceholderPage
                title="Terms of Service"
                description="Read the terms and conditions for using the CareerMap platform and services."
                icon={FileText}
                features={[
                  "Service terms",
                  "User responsibilities",
                  "Prohibited activities",
                  "Account policies",
                  "Limitation of liability",
                  "Dispute resolution"
                ]}
              />
            }
          />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
  );
};

createRoot(document.getElementById("root")!).render(<App />);
