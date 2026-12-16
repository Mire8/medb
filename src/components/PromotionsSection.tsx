
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Gift, Clock, Users, Star, Percent, Trophy } from "lucide-react";

const PromotionsSection = () => {
  const promotions = [
    {
      id: 1,
      title: "Welcome Bonus",
      description: "Get 100% match on your first deposit up to 1000 ETB",
      type: "Welcome",
      bonus: "100% up to 1000 ETB",
      timeLeft: "Limited Time",
      requirements: "Min deposit: 50 ETB",
      color: "from-yellow-500 to-orange-600",
      icon: Gift
    },
    {
      id: 2,
      title: "Sports Cashback",
      description: "Get 10% cashback on all sports losses every week",
      type: "Sports",
      bonus: "10% Cashback",
      timeLeft: "Weekly",
      requirements: "Min bet: 20 ETB",
      color: "from-blue-500 to-blue-600",
      icon: Trophy
    },
    {
      id: 3,
      title: "Casino Free Spins",
      description: "50 free spins on selected slot games for new players",
      type: "Casino",
      bonus: "50 Free Spins",
      timeLeft: "3 days left",
      requirements: "New players only",
      color: "from-purple-500 to-purple-600",
      icon: Star
    },
    {
      id: 4,
      title: "Loyalty Program",
      description: "Earn points for every bet and redeem for bonuses",
      type: "VIP",
      bonus: "Up to 5% Rakeback",
      timeLeft: "Ongoing",
      requirements: "All players",
      color: "from-green-500 to-emerald-600",
      icon: Users
    }
  ];

  return (
    <section id="promotions" className="py-20 bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-orange-500/20 text-orange-400 border-orange-500/30">
            <Gift className="w-4 h-4 mr-2" />
            Special Offers
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Promotions & Bonuses
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Boost your betting experience with our exclusive promotions and rewards
          </p>
        </div>

        {/* Promotions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {promotions.map((promo) => (
            <Card 
              key={promo.id} 
              className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all duration-300 overflow-hidden group"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${promo.color} text-white`}>
                    <promo.icon className="w-6 h-6" />
                  </div>
                  <Badge variant="secondary" className="bg-slate-700 text-slate-300">
                    {promo.type}
                  </Badge>
                </div>
                <CardTitle className="text-white text-xl">{promo.title}</CardTitle>
              </CardHeader>
              
              <CardContent>
                <p className="text-slate-400 mb-4">{promo.description}</p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-500">Bonus:</span>
                    <span className="text-lg font-bold text-yellow-400">{promo.bonus}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-500">Time:</span>
                    <span className="text-sm text-slate-300 flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {promo.timeLeft}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-500">Requirements:</span>
                    <span className="text-sm text-slate-300">{promo.requirements}</span>
                  </div>
                </div>

                <Button className={`w-full bg-gradient-to-r ${promo.color} hover:opacity-90 text-white font-semibold`}>
                  <Percent className="w-4 h-4 mr-2" />
                  Claim Bonus
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Terms Notice */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-slate-800/30 border-slate-700">
            <CardContent className="p-6 text-center">
              <h3 className="text-lg font-semibold text-white mb-2">Terms & Conditions Apply</h3>
              <p className="text-slate-400 text-sm mb-4">
                All bonuses are subject to wagering requirements and terms. Please read our full terms and conditions before claiming any bonus.
              </p>
              <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                View Full Terms
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PromotionsSection;
