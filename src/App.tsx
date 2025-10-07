import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import ChatWidget from "./components/ChatWidget";
import { ChatProvider } from "./contexts/ChatContext";
import Home from "./pages/Home";
import About from "./pages/About";
import AIInAction from "./pages/AIInAction";
import AIForFarmers from "./pages/AIForFarmers";
import TestAI from "./pages/TestAI";
import DataInsights from "./pages/DataInsights";
import Community from "./pages/Community";
import News from "./pages/News";
import Contact from "./pages/Contact";
import Resources from "./pages/Resources";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <ChatProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="flex flex-col min-h-screen">
            <Navigation />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/ai-in-action" element={<AIInAction />} />
                <Route path="/ai-for-farmers" element={<AIForFarmers />} />
                <Route path="/test-ai" element={<TestAI />} />
                <Route path="/data-insights" element={<DataInsights />} />
                <Route path="/community" element={<Community />} />
                <Route path="/news" element={<News />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
            <ChatWidget />
          </div>
        </BrowserRouter>
      </ChatProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
