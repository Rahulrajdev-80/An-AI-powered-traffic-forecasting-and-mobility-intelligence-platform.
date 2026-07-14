import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Radar } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Button, Input } from "../components/ui/Primitives";
import { apiErrorMessage } from "../api/client";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(apiErrorMessage(err, "Invalid credentials."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-void console-grid flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-2.5 justify-center mb-8">
          <div className="w-10 h-10 rounded-md bg-accent/10 border border-accent/30 flex items-center justify-center">
            <Radar size={18} className="text-accent" />
          </div>
          <div>
            <div className="font-display font-semibold text-xl text-ink tracking-wide">
              NexRoute AI
            </div>
            <div className="font-mono text-[10px] text-faint tracking-widest">
              Next-Gen Traffic Intelligence
            </div>
          </div>
        </div>

        <div className="panel p-7">
          <div className="eyebrow mb-4">Authentication</div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
            />
            <Input
              label="Password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />

            {error && (
              <div className="text-critical text-xs font-mono border border-critical/30 bg-critical/5 rounded-md px-3 py-2">
                {error}
              </div>
            )}

            <Button type="submit" disabled={busy} className="w-full">
              {busy ? "Signing in…" : "Sign in"}
            </Button>
          </form>
        </div>

        <p className="text-center text-muted text-sm mt-5">
          No access credentials?{" "}
          <Link to="/register" className="text-accent hover:underline">
            Register an account
          </Link>
        </p>
      </div>
    </div>
  );
}
