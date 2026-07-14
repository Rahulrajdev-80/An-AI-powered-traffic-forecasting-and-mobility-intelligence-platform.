import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Radar } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Button, Input } from "../components/ui/Primitives";
import { apiErrorMessage } from "../api/client";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await register(form);
      navigate("/");
    } catch (err) {
      setError(apiErrorMessage(err, "Could not create account."));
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
              TrafficFlow AI
            </div>
            <div className="font-mono text-[10px] text-faint tracking-widest">
              MOBILITY INTELLIGENCE SUITE
            </div>
          </div>
        </div>

        <div className="panel p-7">
          <div className="eyebrow mb-4">Create your account</div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Username"
              required
              value={form.username}
              onChange={update("username")}
              placeholder="jane.doe"
            />
            <Input
              label="Email"
              type="email"
              required
              value={form.email}
              onChange={update("email")}
              placeholder="you@company.com"
            />
            <Input
              label="Password"
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={update("password")}
              placeholder="••••••••"
            />

            {error && (
              <div className="text-critical text-xs font-mono border border-critical/30 bg-critical/5 rounded-md px-3 py-2">
                {error}
              </div>
            )}

            <Button type="submit" disabled={busy} className="w-full">
              {busy ? "Provisioning…" : "Create account"}
            </Button>
          </form>
        </div>

        <p className="text-center text-muted text-sm mt-5">
          Already have access?{" "}
          <Link to="/login" className="text-accent hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
