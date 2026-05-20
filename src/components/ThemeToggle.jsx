import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

const ThemeToggle = () => {

  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {

    const savedTheme =
      localStorage.getItem("theme");

    if (savedTheme === "light") {

      setDarkMode(false);

      document.body.classList.remove("dark");

    } else {

      setDarkMode(true);

      document.body.classList.add("dark");

    }

  }, []);

  const toggleTheme = () => {

    if (darkMode) {

      document.body.classList.remove("dark");

      localStorage.setItem("theme", "light");

    } else {

      document.body.classList.add("dark");

      localStorage.setItem("theme", "dark");

    }

    setDarkMode(!darkMode);
  };

  return (

    <button
      onClick={toggleTheme}

      className="fixed bottom-8 right-8
      z-50 bg-red-700 hover:bg-red-600
      w-16 h-16 rounded-full
      flex items-center justify-center
      text-white text-2xl
      shadow-[0_0_30px_rgba(255,0,0,0.5)]
      transition duration-300"
    >

      {darkMode ? <FaSun /> : <FaMoon />}

    </button>
  );
};

export default ThemeToggle;