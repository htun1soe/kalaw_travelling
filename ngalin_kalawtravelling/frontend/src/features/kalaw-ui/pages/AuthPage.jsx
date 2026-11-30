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
        const loggedUser = await signIn(email.trim());
        navigate({
          to: loggedUser.role === "admin" ? "/admin" : "/profile",
        });
      } else {
        await register(name.trim(), email.trim(), role);
        navigate({
          to: "/profile",
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="catalog-content pt-28 pb-24 max-w-[1360px] mx-auto px-6 md:px-10">
      <div className="max-w-md mx-auto border border-catalog-sand bg-catalog-linen p-8 md:p-10 space-y-6">
        <div className="space-y-2 border-b border-catalog-sand pb-5">
          <p className="text-xs uppercase tracking-[0.2em] text-catalog-terracotta font-medium">
            Kalaw Travel Account
          </p>
          <h1 className="font-serif text-3xl text-catalog-pine">
            {mode === "login" ? "Welcome Back" : "Create an Account"}
          </h1>
          <p className="text-xs text-catalog-moss">
            Save favorite places, manage booking requests, or list highland properties.
          </p>
        </div>

        <div className="grid grid-cols-2 border border-catalog-sand p-1 bg-catalog-stone/60">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError(null);
            }}
            className={`py-2 text-xs font-medium transition-colors cursor-pointer ${mode === "login" ? "bg-catalog-pine text-catalog-linen" : "text-catalog-graphite"}`}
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
            className={`py-2 text-xs font-medium transition-colors cursor-pointer ${mode === "register" ? "bg-catalog-pine text-catalog-linen" : "text-catalog-graphite"}`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <div>
              <label className="block text-xs text-catalog-moss mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Su Myat Noe"
                className="w-full px-3 py-2.5 bg-white/80 border border-catalog-sand text-sm focus:outline-none focus:border-catalog-pine"
              />
            </div>
          )}

          <div>
            <label className="block text-xs text-catalog-moss mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3 py-2.5 bg-white/80 border border-catalog-sand text-sm focus:outline-none focus:border-catalog-pine"
            />
          </div>

          {mode === "register" && (
            <div>
              <label className="block text-xs text-catalog-moss mb-1">Account Type</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3 py-2.5 bg-white/80 border border-catalog-sand text-sm focus:outline-none focus:border-catalog-pine"
              >
                <option value="traveler">Traveler / Visitor</option>
                <option value="owner">Property Owner / Local Host</option>
              </select>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="p-3 border border-catalog-terracotta bg-catalog-terracotta/10 text-xs text-catalog-graphite"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-catalog-pine text-catalog-linen text-sm font-medium rounded-sm hover:bg-catalog-moss transition-colors cursor-pointer"
          >
            {loading ? "Authenticating..." : mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
};
