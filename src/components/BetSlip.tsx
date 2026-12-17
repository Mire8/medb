
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { X, Calculator, TrendingUp, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BetItem {
  id: string;
  game: string;
  selection: string;
  odds: number;
  stake?: number;
}

interface BetSlipProps {
  isOpen: boolean;
  onClose: () => void;
  bets: BetItem[];
  onRemoveBet: (id: string) => void;
  onUpdateStake: (id: string, stake: number) => void;
  onPlaceBet: () => void;
}

const BetSlip = ({ isOpen, onClose, bets, onRemoveBet, onUpdateStake, onPlaceBet }: BetSlipProps) => {
  const [betType, setBetType] = useState<'single' | 'accumulator'>('single');
  const { toast } = useToast();

  const calculateTotalOdds = () => {
    if (betType === 'single') {
      return bets.reduce((total, bet) => total + (bet.odds * (bet.stake || 0)), 0);
    } else {
      const totalOdds = bets.reduce((total, bet) => total * bet.odds, 1);
      const totalStake = bets.reduce((total, bet) => total + (bet.stake || 0), 0);
      return totalOdds * totalStake;
    }
  };

  const calculateTotalStake = () => {
    return bets.reduce((total, bet) => total + (bet.stake || 0), 0);
  };

  const handlePlaceBet = () => {
    if (bets.length === 0) {
      toast({
        title: "No bets selected",
        description: "Please add at least one bet to your slip",
        variant: "destructive",
      });
      return;
    }

    const hasEmptyStakes = bets.some(bet => !bet.stake || bet.stake <= 0);
    if (hasEmptyStakes) {
      toast({
        title: "Invalid stakes",
        description: "Please enter valid stake amounts for all bets",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Bet placed successfully!",
      description: `Your ${betType} bet has been placed.`,
    });
    
    onPlaceBet();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-slate-800 border-slate-700 max-h-[90vh] overflow-hidden">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-white flex items-center">
              <Calculator className="w-5 h-5 mr-2" />
              Bet Slip
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          
          {/* Bet Type Toggle */}
          <div className="flex space-x-2">
            <Button
              variant={betType === 'single' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setBetType('single')}
              className={betType === 'single' ? 'bg-yellow-600' : 'border-slate-600 text-slate-300'}
            >
              Single
            </Button>
            <Button
              variant={betType === 'accumulator' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setBetType('accumulator')}
              className={betType === 'accumulator' ? 'bg-yellow-600' : 'border-slate-600 text-slate-300'}
            >
              Accumulator
            </Button>
          </div>
        </CardHeader>

        <CardContent className="overflow-y-auto max-h-96">
          {bets.length === 0 ? (
            <div className="text-center py-8">
              <TrendingUp className="w-12 h-12 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400 text-sm">No bets in your slip</p>
              <p className="text-slate-500 text-xs mt-1">Click on odds to add bets</p>
            </div>
          ) : (
            <div className="space-y-4">
              {bets.map((bet) => (
                <div key={bet.id} className="p-4 bg-slate-700/30 rounded-lg border border-slate-600">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="text-white font-medium text-sm">{bet.game}</h4>
                      <p className="text-slate-400 text-xs">{bet.selection}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className="bg-yellow-600 text-slate-900">
                        {bet.odds.toFixed(2)}
                      </Badge>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onRemoveBet(bet.id)}
                        className="text-red-400 hover:text-red-300 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <label className="text-slate-400 text-xs">Stake:</label>
                    <Input
                      type="number"
                      placeholder="0.00"
                      value={bet.stake || ''}
                      onChange={(e) => onUpdateStake(bet.id, parseFloat(e.target.value) || 0)}
                      className="bg-slate-600 border-slate-500 text-white text-sm h-8"
                    />
                    <span className="text-slate-400 text-xs">ETB</span>
                  </div>
                  
                  {bet.stake && bet.stake > 0 && (
                    <div className="mt-2 text-right">
                      <p className="text-green-400 text-sm font-medium">
                        Potential win: {(bet.odds * bet.stake).toFixed(2)} ETB
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>

        {bets.length > 0 && (
          <div className="border-t border-slate-700 p-4 space-y-4">
            {/* Summary */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Total Stake:</span>
                <span className="text-white">{calculateTotalStake().toFixed(2)} ETB</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">
                  {betType === 'single' ? 'Total Return:' : 'Potential Win:'}
                </span>
                <span className="text-green-400 font-medium">
                  {calculateTotalOdds().toFixed(2)} ETB
                </span>
              </div>
              {betType === 'accumulator' && (
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Combined Odds:</span>
                  <span className="text-yellow-400">
                    {bets.reduce((total, bet) => total * bet.odds, 1).toFixed(2)}
                  </span>
                </div>
              )}
            </div>

            {/* Place Bet Button */}
            <Button
              onClick={handlePlaceBet}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold"
              disabled={bets.length === 0}
            >
              Place Bet
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
};

export default BetSlip;
