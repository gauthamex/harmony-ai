import { Home, Search, Heart, ListMusic, Sparkles, Music } from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", icon: Home, label: "Home" },
  { to: "/search", icon: Search, label: "Search" },
  { to: "/recommendations", icon: Sparkles, label: "For You" },
  { to: "/playlists", icon: ListMusic, label: "Playlists" },
  { to: "/liked", icon: Heart, label: "Liked Songs" },
];

export default function AppSidebar() {
  return (
    <aside className="hidden md:flex flex-col w-60 bg-sidebar border-r border-sidebar-border h-full fixed left-0 top-0 bottom-20 z-40">
      <div className="p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 ring-1 ring-primary/20">
            <Music className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-sidebar-foreground">Personal Project</p>
            <span className="text-xl font-extrabold text-foreground">Harmony</span>
          </div>
        </div>
        <div className="rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/12 via-primary/5 to-transparent p-4">
          <p className="text-sm font-semibold text-foreground">Your listening desk</p>
          <p className="mt-1 text-xs leading-5 text-sidebar-foreground">
            Browse tracks, save favorites, and build quick mixes from the same library.
          </p>
        </div>
      </div>

      <nav className="flex-1 px-3">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-sidebar-accent text-foreground"
                      : "text-sidebar-foreground hover:text-foreground hover:bg-sidebar-accent/50"
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 mx-3 mb-4 rounded-2xl bg-card/90 border border-border">
        <p className="text-xs font-semibold text-foreground mb-1">Recommendation notes</p>
        <p className="text-xs leading-5 text-muted-foreground">
          Picks adjust based on the track you open and the songs you save.
        </p>
      </div>
    </aside>
  );
}
