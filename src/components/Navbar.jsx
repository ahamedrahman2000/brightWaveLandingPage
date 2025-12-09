import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  
  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <header>
      <nav className="bg-white dark:bg-gray-900 shadow-md dark:shadow-[0_0_10px_rgba(255,255,255,0.7)] fixed w-full top-0 z-50 ">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            BrightWave
          </div>

          <nav className="hidden md:flex space-x-8 text-gray-700 font-medium  ">
            <a href="/contact" className="hover:text-blue-600 dark:text-gray-300" >  Features </a>
            <a href="/contact"  className="hover:text-blue-600 dark:text-gray-300"  > Pricing </a>
            <a href="/contact" className="hover:text-blue-600 dark:text-gray-300">  About </a>
            <a href="/contact" className="hover:text-blue-600 dark:text-gray-300"  >  Contact </a>
          </nav>

          <div className="flex items-center space-x-4">
            <button className="hidden md:block bg-blue-600 text-white rounded-full py-2 px-5 hover:bg-blue-700 transition">
              Get Started
            </button>

            <button onClick={toggleTheme} className="bg-gray-200 dark:bg-gray-700 text-xl p-2 rounded-full shadow">
              {darkMode ? "☀️" : "🌙"}
            </button>

            <button   className="md:hidden text-3xl focus:outline-none  dark:text-white"  onClick={() => setOpen(!open)} >
              {open ? "✖" : "☰"}
            </button>
          </div>
        </div>

        {open && (
          <div className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 md:hidden">
            <nav className="flex flex-col items-center space-y-4 py-4">
              <a href="/contact"  onClick={() => setOpen(false)} className="text-gray-700 dark:text-gray-300 hover:text-blue-600"  >
                Features  </a>
              <a   href="/contact"  onClick={() => setOpen(false)} className="text-gray-700 dark:text-gray-300 hover:text-blue-600"  >
                Pricing </a>
              <a href="/contact" onClick={() => setOpen(false)} className="text-gray-700 dark:text-gray-300 hover:text-blue-600" >
                About </a>
              <a href="/contact" onClick={() => setOpen(false)} className="text-gray-700 dark:text-gray-300 hover:text-blue-600" >
                Contact
              </a>
              <button onClick={() => setOpen(false)}  className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition" >
                Get Started
              </button>
            </nav>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
