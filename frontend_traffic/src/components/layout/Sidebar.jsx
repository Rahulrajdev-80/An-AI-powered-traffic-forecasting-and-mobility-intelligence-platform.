import { NavLink } from "react-router-dom";
import clsx from "clsx";
import {
  RadioTower,
  Gauge,
  Map,
  UploadCloud,
  TrendingUp,
  AlertOctagon,
  Waves,
  FlaskConical,
  Route as RouteIcon,
  BarChart3,
  Lightbulb,
  FileOutput,
  Compass,
} from "lucide-react";

const groups = [
  {
    label: "Overview",
    items: [
      { to: "/", label: "Executive Dashboard", icon: Gauge, end: true },
      { to: "/live", label: "Real-Time Monitoring", icon: RadioTower },
      { to: "/congestion", label: "Congestion Intelligence", icon: AlertOctagon },
    ],
  },
  {
    label: "Intelligence",
    items: [
      { to: "/forecast", label: "Traffic Forecasting", icon: TrendingUp },
      { to: "/anomaly", label: "Traffic Anomaly Detection", icon: Waves },
      { to: "/optimization", label: "Mobility Optimization", icon: Compass },
      { to: "/simulation", label: "Traffic Simulation", icon: FlaskConical },
    ],
  },
  {
    label: "Analysis",
    items: [
      { to: "/analytics", label: "Performance Analytics", icon: BarChart3 },
      { to: "/insights", label: "AI Insights & Recommendation", icon: Lightbulb },
      { to: "/reports", label: "Reporting Center", icon: FileOutput },
    ],
  },
  {
    label: "Network",
    items: [
      { to: "/routes", label: "Route Management", icon: RouteIcon },
      { to: "/datasets", label: "Traffic Data Management", icon: UploadCloud },
    ],
  },
];

export default function Sidebar() {
  return (
    <aside className="w-64 shrink-0 bg-panel border-r border-hairline h-screen sticky top-0 flex flex-col">
      <div className="px-5 py-5 border-b border-hairline flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-md bg-accent/10 border border-accent/30 flex items-center justify-center">
          <Map size={16} className="text-accent" />
        </div>
        <div>
          <div className="font-display font-semibold text-ink leading-none tracking-wide text-[15px]">
            TrafficFlow AI
          </div>
          <div className="font-mono text-[10px] text-faint tracking-widest mt-1">
            MOBILITY INTELLIGENCE SUITE
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
        {groups.map((group) => (
          <div key={group.label}>
            <div className="eyebrow px-2 mb-2">{group.label}</div>
            <div className="space-y-1">
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    clsx(
                      "flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm transition-colors",
                      isActive
                        ? "bg-accent/10 text-accent border border-accent/20"
                        : "text-muted hover:text-ink hover:bg-hairline/30 border border-transparent"
                    )
                  }
                >
                  <item.icon size={15} />
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-hairline">
        <div className="font-mono text-[10px] text-faint tracking-widest">
          AI-POWERED TRAFFIC &amp; MOBILITY FORECASTING
        </div>
      </div>
    </aside>
  );
}
