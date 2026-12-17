
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Languages, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Language = 'en' | 'am' | 'or';

interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
}

const LanguageSelector = () => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const languages: LanguageOption[] = [
    { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
    { code: 'am', name: 'Amharic', nativeName: 'አማርኛ', flag: '🇪🇹' },
    { code: 'or', name: 'Oromo', nativeName: 'Afaan Oromoo', flag: '🇪🇹' }
  ];

  const currentLang = languages.find(lang => lang.code === currentLanguage);

  const handleLanguageChange = (language: Language) => {
    setCurrentLanguage(language);
    setIsOpen(false);
    
    // In a real app, this would trigger translation loading
    localStorage.setItem('language', language);
    
    const selectedLang = languages.find(lang => lang.code === language);
    toast({
      title: "Language changed",
      description: `Switched to ${selectedLang?.name}`,
    });
  };

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="border-slate-600 text-slate-300 hover:bg-slate-700 flex items-center space-x-2"
      >
        <Languages className="w-4 h-4" />
        <span className="flex items-center space-x-1">
          <span>{currentLang?.flag}</span>
          <span className="hidden sm:inline">{currentLang?.name}</span>
        </span>
      </Button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 z-50">
          <Card className="bg-slate-800 border-slate-700 min-w-[200px]">
            <CardContent className="p-2">
              <div className="space-y-1">
                {languages.map((language) => (
                  <Button
                    key={language.code}
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLanguageChange(language.code)}
                    className="w-full justify-between text-slate-300 hover:bg-slate-700 hover:text-white"
                  >
                    <div className="flex items-center space-x-2">
                      <span>{language.flag}</span>
                      <div className="text-left">
                        <p className="font-medium">{language.name}</p>
                        <p className="text-xs text-slate-500">{language.nativeName}</p>
                      </div>
                    </div>
                    {currentLanguage === language.code && (
                      <Check className="w-4 h-4 text-green-400" />
                    )}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default LanguageSelector;
