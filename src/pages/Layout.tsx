import { createContext, useEffect, useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'

// Define the shape of the theme context
export interface ThemeContextValue {
    isDark: boolean            // Indicates if dark mode is active
    toggleDark: () => void     // Function to toggle dark mode
}

// Create the ThemeContext with default values
export const ThemeContext = createContext<ThemeContextValue>({
    isDark: false,
    toggleDark: () => { },     // Default no-op function
})

// Layout component that provides theme context to child components
export default function Layout() {
    // State to track if dark mode is enabled, initialized from localStorage
    const [isDark, setIsDark] = useState<boolean>(() => {
        if (typeof window === 'undefined') return false
        return localStorage.getItem('theme') === 'dark'
    })

    // Apply dark mode class to the HTML document and sync with localStorage
    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDark)
        localStorage.setItem('theme', isDark ? 'dark' : 'light')
    }, [isDark])

    // Function to toggle dark mode state
    const toggleDark = () => setIsDark(prev => !prev)

    // Memoize the context value to avoid unnecessary re-renders
    const value = useMemo(() => ({ isDark, toggleDark }), [isDark])

    return (
        // Provide theme context to all nested components
        <ThemeContext.Provider value={value}>
            {/* Main container with responsive background color and font */}
            <div className="min-h-screen font-tajawal bg-white dark:bg-[#191919] transition-colors">
                {/* Render child routes */}
                <Outlet />
            </div>
        </ThemeContext.Provider>
    )
}
