import { useContext, type JSX } from "react";
import { ThemeContext } from "../pages/Layout";
import Moon from "../assets/Moon.svg";
import Sun from "../assets/Sun.svg";

// Component to toggle between dark and light themes
export default function ThemeToggle(): JSX.Element {
    // Access theme state and toggle function from context
    const { isDark, toggleDark } = useContext(ThemeContext);

    return (
        <button
            onClick={toggleDark} // Toggle theme on click
            aria-label={isDark ? "Switch to light" : "Switch to dark"} // Accessibility label
            className="p-1 rounded"
        >
            <img
                src={isDark ? Sun : Moon} // Show sun if dark mode, moon if light mode
                alt={isDark ? "sun icon" : "moon icon"} // Alt text for accessibility
                className="w-6 h-6 transition-transform duration-200" // Smooth transition on icon
            />
        </button>
    );
}
