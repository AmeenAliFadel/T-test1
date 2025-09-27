import { useContext, type JSX } from "react";
import { useTranslation } from "react-i18next";
import language from "../assets/language.svg";
import languageDark from "../assets/languageDark.svg";
import { ThemeContext } from "../pages/Layout"; 

// Component for toggling the application language
export default function LanguageToggle(): JSX.Element {
    // Access i18n functions for language switching
    const { i18n } = useTranslation();

    // Access theme context to determine dark mode
    const { isDark } = useContext(ThemeContext);

    // Determine the current language and provide fallback
    const current =
        i18n.language ||
        (typeof window !== "undefined" ? localStorage.getItem("lang") ?? "en" : "en");

    // Function to toggle between Arabic and English
    const toggleLang = async () => {
        const next = current === "ar" ? "en" : "ar";
        await i18n.changeLanguage(next); // Change language using i18n
        localStorage.setItem("lang", next); // Save the selected language in localStorage

        // Update the HTML document language attribute
        if (typeof document !== "undefined") {
            document.documentElement.lang = next;
        }
    };

    return (
        // Button container for the language toggle
        <button
            onClick={toggleLang} // Trigger language change on click
            className="flex items-center gap-2 p-1 rounded"
        >
            {/* Display different icon depending on theme */}
            <img
                src={isDark ? languageDark : language}
                alt="language"
                className="w-6 h-6"
            />
        </button>
    );
}
