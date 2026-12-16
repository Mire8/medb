
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Trophy, TrendingUp } from "lucide-react";

interface LiveMatch {
  id: string;
  league: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  minute: number;
  status: 'live' | 'finished' | 'upcoming';
}

const LiveScores = () => {
  const [liveMatches] = useState<LiveMatch[]>([
    {
      id: '1',
      league: 'Ethiopian Premier League',
      homeTeam: 'Saint George',
      awayTeam: 'Ethiopia Bunna',
      homeScore: 2,
      awayScore: 1,
      minute: 78,
      status: 'live'
    },
    {
      id: '2',
      league: 'English Premier League',
      homeTeam: 'Arsenal',
      awayTeam: 'Chelsea',
      homeScore: 1,
      awayScore: 0,
      minute: 45,
      status: 'live'
    },
    {
      id: '3',
      league: 'Champions League',
      homeTeam: 'Barcelona',
      awayTeam: 'Real Madrid',
      homeScore: 0,
      awayScore: 0,
      minute: 15,
      status: 'live'
    }
  ]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white flex items-center">
          <TrendingUp className="w-5 h-5 mr-2 text-red-400" />
          Live Scores
        </h3>
        <Badge className="bg-red-600 text-white animate-pulse">
          <div className="w-2 h-2 bg-white rounded-full mr-1"></div>
          LIVE
        </Badge>
      </div>
      
      <div className="space-y-3">
        {liveMatches.map((match) => (
          <Card key={match.id} className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <Badge className="bg-blue-600 text-white text-xs">
                  {match.league}
                </Badge>
                <div className="flex items-center text-slate-400 text-sm">
                  <Clock className="w-4 h-4 mr-1" />
                  {match.minute}'
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white font-medium">{match.homeTeam}</span>
                    <span className="text-yellow-400 font-bold text-lg">{match.homeScore}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white font-medium">{match.awayTeam}</span>
                    <span className="text-yellow-400 font-bold text-lg">{match.awayScore}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default LiveScores;
