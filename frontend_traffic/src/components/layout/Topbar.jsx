import { useEffect, useState } from "react";
import { LogOut, User } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { LiveAPI } from "../../api/endpoints";
import { useInterval } from "../../hooks/useInterval";
import { StatusBadge } from "../ui/Primitives";

export default function Topbar() {
  const { user, logout } = useAuth();
  const [now, setNow] = useState(new Date());
  const [status, setStatus] = useState(null);

  useInterval(() => setNow(new Date()), 1000);

  async function fetchStatus() {
    try {
      const { data } = await LiveAPI.trafficStatus();
      setStatus(data);
    } catch {
      setStatus(null);
    }
  }

  useEffect(() => {
    fetchStatus();
  }, []);

  useInterval(fetchStatus, 30000);

  return (
    <header className="h-16 border-b border-hairline bg-panel/60 backdrop-blur sticky top-0 z-10 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <div className="eyebrow">Network status</div>
        <StatusBadge level={status?.overall_status || "Normal"} />
      </div>

      <div className="flex items-center gap-6">
        <div className="font-mono text-sm text-muted tabular-nums">
          {now.toLocaleTimeString([], { hour12: false })}
        </div>

        <div className="flex items-center gap-2 text-sm text-ink">
          <div className="w-7 h-7 rounded-full bg-hairline/40 flex items-center justify-center">
            <User size={14} className="text-muted" />
          </div>
          <span className="hidden sm:block">{user?.username || "Operator"}</span>
        </div>

        <button
          onClick={logout}
          className="text-muted hover:text-critical transition-colors"
          title="Sign out"
        >
          <LogOut size={17} />
        </button>
      </div>
    </header>
  );
}
