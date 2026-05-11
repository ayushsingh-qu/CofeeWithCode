import React from 'react'

const StatsCard = ({ icon, title, value, subtitle, trend }) => {
  const Icon = icon;

  return (
    <div
      className="group rounded-2xl p-4 h-40 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-(--primary-color) hover:shadow-[0_0_25px_rgba(255,138,0,0.12)]"
      style={{ background: "var(--bg-card)" }}
    >
      {/* Top Section */}
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-xl bg-(--primary-color)/10">
          <Icon size={18} className="text-(--primary-color)" />
        </div>

        <div>
          <p className="text-xs text-(--text-muted)">{title}</p>
          <h3 className="text-lg font-bold text-(--text-title)">{value}</h3>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="space-y-1">
        <p className="text-sm text-(--text-muted)">
          {subtitle || "Updated just now"}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-xs px-2 py-1 rounded-lg bg-green-500/10 text-green-400">
            {trend || "+12%"}
          </span>

          <span className="text-xs text-(--text-muted)">
            This Month
          </span>
        </div>
      </div>
    </div>
  );
};


export default StatsCard
