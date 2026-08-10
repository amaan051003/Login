import { useContext, useEffect } from "react";
import { ChangeThemeContext } from "../../context/changetheme";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";

const ThemeToggleButton = () => {
  const context = useContext(ChangeThemeContext);

  if (!context) {
    throw new Error(
      "ThemeToggleButton must be used inside ChangeThemeContext.Provider",
    );
  }

  const { theme, setTheme } = context;
  const isDark = theme === "dark";

  const onToggle = () => {
    const nextTheme = isDark ? "light" : "dark";

    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.92 }}
      className={`z-50 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-xl transition-colors duration-500 outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
        isDark
          ? "bg-white/10 border-white/15 shadow-[0_0_24px_color-mix(in_srgb,var(--color-violet)_35%,transparent)]"
          : "bg-white/70 border-black/5 shadow-[0_8px_24px_color-mix(in_srgb,var(--color-graphite)_12%,transparent)]"
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "moon" : "sun"}
          initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="flex items-center justify-center"
        >
          {isDark ? (
            <Moon size={14} className="text-violet-200" strokeWidth={1.75} />
          ) : (
            <Sun size={14} className="text-neutral-700" strokeWidth={1.75} />
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
};

export default ThemeToggleButton;
