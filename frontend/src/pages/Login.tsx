import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Compass, Eye, EyeOff } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      // Success — store token and redirect
      localStorage.setItem("token", data.token);
      navigate("/dashboard");
    } catch (err) {
      console.error("Login network error:", err);
      setError("Could not connect to server. Is the backend running?");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-paper">
      {/* Header — same as Signup */}

      <header className="px-6 py-5">
        <Link to="/" className="flex items-center gap-2 w-fit">
          <Compass className="text-forest" size={28} />
          <span className="font-serif text-2xl font-medium text-ink">
            CodeMap
          </span>
        </Link>
      </header>

      {/* Login form section */}
      <main className="px-6 md:px-12 lg:px-20 pt-12 pb-32">
        <div className="max-w-md mx-auto">
          <h1 className="font-serif text-4xl font-medium text-ink mb-2 tracking-tight">
            Welcome back
          </h1>
          <p className="text-ink-light mb-8">
            Sign in to continue exploring codebases.
          </p>
          {error && (
            <div className="mb-4 p-3 rounded-md bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-md border border-stone/30 bg-white text-ink focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/20 transition"
              />
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                className="w-full px-4 py-3 pr-11 rounded-md border border-stone/30 bg-white text-ink focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/20 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-light hover:text-ink"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-forest hover:bg-forest-hover text-white font-medium px-7 py-3.5 rounded-md transition"
            >
              {isLoading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="text-center text-ink-light mt-6 text-sm">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-forest hover:underline font-medium"
            >
              Create one
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
