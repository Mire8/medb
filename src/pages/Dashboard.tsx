
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  User, 
  Wallet, 
  History, 
  TrendingUp, 
  DollarSign, 
  Calendar,
  Settings,
  Gift,
  Trophy,
  Target
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import { Session } from "@supabase/supabase-js";

const Dashboard = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const stats = [
    {
      title: "Account Balance",
      value: "2,450.00 ETB",
      icon: Wallet,
      color: "text-green-400",
      bgColor: "bg-green-500/10"
    },
    {
      title: "Total Bets",
      value: "127",
      icon: Target,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10"
    },
    {
      title: "Total Winnings",
      value: "8,920.00 ETB",
      icon: Trophy,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10"
    },
    {
      title: "Win Rate",
      value: "68.5%",
      icon: TrendingUp,
      color: "text-purple-400",
      bgColor: "bg-purple-500/10"
    }
  ];

  const recentBets = [
    {
      id: 1,
      game: "Arsenal vs Chelsea",
      type: "Sports",
      amount: "100 ETB",
      odds: "2.50",
      status: "Won",
      payout: "250 ETB",
      date: "2024-01-15"
    },
    {
      id: 2,
      game: "Dice Game",
      type: "Casino",
      amount: "50 ETB",
      odds: "1.98",
      status: "Lost",
      payout: "0 ETB",
      date: "2024-01-14"
    },
    {
      id: 3,
      game: "Saint George vs Ethiopia Bunna",
      type: "Sports",
      amount: "200 ETB",
      odds: "1.75",
      status: "Won",
      payout: "350 ETB",
      date: "2024-01-13"
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-400"></div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-50">
        <Header session={session} onAuthClick={() => {}} />
        <div className="pt-32 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Access Denied</h1>
          <p className="text-slate-400 mb-8">Please sign in to access your dashboard.</p>
          <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-slate-900 font-semibold">
            Sign In
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <Header session={session} onAuthClick={() => {}} />
      
      <main className="pt-20 pb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
            <p className="text-slate-400">Welcome back! Here's your betting overview.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm font-medium">{stat.title}</p>
                      <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="bg-slate-800 border-slate-700">
              <TabsTrigger value="overview" className="data-[state=active]:bg-slate-700">
                Overview
              </TabsTrigger>
              <TabsTrigger value="bets" className="data-[state=active]:bg-slate-700">
                Betting History
              </TabsTrigger>
              <TabsTrigger value="wallet" className="data-[state=active]:bg-slate-700">
                Wallet
              </TabsTrigger>
              <TabsTrigger value="bonuses" className="data-[state=active]:bg-slate-700">
                Bonuses
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Bets */}
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <History className="w-5 h-5 mr-2" />
                      Recent Bets
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentBets.map((bet) => (
                        <div key={bet.id} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                          <div>
                            <p className="text-white font-medium">{bet.game}</p>
                            <p className="text-slate-400 text-sm">{bet.type} • {bet.date}</p>
                          </div>
                          <div className="text-right">
                            <Badge 
                              className={bet.status === 'Won' ? 'bg-green-600' : 'bg-red-600'}
                            >
                              {bet.status}
                            </Badge>
                            <p className="text-slate-300 text-sm mt-1">{bet.amount}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
                        <DollarSign className="w-4 h-4 mr-2" />
                        Deposit
                      </Button>
                      <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                        <Wallet className="w-4 h-4 mr-2" />
                        Withdraw
                      </Button>
                      <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                        <Settings className="w-4 h-4 mr-2" />
                        Settings
                      </Button>
                      <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                        <Gift className="w-4 h-4 mr-2" />
                        Bonuses
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="bets">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Betting History</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-400">Detailed betting history will be displayed here.</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="wallet">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Wallet Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-400">Deposit and withdrawal options will be displayed here.</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="bonuses">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Active Bonuses</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-400">Your active bonuses and promotions will be displayed here.</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
