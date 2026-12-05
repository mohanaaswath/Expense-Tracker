
const Navbar = ({ isDark, toggleDarkMode, user, onSignOut }) => {
  const userLabel = user?.displayName || user?.email?.split("@")[0] || "Account";

  return (
    <nav className="sticky top-0 z-40 border-b border-[#292925] bg-[#171715]/95 text-[#f6f5ed] backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#d9f36a] text-[#171715] shadow-lg shadow-black/20">
              <span className="text-white text-xl font-bold">💰</span>
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-white sm:text-lg">
                ExpenseTracker
              </h1>
              <p className="hidden text-xs text-[#aaa99f] sm:block">
                A clearer view of your money
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {user && (
              <div className="hidden items-center gap-3 sm:flex">
                <div className="hidden text-right md:block">
                  <p className="max-w-56 truncate text-sm font-semibold text-[#f2f1e9]">{user.email}</p>
                  <p className="mt-0.5 flex items-center justify-end gap-1.5 text-xs text-[#aaa99f]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#d9f36a]" />Live account
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#dcd5fb] text-sm font-bold text-[#30274f] ring-1 ring-white/10" title={userLabel}>
                  {userLabel.slice(0, 1).toUpperCase()}
                </div>
              </div>
            )}

            <button
              onClick={toggleDarkMode}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#3b3b35] bg-[#22221f] text-[#d9f36a] transition hover:border-[#d9f36a] hover:bg-[#2b2b26]"
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              title={isDark ? "Light theme" : "Dark theme"}
            >
              {isDark ? (
                <svg
                  className="h-5 w-5 text-[#d9f36a]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>

            {user && (
              <button onClick={onSignOut} className="rounded-xl border border-[#474740] px-3.5 py-2.5 text-sm font-semibold text-[#f2f1e9] transition hover:border-[#d9f36a] hover:bg-white/5 sm:px-4">
                Sign out
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
