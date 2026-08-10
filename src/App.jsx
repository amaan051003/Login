import { useState } from "react";
import Hero from "./component/hero/hero";
import { ChangeThemeContext } from "./context/changetheme";
const App = () => {
  const [theme, setTheme] = useState("dark");
  const isDark = theme === "dark";
  return (
    <ChangeThemeContext.Provider value={{ theme, setTheme }}>
      <div
        className={`theme-transition relative min-h-screen w-full overflow-hidden ${
          isDark ? "bg-ink" : "bg-mist"
        }`}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {isDark ? (
            <>
              <div className="absolute -left-40 -top-40 h-[520px] w-[520px] animate-driftSlow rounded-full bg-violet-deep/25 blur-[120px]" />
              <div
                className="absolute -right-40 top-1/3 h-[480px] w-[480px] animate-driftSlow rounded-full bg-magenta/20 blur-[130px]"
                style={{ animationDelay: "2s" }}
              />
              <div
                className="absolute bottom-[-160px] left-1/3 h-[460px] w-[460px] animate-driftSlow rounded-full bg-teal/15 blur-[120px]"
                style={{ animationDelay: "4s" }}
              />
            </>
          ) : (
            <>
              <div className="absolute -left-32 -top-32 h-[480px] w-[480px] animate-driftSlow rounded-full bg-periwinkle/40 blur-[120px]" />
              <div
                className="absolute -right-32 top-1/4 h-[440px] w-[440px] animate-driftSlow rounded-full bg-peach/40 blur-[130px]"
                style={{ animationDelay: "2s" }}
              />
              <div
                className="absolute bottom-[-140px] left-1/3 h-[420px] w-[420px] animate-driftSlow rounded-full bg-mint/35 blur-[120px]"
                style={{ animationDelay: "4s" }}
              />
            </>
          )}
        </div>

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        <div className="relative z-10">
          <Hero />
        </div>
      </div>
    </ChangeThemeContext.Provider>
  );
};

export default App;
