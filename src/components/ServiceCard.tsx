import React from "react";

// Define the Service type with tab index and descriptions
export type Service = {
    id: number;
    tab: 0 | 1 | 2 | 3;
    description_en: string;
    description_ar: string;
};

// Define props for the ServiceCard component
type Props = {
    service: Service;   // Service data to display
    lang: string;       // Current language ("ar" or "en")
    isRTL: boolean;     // Flag for right-to-left layout
};

const ServiceCard: React.FC<Props> = ({ service, lang, isRTL }) => {
    // Select the appropriate description based on current language
    const desc = lang === "ar" ? service.description_ar : service.description_en;

    return (
        // Main card container with background, padding, and shadow
        <div
            key={service.id}
            className="bg-[#F0F0F0CC] dark:bg-[#38383840] rounded-xl p-3 shadow-sm"
            dir={isRTL ? "rtl" : "ltr"}  // Set text direction based on layout
            lang={isRTL ? "ar" : "en"}   // Set language attribute
        >
            {/* Display service ID and label */}
            <div className="flex mb-2">
                <span className="text-sm font-normal">
                    {isRTL ? "الفئة" : "Category"} {service.id}
                </span>
            </div>

            {/* Display service description */}
            <p className="text-sm">
                {desc}
            </p>
        </div>
    );
};

// Use React.memo to prevent unnecessary re-renders
export default React.memo(ServiceCard);
