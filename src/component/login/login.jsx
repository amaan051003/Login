import { useContext, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChangeThemeContext } from "../../context/changetheme";
import Button from "../button/button";
import { Mail, Lock, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { useLogin } from "../../hook/useLogin";

const Login = ({ setIsLogin }) => {
  const themeCtx = useContext(ChangeThemeContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberUser, setRememberUser] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { data, loading, error, login } = useLogin();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, password, rememberUser);
  };

  return (
    <div className="theme-transition relative flex h-[850px] max-h-[92vh] w-[600px] flex-col items-center justify-center rounded-r-default border-none bg-transparent transition-all duration-300">
      <AnimatePresence mode="wait">
        {!data ? (
          <motion.div
            key="login-view"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="flex h-full w-full flex-col items-center justify-between gap-10 py-5"
          >
            <motion.div
              layout
              className="flex items-center justify-center gap-2"
            >
              <Button />

              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={themeCtx?.theme}
                  layout
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="font-body text-[18px] font-semibold text-text-black"
                >
                  {themeCtx?.theme}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <div className="w-full max-w-[450px]">
              <div className="mb-8 flex flex-col items-center justify-center gap-1">
                <h1 className="font-display text-[34px] font-semibold leading-tight text-text-black md:text-[42px]">
                  Welcome Back
                </h1>
                <p className="text-center font-body text-text-muted md:text-[12px]">
                  Enter your Email or Password to access your account
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="mt-5 flex flex-col gap-4"
              >
                <div className="flex w-full flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Mail
                      size={17}
                      strokeWidth={1.75}
                      className="auth-icon ml-4 shrink-0 text-icon transition-all duration-300"
                    />
                    <label
                      htmlFor="email"
                      className="cursor-pointer font-body font-medium text-text-black"
                    >
                      Email
                    </label>
                  </div>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-xl border border-border bg-input px-4 py-3 text-text-black outline-none transition-all duration-300 placeholder:text-text-muted focus:border-accent"
                  />
                </div>

                <div className="flex w-full flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Lock
                      size={17}
                      strokeWidth={1.75}
                      className="auth-icon ml-4 shrink-0 text-icon transition-all duration-300"
                    />
                    <label
                      htmlFor="password"
                      className="cursor-pointer font-body font-medium text-text-black"
                    >
                      Password
                    </label>
                  </div>

                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      minLength={8}
                      required
                      className="w-full rounded-xl border border-border bg-input px-4 py-3 pr-12 text-text-black outline-none transition-all duration-300 placeholder:text-text-muted focus:border-accent"
                    />

                    <button
                      type="button"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute right-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-icon transition-all duration-300 hover:bg-surface-hover hover:text-text-black active:scale-[0.96]"
                    >
                      {showPassword ? (
                        <EyeOff size={18} strokeWidth={1.75} />
                      ) : (
                        <Eye size={18} strokeWidth={1.75} />
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="text-sm text-rose" role="alert">
                    {error}
                  </p>
                )}

                <div className="mb-4 mt-5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <input
                      className="size-5 accent-button/90"
                      type="checkbox"
                      name="rememberme"
                      id="remember"
                      checked={rememberUser}
                      onChange={(e) => setRememberUser(e.target.checked)}
                    />
                    <label
                      htmlFor="remember"
                      className="cursor-pointer font-body text-text-black transition-all duration-300 hover:opacity-80"
                    >
                      Remember me
                    </label>
                  </div>

                  <button
                    type="button"
                    className="cursor-pointer font-body text-sm text-text-black underline transition-all duration-300 hover:opacity-80 active:scale-[0.96]"
                  >
                    Forgot Password?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-xl bg-button px-4 py-3 font-semibold text-white transition-all duration-300 hover:bg-button-hover active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Signing in..." : "Sign in"}
                </button>

                <button
                  type="button"
                  className="flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 font-semibold text-text-black transition-all duration-300 hover:bg-surface-hover active:scale-[0.96]"
                >
                  <FcGoogle size={25} />
                  Sign in With Google
                </button>
              </form>
            </div>

            <div className="cursor-pointer">
              <div className="flex items-center gap-1 font-body text-text-black">
                <span>Don't have an account?</span>
                <button
                  type="button"
                  className="font-semibold transition-all duration-500 hover:opacity-60 active:scale-[0.96]"
                  onClick={() => setIsLogin(false)}
                >
                  Sign up
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="login-success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex flex-col items-center justify-center gap-4 text-center"
          >
            <motion.div
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 18,
                delay: 0.1,
              }}
            >
              <CheckCircle2
                size={84}
                strokeWidth={1.5}
                className="text-accent"
              />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              className="font-display text-[36px] font-semibold text-text-black"
            >
              Welcome back!
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="max-w-xs font-body text-text-muted"
            >
              You've successfully signed in. Redirecting you now...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Login;
