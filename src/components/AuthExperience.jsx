import { useState } from "react";

const Brand = () => (
  <div className="flex items-center gap-3">
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400 text-slate-950">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path d="M4 7.5h16v11H4zM7 7.5V5h10v2.5M4 11h16m-4 4h1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
    <span className="text-lg font-semibold tracking-tight text-slate-900">ExpenseTracker</span>
  </div>
);

const AuthExperience = ({ onSignIn, onSignUp, loading, error }) => {
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const isSignIn = mode === "signin";
  const passwordRules = [
    { label: "At least 8 characters", valid: password.length >= 8 },
    { label: "One uppercase letter", valid: /[A-Z]/.test(password) },
    { label: "One lowercase letter", valid: /[a-z]/.test(password) },
    { label: "One number", valid: /[0-9]/.test(password) },
    { label: "One symbol", valid: /[^A-Za-z0-9]/.test(password) },
  ];

  const changeMode = (nextMode) => {
    setMode(nextMode);
    setMessage("");
    setPassword("");
    setConfirmPassword("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    if (!isSignIn && !fullName.trim()) {
      setMessage("Enter your full name to create an account.");
      return;
    }

    if (!isSignIn && passwordRules.some((rule) => !rule.valid)) {
      setMessage("Please meet all password requirements.");
      return;
    }

    if (!isSignIn && password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setPending(true);
    try {
      const result = isSignIn
        ? await onSignIn({ email, password })
        : await onSignUp({ email, password, fullName: fullName.trim() });
      if (result?.success && !isSignIn) {
        setMessage(result.message || "Your account is ready. Check your email to confirm your address.");
      } else if (result?.error) {
        setMessage(result.error);
      }
    } catch {
      setMessage("We couldn't connect right now. Check your connection and try again.");
    } finally {
      setPending(false);
    }
  };

  const notification = error || message;
  const isSuccess = !error && Boolean(message) && !message.toLowerCase().includes("couldn't connect");

  return (
    <main className="min-h-screen bg-[#f4f7f8] p-0 text-slate-900 sm:p-6 lg:p-10">
      <div className="mx-auto grid min-h-screen max-w-6xl overflow-hidden bg-white shadow-2xl shadow-slate-900/10 sm:min-h-[min(820px,calc(100vh-3rem))] sm:rounded-[28px] lg:grid-cols-[0.95fr_1.05fr]">
        <aside className="relative hidden overflow-hidden bg-[#102b35] px-12 py-11 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -right-28 top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-12 top-40 h-48 w-48 rounded-full border border-white/10" />
          <div className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />
          <div className="relative z-10 [&_span]:text-white"><Brand /></div>
          <div className="relative z-10 max-w-md py-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-200/20 bg-white/5 px-3 py-1.5 text-xs font-medium tracking-wide text-teal-100">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
              A clearer view of your money
            </div>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">Make room for what matters.</h1>
            <p className="mt-5 max-w-sm text-base leading-7 text-slate-300">Keep everyday spending organized and build better habits, one small decision at a time.</p>
            <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-xl backdrop-blur-sm">
              <div className="flex items-start justify-between">
                <div><p className="text-sm text-slate-300">Your finances, in focus</p><p className="mt-1 text-xl font-semibold">One step at a time</p></div>
                <div className="rounded-xl bg-teal-300/15 p-2.5 text-teal-200">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5"><path d="M4 18V6m0 12h16M8 15l3-4 3 2 5-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              </div>
              <div className="mt-7 flex h-20 items-end gap-2" aria-hidden="true">
                {[35, 52, 43, 70, 58, 86, 66, 100, 78, 92, 72, 100].map((height, index) => <div key={index} className="flex-1 rounded-t-md bg-gradient-to-t from-teal-500/50 to-teal-200" style={{ height: `${height}%`, opacity: 0.45 + index * 0.045 }} />)}
              </div>
              <div className="mt-3 flex justify-between text-[10px] uppercase tracking-[0.18em] text-slate-400"><span>Plan</span><span>Track</span><span>Grow</span></div>
            </div>
          </div>
          <p className="relative z-10 text-xs text-slate-400">Simple tools for more confident money choices.</p>
        </aside>

        <section className="flex items-center justify-center px-6 py-10 sm:px-12 lg:px-16">
          <div className="w-full max-w-md">
            <div className="mb-12 lg:hidden"><Brand /></div>
            <div className="mb-9">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">{isSignIn ? "Welcome back" : "Get started"}</p>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-[2.15rem]">{isSignIn ? "Sign in to your account" : "Create your account"}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-500">{isSignIn ? "Your spending overview is just a moment away." : "Start organizing your expenses with a free account."}</p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              {!isSignIn && (
                <div>
                  <label htmlFor="auth-full-name" className="mb-2 block text-sm font-medium text-slate-700">Full name</label>
                  <input id="auth-full-name" type="text" name="fullName" autoComplete="name" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10" placeholder="Your full name" value={fullName} onChange={(event) => setFullName(event.target.value)} required />
                </div>
              )}
              <div>
                <label htmlFor="auth-email" className="mb-2 block text-sm font-medium text-slate-700">Email address</label>
                <input id="auth-email" type="email" name="email" autoComplete="email" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="auth-password" className="block text-sm font-medium text-slate-700">Password</label>
                  {!isSignIn && <span className="text-xs text-slate-400">Strong password required</span>}
                </div>
                <div className="relative">
                  <input id="auth-password" type={showPassword ? "text" : "password"} name="password" autoComplete={isSignIn ? "current-password" : "new-password"} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-16 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={isSignIn ? 6 : 8} />
                  <button type="button" onClick={() => setShowPassword((visible) => !visible)} className="absolute inset-y-0 right-3 my-auto h-8 px-1 text-xs font-semibold text-slate-500 hover:text-teal-700" aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? "Hide" : "Show"}</button>
                </div>
                {!isSignIn && (
                  <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-xs" aria-label="Password requirements">
                    {passwordRules.map((rule) => (
                      <li key={rule.label} className={rule.valid ? "text-emerald-700" : "text-slate-500"}>
                        <span aria-hidden="true" className="mr-1">{rule.valid ? "✓" : "○"}</span>{rule.label}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {!isSignIn && (
                <div>
                  <label htmlFor="auth-confirm-password" className="mb-2 block text-sm font-medium text-slate-700">Confirm password</label>
                  <input id="auth-confirm-password" type={showPassword ? "text" : "password"} name="confirmPassword" autoComplete="new-password" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10" placeholder="Re-enter your password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required minLength={8} aria-invalid={Boolean(confirmPassword) && password !== confirmPassword} aria-describedby="confirm-password-hint" />
                  <p id="confirm-password-hint" className={`mt-2 text-xs ${!confirmPassword ? "text-slate-400" : password === confirmPassword ? "text-emerald-700" : "text-rose-600"}`}>
                    {!confirmPassword ? "Enter the same password again." : password === confirmPassword ? "Passwords match." : "Passwords do not match."}
                  </p>
                </div>
              )}
              {notification && <div role={isSuccess ? "status" : "alert"} className={`rounded-xl border px-4 py-3 text-sm leading-5 ${isSuccess ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-rose-200 bg-rose-50 text-rose-700"}`}>{notification}</div>}
              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#123943] px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#123943]/15 transition hover:bg-[#0d3038] focus:outline-none focus:ring-4 focus:ring-teal-700/20 disabled:cursor-not-allowed disabled:opacity-60" disabled={pending || loading}>
                {pending || loading ? "Please wait…" : isSignIn ? "Sign in" : "Create account"}{!pending && !loading && <span aria-hidden="true">→</span>}
              </button>
            </form>

            <div className="my-8 flex items-center gap-4" aria-hidden="true"><div className="h-px flex-1 bg-slate-200" /><span className="text-xs text-slate-400">SECURE ACCOUNT ACCESS</span><div className="h-px flex-1 bg-slate-200" /></div>
            <p className="text-center text-sm text-slate-500">{isSignIn ? "New to ExpenseTracker?" : "Already have an account?"}{" "}
              <button type="button" className="font-semibold text-teal-800 hover:text-teal-600" onClick={() => changeMode(isSignIn ? "signup" : "signin")}>{isSignIn ? "Create an account" : "Sign in"}</button>
            </p>
            <p className="mt-10 text-center text-xs leading-5 text-slate-400">By continuing, you agree to use ExpenseTracker responsibly and keep your account details private.</p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default AuthExperience;
