
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { Globe } from "lucide-react";

const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <Button
      variant="outline"
      size="icon"
      className="ml-2"
      aria-label="Switch language"
      onClick={() => setLanguage(language === "en" ? "fr" : "en")}
    >
      <span className="text-xl">{language === "en" ? "🇬🇧" : "🇫🇷"}</span>
      <span className="sr-only">
        {language === "en" ? "Passer en français" : "Switch to English"}
      </span>
    </Button>
  );
};

export default LanguageSwitcher;
