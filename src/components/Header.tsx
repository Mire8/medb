
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Menu, X, User, LogOut, Settings } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Session } from "@supabase/supabase-js";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageSelector from "@/components/LanguageSelector";

interface HeaderProps {
  session: Session | null;
  onAuthClick: () => void;
}

const Header = ({ session, onAuthClick }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toast } = useToast();

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({
        title: "Error",
        description: "Failed to sign out",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Signed out",
        description: "You have been signed out successfully",
      });
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#231A61]/95 dark:bg-[#231A61]/95 light:bg-[#FCFBFC]/95 backdrop-blur-sm border-b border-[#FACC15]/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 flex items-center justify-center">
              <img 
                src="/lovable-uploads/8e044b94-778f-4898-a411-7936ede3c580.png" 
                alt="MEDB Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-white dark:text-white light:text-[#231A61] font-bold text-xl">MEDB</span>
            <Badge className="bg-[#FACC15]/20 text-[#FACC15] border-[#FACC15]/30">
              Ethiopian Betting
            </Badge>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('sports')}
              className="text-white/80 dark:text-white/80 light:text-[#231A61]/80 hover:text-[#FACC15] transition-colors"
            >
              Sports
            </button>
            <button 
              onClick={() => scrollToSection('live')}
              className="text-white/80 dark:text-white/80 light:text-[#231A61]/80 hover:text-[#FACC15] transition-colors"
            >
              Live
            </button>
            <button 
              onClick={() => scrollToSection('games')}
              className="text-white/80 dark:text-white/80 light:text-[#231A61]/80 hover:text-[#FACC15] transition-colors"
            >
              Casino
            </button>
            <button 
              onClick={() => scrollToSection('promotions')}
              className="text-white/80 dark:text-white/80 light:text-[#231A61]/80 hover:text-[#FACC15] transition-colors"
            >
              Promotions
            </button>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            <LanguageSelector />
            
            {session ? (
              <div className="flex items-center space-x-3">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => window.location.href = '/dashboard'}
                  className="border-[#FACC15]/30 text-[#FACC15] hover:bg-[#FACC15]/10"
                >
                  <User className="w-4 h-4 mr-2" />
                  Dashboard
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleSignOut}
                  className="border-[#B81430]/60 text-[#B81430] hover:bg-[#B81430] hover:text-white"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <Button 
                onClick={onAuthClick}
                className="bg-gradient-to-r from-[#FACC15] to-[#FACC15] hover:from-[#FACC15]/90 hover:to-[#FACC15]/90 text-[#231A61] font-semibold"
              >
                Sign In
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white/80 dark:text-white/80 light:text-[#231A61]/80 hover:text-[#FACC15]"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-[#231A61] dark:bg-[#231A61] light:bg-[#FCFBFC] border-b border-[#FACC15]/20 px-4 py-6">
            <div className="space-y-4">
              <button 
                onClick={() => scrollToSection('sports')}
                className="block w-full text-left text-slate-300 hover:text-white transition-colors py-2"
              >
                Sports
              </button>
              <button 
                onClick={() => scrollToSection('live')}
                className="block w-full text-left text-slate-300 hover:text-white transition-colors py-2"
              >
                Live
              </button>
              <button 
                onClick={() => scrollToSection('games')}
                className="block w-full text-left text-slate-300 hover:text-white transition-colors py-2"
              >
                Casino
              </button>
              <button 
                onClick={() => scrollToSection('promotions')}
                className="block w-full text-left text-slate-300 hover:text-white transition-colors py-2"
              >
                Promotions
              </button>
              
              <div className="flex items-center space-x-3 py-2">
                <ThemeToggle />
                <LanguageSelector />
              </div>
              
              {session ? (
                <div className="space-y-3 pt-4 border-t border-[#FACC15]/20">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      window.location.href = '/dashboard';
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full border-[#FACC15]/30 text-[#FACC15] hover:bg-[#FACC15]/10"
                  >
                    <User className="w-4 h-4 mr-2" />
                    Dashboard
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      handleSignOut();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full border-[#B81430]/60 text-[#B81430] hover:bg-[#B81430] hover:text-white"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              ) : (
                <Button 
                  onClick={() => {
                    onAuthClick();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full bg-gradient-to-r from-[#FACC15] to-[#FACC15] hover:from-[#FACC15]/90 hover:to-[#FACC15]/90 text-[#231A61] font-semibold mt-4"
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
