import { useContext, useMemo, useState, type JSX } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import servicesData from "../data/services.json";
import Banner from "../assets/Banner.png";
import LanguageToggle from "../components/LanguageToggle";
import Arrow from "../assets/ArrowLeft.svg";
import ArrowDark from "../assets/ArrowLeftDark.svg";
import ServiceCard, { type Service as CardService } from "../components/ServiceCard";
import { ThemeContext } from "./Layout";

// Extend service type to include tab index
type Service = CardService & {
    tab: 0 | 1 | 2 | 3;
};

export default function ServicePage(): JSX.Element {
    // Access theme context to determine dark mode
    const { isDark } = useContext(ThemeContext);

    // Access translation functions
    const { t, i18n } = useTranslation();

    // Determine current language and fallback if necessary
    const lang =
        i18n.language ||
        (typeof window !== "undefined" ? localStorage.getItem("lang") ?? "en" : "en");

    // Determine if layout should be right-to-left
    const isRTL = lang === "ar";

    // Define tab labels for both languages
    const tabs = useMemo(
        () =>
            isRTL
                ? ["بند 1", "بند 2", "بند 3", "بند 4"]
                : ["Item 1", "Item 2", "Item 3", "Item 4"],
        [isRTL]
    );

    // State to store the active tab index
    const [activeTab, setActiveTab] = useState<number>(0);

    // Cast imported JSON data to Service type array
    const services: Service[] = servicesData as Service[];

    // Filter services to display only those belonging to the active tab
    const visibleServices = useMemo(() => {
        return services.filter((s) => s.tab === activeTab);
    }, [activeTab, services]);

    return (
        // Main container with background and text colors based on theme
        <div className="min-h-screen bg-[#E0E0E0] dark:bg-[#191919] text-black dark:text-white">

            {/* Limit content width for larger screens and center horizontally */}
            <div className="max-w-[992px] mx-auto p-4">

                {/* Header section with back button, title, and language toggle */}
                <header className="flex items-center justify-between mb-4">
                    <LanguageToggle />

                    {/* Page title */}
                    <h1 className="text-[32px] font-normal flex-1 text-center">
                        {isRTL ? "الخدمات" : t("services")}
                    </h1>

                    <Link to="/" className="text-gray-700 dark:text-gray-200">
                        <img src={isDark ? ArrowDark : Arrow} alt="Arrow" />
                    </Link>
                </header>

                {/* Banner image with overlay text */}
                <div
                    className="relative mb-4 min-h-[200px]"
                    dir={isRTL ? "rtl" : "ltr"}
                    lang={isRTL ? "ar" : "en"}
                >
                    <img
                        src={Banner}
                        alt="banner"
                        className="w-full min-h-[200px] rounded-xl shadow-md object-cover"
                    />
                    <div className="absolute inset-0 flex flex-col gap-1 justify-end p-4 backdrop-blur-[3px] bg-black/30 rounded-xl">
                        {/* Banner title */}
                        <h2 className="text-white text-[32px] leading-[100%] font-bold drop-shadow-md font-tajawal">
                            {isRTL ? "أونلاين كاتالوغ" : "Online Catalog"}
                        </h2>
                        {/* Banner description */}
                        <p className="text-white text-2xl font-tajawal leading-[100%] font-normal opacity-90">
                            {isRTL
                                ? "وصف لهذه القمة أو المنتج المقدم"
                                : "Description of this summit or product offered"}
                        </p>
                    </div>
                </div>

                {/* Tabs container */}
                <div className="mb-4" dir={isRTL ? "rtl" : "ltr"} lang={isRTL ? "ar" : "en"}>
                    <div className="flex gap-2 overflow-x-auto pb-2">
                        {/* Render each tab button */}
                        {tabs.map((tab, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveTab(idx)}
                                className={`flex-shrink-0 font-tajawal px-7 py-0.5 rounded-[10px] text-2xl font-medium ${idx === activeTab
                                        ? "bg-black text-white dark:bg-white dark:text-black"
                                        : "bg-[#F0F0F0CC] dark:bg-[#5F5F5FCC] text-black dark:text-[#EBEBEB]"
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid of service cards for active tab */}
                <div
                    className="grid grid-cols-2 gap-3"
                    dir={isRTL ? "rtl" : "ltr"}
                    lang={isRTL ? "ar" : "en"}
                >
                    {visibleServices.map((s) => (
                        <ServiceCard key={s.id} service={s} lang={lang} isRTL={isRTL} />
                    ))}
                </div>
            </div>
        </div>
    );
}
