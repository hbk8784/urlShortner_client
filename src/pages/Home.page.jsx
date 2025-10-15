import Main from "../components/url/main";
import { LuLink } from "react-icons/lu";
import { LuSun } from "react-icons/lu";
import { LuMoonStar } from "react-icons/lu";
import { BsStars } from "react-icons/bs";
import { motion, scale } from "framer-motion";
import { useEffect, useState } from "react";

const Home = () => {
  const [theme, setTheme] = useState("");

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const next = theme === "dark" ? "light" : "dark";
    if (next === "dark") {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
    }
    localStorage.setItem("theme", next);
    setTheme(next);
  }

  return (
    <div className="relative w-full flex flex-col justify-center items-center h-screen bg-gradient-app p-2">
      <div
        className="absolute top-5 right-5 border-1 border-muted p-2 rounded-xl cursor-pointer"
        onClick={toggleTheme}
      >
        {theme == "dark" ? (
          <LuSun className="text-bright" />
        ) : (
          <LuMoonStar className="text-bright" />
        )}
      </div>

      <div className="w-full  flex flex-col justify-center items-center">
        <div className="flex ">
          <i className="w-[60px] h-[60px] rounded-full border border-app bg-linear-to-r from-[#111935] to-[#211234] flex justify-center items-center">
            <LuLink size="30px" color="#4785d7" />
          </i>
          <motion.i
            animate={{
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <BsStars size="30px" color="#9a3fe4" />
          </motion.i>
        </div>
        <div className="text-center mt-6 mb-6">
          <h3 className="mb-3 text-primary">URL Shortner</h3>
          <h3 className="text-muted2">
            Transform your long URLs into short, shareable links
          </h3>
        </div>

        <div className="bg-card border-1 border-muted rounded-2xl w-full max-w-[650px] p-10 text-card">
          <Main />
        </div>
      </div>
    </div>
  );
};

export default Home;
