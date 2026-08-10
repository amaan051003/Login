import { useState, useContext } from "react";
import { ChangeThemeContext } from "../../context/changetheme";
import Login from "../login/login";
import Signin from "../sign/signin";
import Ribon from "../ribon";

const Hero = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { theme } = useContext(ChangeThemeContext);

  const isDark = theme === "dark";

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div
        className={`theme-transition relative flex h-[850px] max-h-[92vh] w-full max-w-[1200px] overflow-hidden rounded-default bg-background text-text-primary ${
          isDark
            ? "bg-dusk shadow-[0_8px_16px_-4px_rgba(0,0,0,0.5),0_24px_48px_-12px_rgba(0,0,0,0.65),0_60px_140px_-30px_rgba(0,0,0,0.75),0_0_100px_-20px_color-mix(in_srgb,var(--color-accent)_35%,transparent),0_0_0_1px_color-mix(in_srgb,white_4%,transparent)]"
            : "bg-[#f3f1ea] shadow-[0_8px_16px_-4px_rgba(17,24,39,0.08),0_24px_48px_-12px_rgba(17,24,39,0.12),0_60px_140px_-30px_rgba(17,24,39,0.18),0_0_100px_-20px_color-mix(in_srgb,var(--color-accent)_20%,transparent),0_0_0_1px_rgba(17,24,39,0.04)]"
        }`}
      >
        <div
          className={`flex h-full w-1/2 items-center justify-center transition-opacity duration-800 ${
            isLogin ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          inert={isLogin ? undefined : true}
        >
          <Login setIsLogin={setIsLogin} />
        </div>
        <div
          className={`flex h-full w-1/2 items-center justify-center transition-opacity duration-800 ${
            !isLogin ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          inert={!isLogin ? undefined : true}
        >
          <Signin setIsLogin={setIsLogin} />
        </div>
        <div
          className={`absolute left-0 top-0 z-20 h-full w-1/2 transform transition-transform duration-1000 ease-in-out ${
            isLogin ? "translate-x-full" : "translate-x-0"
          }`}
        >
          <Ribon isLogin={isLogin} setIsLogin={setIsLogin} />
        </div>
      </div>
    </div>
  );
};

export default Hero;
