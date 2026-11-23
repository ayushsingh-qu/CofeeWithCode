import React from 'react';
import { Outlet } from 'react-router';
import Header from './Header';
import Footer from './Footer';
import { NavLink } from 'react-router';
import { Home, Code, BookOpen, LayoutDashboard, BrainCircuit } from 'lucide-react';

const MobileNav = () => {
  const items = [
    { name: "Home", path: "/", icon: Home },
    { name: "Practice", path: "/practice", icon: Code },
    { name: "Learn", path: "/learn", icon: BookOpen },
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "AskAI", path: "/askai", icon: BrainCircuit }
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-(--bg-head) border-t border-(--base-border) h-14 px-2 flex items-center justify-around">
      {items.map((item, i) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={i}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-0.5 py-1 px-2 rounded-lg text-[10px] font-medium transition ${
                isActive ? "text-orange-400 font-semibold" : "text-slate-400 hover:text-white"
              }`
            }
          >
            <Icon size={18} />
            <span>{item.name}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-(--bg-main)">
      <Header />

      <main className="flex-1 w-full pt-14 pb-16 md:pb-6">
        <Outlet />
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
};

export default Layout;
