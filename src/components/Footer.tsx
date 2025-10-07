import { Sprout, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useChat } from "@/contexts/ChatContext";

const Footer = () => {
  const { openChat } = useChat();
  
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg gradient-hero">
                <Sprout className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">AgriNova ZW</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Empowering Zimbabwe's agriculture with smart, sustainable AI tools.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-primary transition-smooth">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/ai-in-action" className="text-muted-foreground hover:text-primary transition-smooth">
                  AI in Action
                </Link>
              </li>
              <li>
                <Link to="/community" className="text-muted-foreground hover:text-primary transition-smooth">
                  Community
                </Link>
              </li>
              <li>
                <Link to="/resources" className="text-muted-foreground hover:text-primary transition-smooth">
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={openChat}
                  className="text-muted-foreground hover:text-primary transition-smooth text-left"
                >
                  AI Chatbot
                </button>
              </li>
              <li>
                <Link to="/data-insights" className="text-muted-foreground hover:text-primary transition-smooth">
                  Data & Insights
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-muted-foreground hover:text-primary transition-smooth">
                  News & Updates
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-primary transition-smooth">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>ashell.gonese@outlook.com</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+263 784 665 445</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Harare, Zimbabwe</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>Together, we can grow a smarter Zimbabwe — one seed, one byte, one farm at a time.</p>
          <p className="mt-2">🌾 Smart Farming is Smart Economics.</p>
          <p className="mt-4">© {new Date().getFullYear()} AgriNova ZW. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
