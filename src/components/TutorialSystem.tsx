
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BookOpen, CheckCircle, PlayCircle, ArrowRight, ArrowLeft } from "lucide-react";

interface TutorialStep {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  videoUrl?: string;
  tips: string[];
}

const TutorialSystem = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showTutorial, setShowTutorial] = useState(true);

  const tutorialSteps: TutorialStep[] = [
    {
      id: 1,
      title: "Welcome to MEDB Betting",
      description: "Learn the basics of sports betting and how to navigate our platform.",
      completed: false,
      tips: [
        "Always bet responsibly",
        "Start with small amounts",
        "Understand the odds before placing bets"
      ]
    },
    {
      id: 2,
      title: "How to Place Your First Bet",
      description: "Step-by-step guide to selecting games and placing bets.",
      completed: false,
      tips: [
        "Browse available matches in Sports section",
        "Click on odds to add to bet slip",
        "Enter your stake amount"
      ]
    },
    {
      id: 3,
      title: "Understanding Odds",
      description: "Learn how betting odds work and calculate potential winnings.",
      completed: false,
      tips: [
        "Higher odds = higher risk, higher reward",
        "Decimal odds show total return including stake",
        "Compare odds across different markets"
      ]
    },
    {
      id: 4,
      title: "Managing Your Account",
      description: "Deposit funds, withdraw winnings, and manage your profile.",
      completed: false,
      tips: [
        "Use secure payment methods",
        "Set deposit limits for responsible gambling",
        "Keep your account information updated"
      ]
    },
    {
      id: 5,
      title: "VIP Program & Bonuses",
      description: "Discover rewards, loyalty benefits, and promotional offers.",
      completed: false,
      tips: [
        "Complete bets to earn VIP points",
        "Check promotions page regularly",
        "Refer friends for bonus rewards"
      ]
    }
  ];

  const completedSteps = tutorialSteps.filter(step => step.completed).length;
  const progress = (completedSteps / tutorialSteps.length) * 100;

  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const markAsCompleted = () => {
    tutorialSteps[currentStep].completed = true;
    if (currentStep < tutorialSteps.length - 1) {
      handleNext();
    }
  };

  if (!showTutorial) {
    return (
      <Button
        onClick={() => setShowTutorial(true)}
        className="bg-blue-600 hover:bg-blue-700"
      >
        <BookOpen className="w-4 h-4 mr-2" />
        Open Tutorial
      </Button>
    );
  }

  const current = tutorialSteps[currentStep];

  return (
    <Card className="bg-slate-800/50 border-slate-700 max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-white flex items-center">
            <BookOpen className="w-6 h-6 mr-2 text-blue-400" />
            Getting Started Tutorial
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowTutorial(false)}
            className="text-slate-400 hover:text-white"
          >
            ×
          </Button>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">Progress</span>
            <span className="text-slate-300">{completedSteps} / {tutorialSteps.length}</span>
          </div>
          <Progress value={progress} className="bg-slate-700" />
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Step Indicator */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          {tutorialSteps.map((step, index) => (
            <div
              key={step.id}
              className={`flex items-center space-x-2 min-w-fit ${
                index === currentStep ? 'opacity-100' : 'opacity-50'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step.completed
                    ? 'bg-green-600 text-white'
                    : index === currentStep
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-600 text-slate-300'
                }`}
              >
                {step.completed ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  step.id
                )}
              </div>
              {index < tutorialSteps.length - 1 && (
                <div className="w-4 h-0.5 bg-slate-600"></div>
              )}
            </div>
          ))}
        </div>

        {/* Current Step Content */}
        <div className="space-y-4">
          <div>
            <Badge className="bg-blue-600 text-white mb-2">
              Step {current.id} of {tutorialSteps.length}
            </Badge>
            <h3 className="text-xl font-bold text-white mb-2">{current.title}</h3>
            <p className="text-slate-300">{current.description}</p>
          </div>

          {/* Tips */}
          <div>
            <h4 className="text-white font-semibold mb-3">💡 Pro Tips:</h4>
            <div className="space-y-2">
              {current.tips.map((tip, index) => (
                <div key={index} className="flex items-start text-slate-300 text-sm">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2"></div>
                  <p>{tip}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Video Placeholder */}
          <div className="bg-slate-900 rounded-lg p-8 text-center border-2 border-dashed border-slate-600">
            <PlayCircle className="w-12 h-12 text-slate-500 mx-auto mb-3" />
            <p className="text-slate-400 text-sm">Interactive tutorial video would play here</p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-700">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="border-slate-600 text-slate-300 hover:bg-slate-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          <div className="flex space-x-2">
            <Button
              onClick={markAsCompleted}
              className="bg-green-600 hover:bg-green-700"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Mark Complete
            </Button>
            
            {currentStep < tutorialSteps.length - 1 ? (
              <Button
                onClick={handleNext}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={() => setShowTutorial(false)}
                className="bg-purple-600 hover:bg-purple-700"
              >
                Finish Tutorial
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TutorialSystem;
