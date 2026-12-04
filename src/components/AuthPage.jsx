import { useState } from "react";

const AuthPage = ({ onSignIn, onSignUp, loading, error }) => {
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setPending(true);

    try {
      if (mode === "signin") {
        const result = await onSignIn({ email, password });
        if (!result?.success && result?.error) setMessage(result.error);
      } else {
        const result = await onSignUp({ email, password });
        if (result?.success) {
          setMessage(result.message || "Signed up. Check your email to confirm.");
        } else if (result?.error) {
          setMessage(result.error);
        }
      }
    } finally {
      setPending(false);
    }
  };

  const headline = mode === "signin" ? "Welcome back" : "Create an account";
  const cta = mode === "signin" ? "Sign In" : "Sign Up";

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-8 border border-gray-100 dark:border-gray-700">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-200 mb-4">
              <span className="text-2xl">💰</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              ExpenseTracker
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-1">{headline}</p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email
              </label>
                <input
                type="email"
                name="email"
                autoComplete="email"
                className="input-field"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Password
              </label>
                <input
                type="password"
                name="password"
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
                className="input-field"
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>

            {(error || message) && (
              <div className={`text-sm ${error ? "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-800" : "text-green-700 dark:text-green-300 bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800"} border rounded-lg p-3`}>
                {error || message}
              </div>
            )}

            <button
              type="submit"
              className="btn-primary w-full flex justify-center"
              disabled={pending || loading}
            >
              {pending || loading ? "Please wait..." : cta}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            {mode === "signin" ? (
              <span>
                No account?{" "}
                <button
                  type="button"
                  className="text-primary-600 dark:text-primary-300 font-semibold"
                  onClick={() => {
                    setMode("signup");
                    setMessage("");
                  }}
                >
                  Sign up
                </button>
              </span>
            ) : (
              <span>
                Already have an account?{" "}
                <button
                  type="button"
                  className="text-primary-600 dark:text-primary-300 font-semibold"
                  onClick={() => {
                    setMode("signin");
                    setMessage("");
                  }}
                >
                  Sign in
                </button>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
