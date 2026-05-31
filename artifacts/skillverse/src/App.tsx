import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState, useEffect } from "react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";
import LoadingScreen from "@/components/LoadingScreen";

import Home from "@/pages/Home";
import About from "@/pages/About";
import Technologies from "@/pages/Technologies";
import Register from "@/pages/Register";
import Contribution from "@/pages/Contribution";

import WebDevelopment from "@/pages/courses/WebDevelopment";
import GenAI from "@/pages/courses/GenAI";
import Python from "@/pages/courses/Python";
import Java from "@/pages/courses/Java";
import DevOps from "@/pages/courses/DevOps";
import ApplicationSupport from "@/pages/courses/ApplicationSupport";
import ImageGeneration from "@/pages/courses/ImageGeneration";
import DigitalMarketing from "@/pages/courses/DigitalMarketing";
import Experts from "@/pages/Experts";

import Certificate from "@/pages/Certificate";
import Assessment from "@/pages/Assessment";
import Policy from "@/pages/Policy";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-16">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/technologies" component={Technologies} />
          <Route path="/register" component={Register} />
          <Route path="/contribution" component={Contribution} />
          <Route path="/experts" component={Experts} />
          
          <Route path="/courses/web-development" component={WebDevelopment} />
          <Route path="/courses/gen-ai" component={GenAI} />
          <Route path="/courses/python" component={Python} />
          <Route path="/courses/java" component={Java} />
          <Route path="/courses/devops" component={DevOps} />
          <Route path="/courses/application-support" component={ApplicationSupport} />
          <Route path="/courses/image-generation" component={ImageGeneration} />
          <Route path="/courses/digital-marketing" component={DigitalMarketing} />
          <Route path="/certificate" component={Certificate} />
          <Route path="/assessment" component={Assessment} />
          <Route path="/policy" component={Policy} />

          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <ScrollProgress />
          <Router />
          <BackToTop />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
