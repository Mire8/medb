
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Medal, Award, TrendingUp, Crown } from "lucide-react";

interface LeaderboardEntry {
  rank: number;
  username: string;
  amount: number;
  winRate?: number;
  totalBets?: number;
}

const Leaderboards = () => {
  const [timeFrame, setTimeFrame] = useState('weekly');

  const topWinners: LeaderboardEntry[] = [
    { rank: 1, username: "BetKing_ET", amount: 125000, winRate: 78.5, totalBets: 156 },
    { rank: 2, username: "LuckyLion", amount: 98000, winRate: 72.3, totalBets: 189 },
    { rank: 3, username: "GoldenEagle", amount: 87500, winRate: 69.8, totalBets: 203 },
    { rank: 4, username: "StarPlayer", amount: 76200, winRate: 65.4, totalBets: 178 },
    { rank: 5, username: "Champion99", amount: 65800, winRate: 68.9, totalBets: 145 }
  ];

  const highRollers: LeaderboardEntry[] = [
    { rank: 1, username: "MegaBetter", amount: 2500000, totalBets: 45 },
    { rank: 2, username: "BigSpender", amount: 1800000, totalBets: 67 },
    { rank: 3, username: "VIP_Player", amount: 1500000, totalBets: 89 },
    { rank: 4, username: "HighStakes", amount: 1200000, totalBets: 56 },
    { rank: 5, username: "MoneyMaker", amount: 950000, totalBets: 78 }
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-5 h-5 text-yellow-400" />;
      case 2:
        return <Medal className="w-5 h-5 text-slate-400" />;
      case 3:
        return <Award className="w-5 h-5 text-orange-400" />;
      default:
        return <span className="w-5 h-5 flex items-center justify-center text-slate-400 font-bold text-sm">{rank}</span>;
    }
  };

  const getRankBadgeColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-500 to-yellow-600";
      case 2:
        return "bg-gradient-to-r from-slate-400 to-slate-500";
      case 3:
        return "bg-gradient-to-r from-orange-500 to-orange-600";
      default:
        return "bg-slate-600";
    }
  };

  return (
    <Card className="bg-slate-800/50 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white flex items-center justify-between">
          <div className="flex items-center">
            <Trophy className="w-6 h-6 mr-2 text-yellow-400" />
            Leaderboards
          </div>
          <Badge className="bg-yellow-600 text-slate-900">
            <TrendingUp className="w-4 h-4 mr-1" />
            Live
          </Badge>
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <Tabs defaultValue="winners" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2 bg-slate-700">
            <TabsTrigger value="winners" className="data-[state=active]:bg-slate-600">
              Top Winners
            </TabsTrigger>
            <TabsTrigger value="rollers" className="data-[state=active]:bg-slate-600">
              High Rollers
            </TabsTrigger>
          </TabsList>

          <TabsContent value="winners" className="space-y-3">
            <div className="flex justify-center space-x-2 mb-4">
              <Button 
                size="sm" 
                variant={timeFrame === 'daily' ? 'default' : 'outline'}
                onClick={() => setTimeFrame('daily')}
                className="border-slate-600"
              >
                Daily
              </Button>
              <Button 
                size="sm" 
                variant={timeFrame === 'weekly' ? 'default' : 'outline'}
                onClick={() => setTimeFrame('weekly')}
                className="border-slate-600"
              >
                Weekly
              </Button>
              <Button 
                size="sm" 
                variant={timeFrame === 'monthly' ? 'default' : 'outline'}
                onClick={() => setTimeFrame('monthly')}
                className="border-slate-600"
              >
                Monthly
              </Button>
            </div>

            {topWinners.map((entry) => (
              <div 
                key={entry.rank} 
                className={`flex items-center p-4 rounded-lg ${
                  entry.rank <= 3 ? 'bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600' : 'bg-slate-800/30'
                }`}
              >
                <div className="flex items-center space-x-3 flex-1">
                  <Badge className={`${getRankBadgeColor(entry.rank)} text-white px-2 py-1`}>
                    {getRankIcon(entry.rank)}
                  </Badge>
                  <div>
                    <p className="text-white font-semibold">{entry.username}</p>
                    <p className="text-slate-400 text-sm">
                      {entry.totalBets} bets • {entry.winRate}% win rate
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-green-400 font-bold">{entry.amount.toLocaleString()} ETB</p>
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="rollers" className="space-y-3">
            {highRollers.map((entry) => (
              <div 
                key={entry.rank} 
                className={`flex items-center p-4 rounded-lg ${
                  entry.rank <= 3 ? 'bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600' : 'bg-slate-800/30'
                }`}
              >
                <div className="flex items-center space-x-3 flex-1">
                  <Badge className={`${getRankBadgeColor(entry.rank)} text-white px-2 py-1`}>
                    {getRankIcon(entry.rank)}
                  </Badge>
                  <div>
                    <p className="text-white font-semibold">{entry.username}</p>
                    <p className="text-slate-400 text-sm">
                      {entry.totalBets} total bets
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-purple-400 font-bold">{entry.amount.toLocaleString()} ETB</p>
                  <p className="text-slate-500 text-xs">Total Volume</p>
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default Leaderboards;
