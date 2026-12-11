import { useState } from "react";
import { useNavigate } from "../navigation/NavigationProvider.jsx";
import { useKalaw } from "../providers/KalawProvider.jsx";
export const AuthPage = () => {
  const { signIn, register } = useKalaw();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("traveler");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (mode === "login") {
        await signIn(email.trim());
      } else {
        await register(name.trim(), email.trim(), role);
      }
      navigate({ to: "/profile" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className="catalog-content min-h-[calc(100vh-7rem)] flex items-center px-6 md:px-10 py-20">
      <div className="w-full max-w-[420px] mx-auto">
        <header className="mb-8 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-catalog-terracotta">
            Kalaw Travel
          </p>
          <h1 className="font-serif text-4xl leading-tight text-catalog-pine">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </h1>
        </header>

        <div className="grid grid-cols-2 gap-1 mb-7 rounded-full bg-catalog-stone/70 p-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError(null);
            }}
            className={`rounded-full py-2.5 text-sm font-medium transition-all cursor-pointer ${mode === "login" ? "bg-white text-catalog-pine shadow-sm" : "text-catalog-moss hover:text-catalog-pine"}`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setEmail("");
              setError(null);
            }}
            className={`rounded-full py-2.5 text-sm font-medium transition-all cursor-pointer ${mode === "register" ? "bg-white text-catalog-pine shadow-sm" : "text-catalog-moss hover:text-catalog-pine"}`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {mode === "register" && (
            <div>
              <label className="block mb-2 text-sm font-medium text-catalog-pine">Full name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Su Myat Noe"
                className="w-full rounded-lg border border-catalog-sand bg-white px-4 py-3 text-sm text-catalog-graphite placeholder:text-catalog-moss/60 focus:outline-none focus:ring-2 focus:ring-catalog-pine/15 focus:border-catalog-pine"
              />
            </div>
          )}

          <div>
            <label className="block mb-2 text-sm font-medium text-catalog-pine">Email address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-catalog-sand bg-white px-4 py-3 text-sm text-catalog-graphite placeholder:text-catalog-moss/60 focus:outline-none focus:ring-2 focus:ring-catalog-pine/15 focus:border-catalog-pine"
            />
          </div>

          {mode === "register" && (
            <div>
              <span className="block mb-2 text-sm font-medium text-catalog-pine">I am a</span>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: "traveler", label: "Traveler" },
                  { value: "owner", label: "Property host" },
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setRole(option.value)}
                    aria-pressed={role === option.value}
                    className={`rounded-lg border px-3 py-3 text-sm font-medium transition-all cursor-pointer ${
                      role === option.value
                        ? "border-catalog-pine bg-catalog-pine/5 text-catalog-pine"
                        : "border-catalog-sand bg-white text-catalog-moss hover:border-catalog-moss"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-catalog-graphite"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-catalog-pine px-4 py-3.5 text-sm font-medium text-catalog-linen transition-colors hover:bg-catalog-moss disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Authenticating..." : mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>
      </div>
    </main>
  );
};
