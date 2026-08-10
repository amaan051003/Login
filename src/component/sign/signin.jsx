import { useContext, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChangeThemeContext } from "../../context/changetheme";
import Button from "../button/button";
import {
  User,
  Mail,
  Lock,
  ShieldCheck,
  CheckCircle2,
  Eye,
  EyeOff,
} from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { useSignin } from "../../hook/useSignin";

const Signin = ({ setIsLogin }) => {
  const themeCtx = useContext(ChangeThemeContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formError, setFormError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { data, loading, error, signup, resetSignup } = useSignin();

  useEffect(() => {
    if (!data) {
      return undefined;
    }

    const redirectTimer = setTimeout(() => {
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setFormError(null);
      resetSignup();
      setIsLogin(true);
    }, 1600);

    return () => clearTimeout(redirectTimer);
  }, [data, resetSignup, setIsLogin]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError(null);

    if (password !== confirmPassword) {
      setFormError("Passwords do not match");
      return;
    }

    signup(name, email, password);
  };

  return (
    <div className="theme-transition relative flex h-[850px] max-h-[92vh] w-[600px] flex-col items-center justify-center rounded-r-default border-none bg-transparent transition-all duration-300">
      <AnimatePresence mode="wait">
        {!data ? (
          <motion.div
            key="signin-view"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="flex h-full w-full flex-col items-center justify-between gap-4 py-5"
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
              <div className="mb-10 flex flex-col items-center justify-center gap-1">
                <h1 className="font-display text-[34px] font-semibold leading-tight text-text-black md:text-[42px]">
                  Create Account
                </h1>
                <p className="text-center font-body text-text-muted md:text-[12px]">
                  Enter Your Credentials To Continue Further
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="mt-1 flex flex-col gap-6"
              >
                <div className="flex w-full flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <User
                      size={17}
                      strokeWidth={1.75}
                      className="auth-icon ml-4 shrink-0 text-icon transition-all duration-300"
                    />
                    <label
                      htmlFor="name"
                      className="cursor-pointer font-body font-medium text-text-black"
                    >
                      Full Name
                    </label>
                  </div>

                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your Full Name"
                    autoComplete="name"
                    required
                    className="w-full rounded-xl border border-border bg-input px-4 py-3 text-text-black outline-none transition-all duration-300 placeholder:text-text-muted focus:border-accent"
                  />
                </div>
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
                    autoComplete="email"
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
                      autoComplete="new-password"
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
                <div className="flex w-full flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck
                      size={17}
                      strokeWidth={1.75}
                      className="auth-icon ml-4 shrink-0 text-icon transition-all duration-300"
                    />
                    <label
                      htmlFor="confirmPassword"
                      className="cursor-pointer font-body font-medium text-text-black"
                    >
                      Confirm Password
                    </label>
                  </div>

                  <div className="relative">
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm password"
                      autoComplete="new-password"
                      minLength={8}
                      required
                      className="w-full rounded-xl border border-border bg-input px-4 py-3 pr-12 text-text-black outline-none transition-all duration-300 placeholder:text-text-muted focus:border-accent"
                    />

                    <button
                      type="button"
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                      onClick={() => setShowConfirmPassword((value) => !value)}
                      className="absolute right-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-icon transition-all duration-300 hover:bg-surface-hover hover:text-text-black active:scale-[0.96]"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} strokeWidth={1.75} />
                      ) : (
                        <Eye size={18} strokeWidth={1.75} />
                      )}
                    </button>
                  </div>
                </div>

                {(formError || error) && (
                  <p className="text-sm text-rose" role="alert">
                    {formError || error}
                  </p>
                )}

                <div className="flex w-full flex-col items-center justify-center gap-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-xl bg-button px-4 py-3 font-semibold text-white transition-all duration-300 hover:bg-button-hover active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Creating account..." : "Create Account"}
                  </button>

                  <button
                    type="button"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 font-semibold text-text-black transition-all duration-300 hover:bg-surface-hover active:scale-[0.96]"
                  >
                    <FcGoogle size={25} />
                    Sign up With Google
                  </button>
                </div>
              </form>
            </div>

            <div className="cursor-pointer">
              <div className="flex items-center gap-1 font-body text-text-black">
                <span>Already have an account?</span>
                <button
                  type="button"
                  className="font-semibold transition-all duration-500 hover:opacity-60 active:scale-[0.96]"
                  onClick={() => setIsLogin(true)}
                >
                  Sign In
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="signin-success"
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
              Account created!
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="max-w-xs font-body text-text-muted"
            >
              Welcome aboard{name ? `, ${name}` : ""}! Your account is ready to
              go.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Signin;
