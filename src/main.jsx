import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Initialize theme on load using localStorage or system preference
const rootElement = document.documentElement;
const storedTheme = localStorage.getItem("theme");
if (storedTheme === "dark") {
  rootElement.classList.add("dark");
  rootElement.setAttribute("data-theme", "dark");
} else if (storedTheme === "light") {
  rootElement.classList.remove("dark");
  rootElement.setAttribute("data-theme", "light");
} else {
  // No stored preference – use system preference
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (prefersDark) {
    rootElement.classList.add("dark");
    rootElement.setAttribute("data-theme", "dark");
  } else {
    rootElement.classList.remove("dark");
    rootElement.setAttribute("data-theme", "light");
  }
}

createRoot(document.getElementById("root")).render(<App />);
