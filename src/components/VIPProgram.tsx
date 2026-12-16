
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Crown, Gift, Star, Trophy, Zap } from "lucide-react";

const VIPProgram = () => {
  const currentLevel = 2;
  const currentPoints = 1250;
  const nextLevelPoints = 2000;
  const progress = (currentPoints / nextLevelPoints) * 100;

  const vipLevels = [
    { level: 1, name: 'Bronze', icon: Star, color: 'text-orange-600', benefits: ['5% cashback', 'Basic support'] },
    { level: 2, name: 'Silver', icon: Zap, color: 'text-slate-400', benefits: ['10% cashback', 'Priority support', 'Weekly bonuses'] },
    { level: 3, name: 'Gold', icon: Trophy, color: 'text-yellow-500', benefits: ['15% cashback', 'VIP support', 'Exclusive events'] },
    { level: 4, name: 'Platinum', icon: Crown, color: 'text-purple-500', benefits: ['20% cashback', 'Personal manager', 'Luxury rewards'] }
  ];

  const currentLevelData = vipLevels[currentLevel - 1];
  const CurrentIcon = currentLevelData.icon;

  return (
    <Card className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 border-purple-500/30">
      <CardHeader>
        <CardTitle className="text-white flex items-center">
          <CurrentIcon className={`w-6 h-6 mr-2 ${currentLevelData.color}`} />
          VIP Program
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Current Status */}
        <div className="text-center">
          <Badge className={`bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 text-lg`}>
            {currentLevelData.name} Member
          </Badge>
          <p className="text-slate-400 text-sm mt-2">
            {currentPoints} / {nextLevelPoints} points to next level
          </p>
          <Progress value={progress} className="mt-3 bg-slate-700" />
        </div>

        {/* Current Benefits */}
        <div>
          <h4 className="text-white font-semibold mb-3 flex items-center">
            <Gift className="w-4 h-4 mr-2 text-yellow-400" />
            Your Benefits
          </h4>
          <div className="space-y-2">
            {currentLevelData.benefits.map((benefit, index) => (
              <div key={index} className="flex items-center text-slate-300 text-sm">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                {benefit}
              </div>
            ))}
          </div>
        </div>

        {/* All Levels */}
        <div>
          <h4 className="text-white font-semibold mb-3">VIP Levels</h4>
          <div className="grid grid-cols-2 gap-3">
            {vipLevels.map((level) => {
              const LevelIcon = level.icon;
              const isCurrentLevel = level.level === currentLevel;
              const isUnlocked = level.level <= currentLevel;
              
              return (
                <div 
                  key={level.level}
                  className={`p-3 rounded-lg border ${
                    isCurrentLevel 
                      ? 'border-purple-500 bg-purple-500/20' 
                      : isUnlocked 
                        ? 'border-slate-600 bg-slate-800/50' 
                        : 'border-slate-700 bg-slate-800/30 opacity-60'
                  }`}
                >
                  <div className="flex items-center mb-2">
                    <LevelIcon className={`w-4 h-4 mr-2 ${level.color}`} />
                    <span className="text-white text-sm font-medium">{level.name}</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Level {level.level}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
          View Full Benefits
        </Button>
      </CardContent>
    </Card>
  );
};

export default VIPProgram;
