
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Users, Gift, Copy, Share2, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ReferralSystem = () => {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  
  const referralCode = "MEDB2024X1";
  const referralLink = `https://medb-bet.com/ref/${referralCode}`;
  
  const stats = {
    totalReferred: 12,
    activeReferrals: 8,
    totalEarned: 2400,
    pendingRewards: 350
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Referral link copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy link",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="bg-gradient-to-br from-green-900/30 to-blue-900/30 border-green-500/30">
      <CardHeader>
        <CardTitle className="text-white flex items-center">
          <Users className="w-6 h-6 mr-2 text-green-400" />
          Referral Program
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-slate-800/50 rounded-lg">
            <p className="text-2xl font-bold text-green-400">{stats.totalReferred}</p>
            <p className="text-slate-400 text-sm">Total Referred</p>
          </div>
          <div className="text-center p-3 bg-slate-800/50 rounded-lg">
            <p className="text-2xl font-bold text-blue-400">{stats.activeReferrals}</p>
            <p className="text-slate-400 text-sm">Active Users</p>
          </div>
          <div className="text-center p-3 bg-slate-800/50 rounded-lg">
            <p className="text-2xl font-bold text-yellow-400">{stats.totalEarned} ETB</p>
            <p className="text-slate-400 text-sm">Total Earned</p>
          </div>
          <div className="text-center p-3 bg-slate-800/50 rounded-lg">
            <p className="text-2xl font-bold text-purple-400">{stats.pendingRewards} ETB</p>
            <p className="text-slate-400 text-sm">Pending</p>
          </div>
        </div>

        {/* Referral Link */}
        <div>
          <h4 className="text-white font-semibold mb-3 flex items-center">
            <Share2 className="w-4 h-4 mr-2 text-green-400" />
            Your Referral Link
          </h4>
          <div className="flex space-x-2">
            <Input 
              value={referralLink}
              readOnly
              className="bg-slate-800 border-slate-600 text-slate-300"
            />
            <Button 
              onClick={copyToClipboard}
              className="bg-green-600 hover:bg-green-700 px-3"
            >
              {copied ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        {/* Referral Code */}
        <div>
          <h4 className="text-white font-semibold mb-3">Your Referral Code</h4>
          <div className="flex items-center justify-center p-4 bg-slate-800/50 rounded-lg border-2 border-dashed border-green-500/50">
            <Badge className="bg-green-600 text-white text-lg px-4 py-2">
              {referralCode}
            </Badge>
          </div>
        </div>

        {/* How it Works */}
        <div>
          <h4 className="text-white font-semibold mb-3 flex items-center">
            <Gift className="w-4 h-4 mr-2 text-yellow-400" />
            How it Works
          </h4>
          <div className="space-y-2 text-sm text-slate-300">
            <div className="flex items-start">
              <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs mr-3 mt-0.5">1</div>
              <p>Share your referral link or code with friends</p>
            </div>
            <div className="flex items-start">
              <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs mr-3 mt-0.5">2</div>
              <p>They sign up and make their first deposit (minimum 100 ETB)</p>
            </div>
            <div className="flex items-start">
              <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs mr-3 mt-0.5">3</div>
              <p>You both get 200 ETB bonus + 50 free spins</p>
            </div>
          </div>
        </div>

        <Button className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
          <Share2 className="w-4 h-4 mr-2" />
          Share Now
        </Button>
      </CardContent>
    </Card>
  );
};

export default ReferralSystem;
