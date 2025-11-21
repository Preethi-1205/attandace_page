import React from "react";
import logo from "../../assets/logo.png";
import { useTheme } from "../../context/ThemeContext";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="w-full bg-white dark:bg-slate-900 dark:shadow-lg text-gray-800 dark:text-gray-100 shadow-md py-4 px-6 md:px-10 flex items-center justify-between fixed top-0 left-0 z-50">

      {/* Left Logo */}
      <div className="flex items-center gap-3">
        <img 
          src={logo} 
          alt="EFIQ logo" 
          className="w-14 h-14 object-contain"
        />
      </div>

      {/* Center Links */}
      <ul className="hidden md:flex items-center gap-8 text-gray-700 dark:text-gray-200 font-medium">
        <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition">Products</li>
        <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition">Enterprise</li>
        <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition">Resources</li>
        <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition">Pricing</li>
      </ul>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        <button className="hidden md:inline-block bg-blue-600 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-700 transition">
          Contact Sales
        </button>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-slate-700 transition flex items-center justify-center"
        >
          {theme === "dark" ? (
            // Sun icon for light (we're in dark now, clicking will go light)
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.36 6.36l-1.42-1.42M7.05 6.05L5.64 4.64m12.02 0l-1.41 1.41M7.05 17.95l-1.41 1.41M12 7a5 5 0 100 10 5 5 0 000-10z" />
            </svg>
          ) : (
            // Moon icon for dark
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-800 dark:text-gray-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
            </svg>
          )}
        </button>
      </div>
    </nav>
  );
}
