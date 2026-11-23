import { useState } from 'react';
import { Menu, LogOut, User, Search, Bell, BookOpen, Home, LayoutDashboard, Code2 } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router';
import { logoutUser } from '../AuthSlice';
import NavList from '../components/NavList';

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const avatar = user?.firstName?.charAt(0).toUpperCase() || 'U';

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/login');
  };

  return (
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="cursor-pointer">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-500 to-amber-600 text-white font-bold text-xs flex items-center justify-center border border-orange-400/30 hover:scale-105 transition">
          {avatar}
        </div>
      </div>

      <ul tabIndex={0} className="dropdown-content menu mt-2 p-2 shadow-xl border border-(--base-border) bg-(--bg-card1) text-slate-200 rounded-xl w-52 text-xs space-y-1 z-50">
        <div className="px-3 py-2 border-b border-(--base-border) mb-1">
          <p className="font-semibold text-white truncate">{user?.firstName}</p>
          <p className="text-[11px] text-(--text-muted) truncate">{user?.emailId}</p>
        </div>

        <li>
          <Link to="/profile" className="flex items-center gap-2 hover:bg-slate-800 rounded-lg py-2">
            <User size={14} className="text-orange-400" />
            Profile & Settings
          </Link>
        </li>

        <li>
          <Link to="/dashboard" className="flex items-center gap-2 hover:bg-slate-800 rounded-lg py-2">
            <LayoutDashboard size={14} className="text-blue-400" />
            My Dashboard
          </Link>
        </li>

        <li className="pt-1 border-t border-(--base-border)">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-rose-400 hover:bg-rose-500/10 rounded-lg py-2"
          >
            <LogOut size={14} />
            Sign Out
          </button>
        </li>
      </ul>
    </div>
  );
};

const Header = () => {
  return (
    <header className="w-full fixed top-0 left-0 right-0 z-50 bg-(--bg-head)/90 backdrop-blur-md border-b border-(--base-border) h-14 px-4 sm:px-6 flex items-center justify-between">
      {/* Brand logo */}
      <Link to="/" className="flex items-center gap-2 text-white font-bold tracking-tight">
        <div className="w-7 h-7 rounded-lg bg-orange-500 flex items-center justify-center text-white">
          <Code2 size={16} />
        </div>
        <span className="text-sm font-semibold tracking-tight">
          Coffee<span className="text-orange-500">WithCode</span>
        </span>
      </Link>

      {/* Navigation for Desktop */}
      <div className="hidden md:block">
        <NavList />
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-3">
        <Profile />
      </div>
    </header>
  );
};

export default Header; 

