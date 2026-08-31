import { useState, useEffect } from "react";

// custom hook - handles dark mode logic so App.js doesn't have to
function useDarkMode() {
  const [darkMode, setDarkMode] = useState(false);

  // whenever darkMode changes, add/remove a class on the body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  function toggleDarkMode() {
    setDarkMode((prev) => !prev);
  }

  return [darkMode, toggleDarkMode];
}

export default useDarkMode;
