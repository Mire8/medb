
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import GamesSection from "@/components/GamesSection";
import SportsSection from "@/components/SportsSection";
import LiveSection from "@/components/LiveSection";
import PromotionsSection from "@/components/PromotionsSection";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";
import BetSlip from "@/components/BetSlip";
import LiveScores from "@/components/LiveScores";
import VIPProgram from "@/components/VIPProgram";
import ReferralSystem from "@/components/ReferralSystem";
import Leaderboards from "@/components/Leaderboards";
import TutorialSystem from "@/components/TutorialSystem";
import { Session } from "@supabase/supabase-js";

interface BetItem {
  id: string;
  game: string;
  selection: string;
  odds: number;
  stake?: number;
}

const Index = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showBetSlip, setShowBetSlip] = useState(false);
  const [betSlipItems, setBetSlipItems] = useState<BetItem[]>([]);
  const [showTutorial, setShowTutorial] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      
      // Show tutorial for new users
      if (session && !localStorage.getItem('tutorial_completed')) {
        setShowTutorial(true);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const addToBetSlip = (bet: BetItem) => {
    const existingBet = betSlipItems.find(item => item.id === bet.id);
    if (!existingBet) {
      setBetSlipItems([...betSlipItems, bet]);
      setShowBetSlip(true);
      toast({
        title: "Bet added",
        description: `${bet.selection} added to bet slip`,
      });
    }
  };

  const removeFromBetSlip = (id: string) => {
    setBetSlipItems(betSlipItems.filter(item => item.id !== id));
  };

  const updateBetStake = (id: string, stake: number) => {
    setBetSlipItems(betSlipItems.map(item => 
      item.id === id ? { ...item, stake } : item
    ));
  };

  const handlePlaceBet = () => {
    setBetSlipItems([]);
  };

  return (
    <div className="min-h-screen bg-[#231A61] dark:bg-[#231A61] light:bg-[#FCFBFC] text-white dark:text-white light:text-[#231A61]">
      <Header 
        session={session} 
        onAuthClick={() => setShowAuthModal(true)}
      />
      
      <main className="pt-16">
        <Hero onGetStarted={() => setShowAuthModal(true)} />
        
        {/* Tutorial for new users */}
        {showTutorial && (
          <section className="py-12 bg-[#231A61]/80 dark:bg-[#231A61]/80 light:bg-[#FCFBFC]/80">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <TutorialSystem />
            </div>
          </section>
        )}
        
        {/* Enhanced sections with new features */}
        <section className="py-12 bg-[#231A61]/90 dark:bg-[#231A61]/90 light:bg-[#FCFBFC]/90">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <LiveScores />
              </div>
              <div className="space-y-6">
                {session && <VIPProgram />}
                <Leaderboards />
              </div>
            </div>
          </div>
        </section>

        <GamesSection />
        <SportsSection />
        <LiveSection />
        <PromotionsSection />
        
        {/* Social Features Section */}
        {session && (
          <section className="py-20 bg-[#231A61]/90 dark:bg-[#231A61]/90 light:bg-[#FCFBFC]/90">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-white dark:text-white light:text-[#231A61] mb-4">
                  Social & Rewards
                </h2>
                <p className="text-xl text-white/70 dark:text-white/70 light:text-[#231A61]/70 max-w-2xl mx-auto">
                  Connect with other players and earn exclusive rewards
                </p>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <ReferralSystem />
                <div className="space-y-6">
                  <Leaderboards />
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />

      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)}
      />

      <BetSlip
        isOpen={showBetSlip}
        onClose={() => setShowBetSlip(false)}
        bets={betSlipItems}
        onRemoveBet={removeFromBetSlip}
        onUpdateStake={updateBetStake}
        onPlaceBet={handlePlaceBet}
      />

      {/* Floating Bet Slip Button */}
      {betSlipItems.length > 0 && (
        <button
          onClick={() => setShowBetSlip(true)}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-[#FACC15] to-[#FACC15] hover:from-[#FACC15]/90 hover:to-[#FACC15]/90 text-[#231A61] font-semibold px-4 py-3 rounded-full shadow-lg z-40 flex items-center space-x-2"
        >
          <span>Bet Slip</span>
          <span className="bg-[#231A61] text-[#FACC15] px-2 py-1 rounded-full text-sm">
            {betSlipItems.length}
          </span>
        </button>
      )}
    </div>
  );
};

export default Index;
