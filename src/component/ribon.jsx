import { useContext } from "react";
import { ChangeThemeContext } from "../context/changetheme";

const Ribon = ({ isLogin }) => {
  const { theme } = useContext(ChangeThemeContext);
  const isDark = theme === "dark";

  return (
    <div
      className={`theme-transition relative h-full w-full overflow-hidden rounded-default ${
        isDark
          ? "bg-ink text-white shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6),0_0_80px_-20px_color-mix(in_srgb,var(--color-magenta)_35%,transparent)]"
          : "bg-mist text-text-primary shadow-[0_20px_50px_-15px_rgba(17,24,39,0.15),0_0_80px_-20px_color-mix(in_srgb,var(--color-periwinkle)_35%,transparent)]"
        }`}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-default">
        <div
          className={`absolute -left-20 -top-32 h-[420px] w-[420px] animate-driftSlow rounded-full blur-[110px] ${
            isDark ? "bg-magenta/40" : "bg-peach/50"
          }`}
        />
        <div
          className={`absolute -right-24 top-1/3 h-[380px] w-[380px] animate-driftSlow rounded-full blur-[120px] ${
            isDark ? "bg-violet/40" : "bg-periwinkle/50"
          }`}
          style={{ animationDelay: "2s" }}
        />
        <div
          className={`absolute bottom-[-140px] left-1/4 h-[360px] w-[360px] animate-driftSlow rounded-full blur-[110px] ${
            isDark ? "bg-teal/30" : "bg-mint/50"
          }`}
          style={{ animationDelay: "4s" }}
        />
      </div>
      <div
        className={`pointer-events-none absolute inset-0 rounded-default bg-gradient-to-b ${
          isDark
            ? "from-black/40 via-transparent to-black/60"
            : "from-white/30 via-transparent to-white/50"
        }`}
      />
      <div className="relative z-10 flex h-full flex-col justify-between p-10">
        <div className="flex items-center gap-3">
          <span
            className={`whitespace-nowrap text-xs font-semibold uppercase tracking-[0.2em] ${
              isDark ? "text-white/70" : "text-text-primary/70"
            }`}
          >
            {isLogin ? "A Wise Quote" : "Join Us"}
          </span>
          <span
            className={`h-px flex-1 ${isDark ? "bg-white/30" : "bg-black/20"}`}
          />
        </div>
        <div className="relative min-h-[220px]">
          <div
            className={`absolute inset-0 flex flex-col gap-3 transition-all duration-700 ease-in-out ${
              isLogin ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
            }`}
          >
            <h2 className="font-display text-5xl leading-tight">
              Get Everything <br /> You Want
            </h2>
            <p
              className={`max-w-sm text-sm ${
                isDark ? "text-white/70" : "text-text-primary/70"
              }`}
            >
              You can get everything you want if you work hard, trust the
              process, and stick to the plan.
            </p>
          </div>

          <div
            className={`absolute inset-0 flex flex-col gap-3 transition-all duration-700 ease-in-out ${
              !isLogin ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            <h2 className="font-display text-5xl leading-tight">
              Start Your <br /> Journey
            </h2>
            <p
              className={`max-w-sm text-sm ${
                isDark ? "text-white/70" : "text-text-primary/70"
              }`}
            >
              Create an account in seconds and unlock everything you need to get
              started today.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ribon;
