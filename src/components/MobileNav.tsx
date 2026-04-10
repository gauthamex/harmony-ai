import { Home, Search, Sparkles, ListMusic, Heart } from "lucide-react";
import { NavLink } from "react-router-dom";

const items = [
  { to: "/", icon: Home, label: "Home" },
  { to: "/search", icon: Search, label: "Search" },
  { to: "/recommendations", icon: Sparkles, label: "For You" },
  { to: "/playlists", icon: ListMusic, label: "Playlists" },
  { to: "/liked", icon: Heart, label: "Liked" },
];

export default function MobileNav() {
  return (
    <nav className="md:hidden fixed bottom-20 left-0 right-0 bg-player-bg/95 backdrop-blur-xl border-t border-border flex justify-around py-2 z-40">
      {items.map(item => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 text-xs transition-colors ${isActive ? "text-primary" : "text-muted-foreground"}`
          }
        >
          <item.icon className="w-5 h-5" />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
