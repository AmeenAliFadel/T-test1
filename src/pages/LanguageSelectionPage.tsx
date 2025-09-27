import { type JSX } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/Logo.png";
import LogoDark from "../assets/LogoDark.png";
import ThemeToggle from "../components/ThemeToggle";
import LanguageToggle from "../components/LanguageToggle";
import { useContext } from "react";
import { ThemeContext } from "./Layout";
import { useTranslation } from "react-i18next";

// Page component for language selection and navigation
export default function LanguageSelectionPage(): JSX.Element {
    const navigate = useNavigate(); // Hook to navigate between routes
    const { isDark } = useContext(ThemeContext); // Access current theme
    const { t } = useTranslation(); // Access translation function

    return (
        // Full screen container with background color and smooth color transition
        <div className="min-h-screen bg-[#E6E6E6] dark:bg-[#191919] transition-colors">

            {/* Center the content and limit max width for larger screens */}
            <div className="max-w-[992px] mx-auto flex flex-col min-h-screen">

                {/* Header with theme and language toggles */}
                <div className="flex justify-between px-4 py-5 items-center">
                    <LanguageToggle />
                    <ThemeToggle />
                </div>

                {/* Main content container with spacing between logo and button */}
                <div className="flex-1 flex flex-col justify-between p-6 gap-72">

                    {/* Display logo based on theme */}
                    <img src={isDark ? LogoDark : Logo} alt={t("language")} className="mx-auto" />

                    {/* Button to start and navigate to services page */}
                    <button
                        onClick={() => navigate("/services")} // Navigate to services page
                        className="mx-auto w-auto px-11 py-3 rounded-full bg-[#191919] dark:bg-[#E6E6E6] hover:bg-[#282828] active:scale-95 transition transform text-[#EDE822] dark:text-[#191919] font-semibold shadow"
                    >
                        {t("start")}
                    </button>
                </div>
            </div>
        </div>
    );
}
