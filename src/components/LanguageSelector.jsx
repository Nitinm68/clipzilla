import { useState, useEffect } from "react";
import { Globe, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../utils/cn";

const languages = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "hi", name: "Hindi", flag: "🇮🇳" },
  { code: "es", name: "Spanish", flag: "🇪🇸" },
  { code: "fr", name: "French", flag: "🇫🇷" },
  { code: "de", name: "German", flag: "🇩🇪" },
  { code: "ar", name: "Arabic", flag: "🇸🇦" },
  { code: "zh-CN", name: "Chinese", flag: "🇨🇳" },
  { code: "ja", name: "Japanese", flag: "🇯🇵" },
  { code: "ru", name: "Russian", flag: "🇷🇺" },
  { code: "pt", name: "Portuguese", flag: "🇵🇹" }
];

export const LanguageSelector = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState("en");

  // Attempt to read current language from google translate cookie if it exists
  useEffect(() => {
    const checkLang = () => {
      const match = document.cookie.match(/(^|;) ?googtrans=([^;]*)(;|$)/);
      if (match) {
        const parts = match[2].split('/');
        if (parts.length > 2) {
          const lang = parts[2];
          if (languages.find(l => l.code === lang)) {
            setCurrentLang(lang);
          }
        }
      }
    };
    // Run after a short delay to let script init
    setTimeout(checkLang, 1000);
  }, []);

  const handleLanguageChange = (code) => {
    setCurrentLang(code);
    setIsOpen(false);
    
    // Find the hidden Google Translate select element
    const gtSelect = document.querySelector('.goog-te-combo');
    if (gtSelect) {
      gtSelect.value = code;
      gtSelect.dispatchEvent(new Event('change', { bubbles: true }));
    }
    
    // Fallback: Set cookie manually and force translation if it doesn't apply
    setTimeout(() => {
      document.cookie = `googtrans=/en/${code}; path=/; domain=${window.location.hostname}`;
      document.cookie = `googtrans=/en/${code}; path=/`;
      // If the body doesn't have the translated class yet, reload to apply
      if (!document.body.classList.contains('translated-ltr') && !document.body.classList.contains('translated-rtl')) {
        window.location.reload();
      }
    }, 500);
  };

  const selectedLang = languages.find(l => l.code === currentLang) || languages[0];

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-2 rounded-xl bg-surface/50 border border-border text-text hover:text-glow hover:border-glow transition-all duration-300"
        aria-label="Select Language"
      >
        <Globe size={20} />
        <span className="text-xs font-semibold uppercase tracking-wider hidden sm:block">
          {selectedLang.code}
        </span>
        <ChevronDown size={14} className={cn("transition-transform duration-300 hidden sm:block", isOpen && "rotate-180")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 md:right-auto md:left-1/2 md:-translate-x-1/2 mt-2 w-48 bg-surface/90 backdrop-blur-xl border border-border rounded-2xl shadow-xl shadow-background/50 overflow-hidden z-[100]"
          >
            <div className="py-2 max-h-[300px] overflow-y-auto no-scrollbar">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.code)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors duration-200",
                    currentLang === lang.code 
                      ? "bg-primary/20 text-primary font-semibold" 
                      : "text-muted hover:bg-surface hover:text-text"
                  )}
                >
                  <span className="text-base">{lang.flag}</span>
                  {lang.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
