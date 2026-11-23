import React from 'react';
import { BookOpen, Home, LayoutDashboard, BrainCircuit, Code } from 'lucide-react';
import { NavLink } from 'react-router';

const NavList = () => {
  const items = [
    { name: "Home", path: "/", icon: Home },
    { name: "Practice", path: "/practice", icon: Code },
    { name: "Learn", path: "/learn", icon: BookOpen },
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "AskAI", path: "/askai", icon: BrainCircuit }
  ];

  return (
    <div className="flex md:flex-row flex-col items-center gap-1 p-1 rounded-xl bg-(--bg-card1)/80 border border-(--base-border)">
      {items.map((item, i) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={i}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 w-full md:w-auto ${
                isActive
                  ? "bg-orange-500 text-white shadow-sm"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/60"
              }`
            }
          >
            <Icon size={15} />
            <span>{item.name}</span>
          </NavLink>
        );
      })}
    </div>
  );
};

export default NavList;