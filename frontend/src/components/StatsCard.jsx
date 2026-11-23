import React from 'react';

const StatsCard = ({ icon, title, value, subtitle, trend }) => {
  const Icon = icon;

  return (
    <div className="p-4 rounded-xl border border-(--base-border) bg-(--bg-card1) flex flex-col justify-between h-36 transition-all duration-150 hover:border-slate-700">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-lg bg-orange-500/10 text-orange-400">
          <Icon size={18} />
        </div>

        <div>
          <p className="text-xs text-(--text-muted) uppercase tracking-wider font-medium">{title}</p>
          <h3 className="text-xl font-bold text-white mt-0.5">{value}</h3>
        </div>
      </div>

      <div className="space-y-1 pt-2 border-t border-(--base-border)/50">
        <p className="text-[11px] text-(--text-muted) truncate">
          {subtitle || "Consistency tracking"}
        </p>

        <div className="flex items-center justify-between text-xs">
          <span className="text-[10px] px-1.5 py-0.5 rounded font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            {trend || "Active"}
          </span>
          <span className="text-[11px] text-(--text-muted)">Daily</span>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
