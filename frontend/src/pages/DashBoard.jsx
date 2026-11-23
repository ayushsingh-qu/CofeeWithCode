import React, { useEffect, useState } from "react";
import { Trophy, Flame, CheckCircle2, Clock, BarChart3, ArrowUpRight, Code2 } from "lucide-react";
import HeatMap from "../components/HeatMap";
import axiosClint from "../utils/AxiosClint";
import { Link } from "react-router";

const StatBox = ({ icon: Icon, title, value, sub, color = "text-orange-400" }) => (
  <div className="p-4 rounded-xl border border-(--base-border) bg-(--bg-card1) flex items-center justify-between transition-all duration-150 hover:border-slate-700">
    <div>
      <p className="text-xs font-medium text-(--text-muted) uppercase tracking-wider">{title}</p>
      <h3 className="text-2xl font-bold text-white mt-1">{value}</h3>
      {sub && <p className="text-xs text-(--text-muted) mt-1">{sub}</p>}
    </div>
    <div className={`p-2.5 rounded-lg bg-(--bg-card2) ${color}`}>
      <Icon className="w-5 h-5" />
    </div>
  </div>
);

const ProgressBar = ({ label, value, solved, total }) => (
  <div className="space-y-1.5">
    <div className="flex justify-between text-xs">
      <span className="text-slate-300 font-medium">{label}</span>
      <span className="text-(--text-muted)">
        {solved !== undefined && total !== undefined ? `${solved}/${total} • ` : ""}{value}%
      </span>
    </div>
    <div className="w-full bg-[#161d2d] rounded-full h-2 overflow-hidden">
      <div
        className="bg-orange-500 h-2 rounded-full transition-all duration-500"
        style={{ width: `${Math.min(100, Math.max(value, 3))}%` }}
      />
    </div>
  </div>
);

const DashBoard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true);
        const res = await axiosClint.get("/user/dashboard");
        setData(res.data);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
        setError("Failed to load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="p-6 max-w-7xl mx-auto flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-(--text-muted)">Loading your stats...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="p-6 rounded-xl border border-red-900/30 bg-red-950/20 text-red-400 text-sm">
          {error || "Could not load dashboard data"}
        </div>
      </div>
    );
  }

  const { stats, recent = [], topics = [], activityMap = {} } = data;

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-(--base-border)">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Your Coding Dashboard</h1>
          <p className="text-sm text-(--text-muted) mt-0.5">Track your DSA progress, problem consistency, and accuracy</p>
        </div>
        <Link
          to="/practice"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-medium text-sm transition"
        >
          <Code2 size={16} />
          Solve Problems
        </Link>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatBox
          icon={CheckCircle2}
          title="Problems Solved"
          value={stats.solved}
          sub={`Easy: ${stats.easy} | Med: ${stats.medium} | Hard: ${stats.hard}`}
          color="text-emerald-400"
        />
        <StatBox
          icon={Flame}
          title="Daily Streak"
          value={`${stats.streak} Days`}
          sub="Consistency is key"
          color="text-orange-400"
        />
        <StatBox
          icon={BarChart3}
          title="Accuracy"
          value={`${stats.accuracy}%`}
          sub="Accepted vs Submissions"
          color="text-blue-400"
        />
        <StatBox
          icon={Clock}
          title="Submissions"
          value={stats.submissions}
          sub="Total attempts"
          color="text-purple-400"
        />
      </div>

      {/* Difficulty Breakdown & Topic Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Difficulty card */}
        <div className="p-5 rounded-xl border border-(--base-border) bg-(--bg-card1) space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-sm font-semibold text-white uppercase tracking-wider">Difficulty Breakdown</h2>
            <span className="text-xs text-(--text-muted)">{stats.solved} Total</span>
          </div>

          <div className="space-y-3 pt-2">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-emerald-400 font-medium">Easy</span>
                <span className="text-(--text-muted)">{stats.easy} solved</span>
              </div>
              <div className="w-full bg-[#161d2d] rounded-full h-2">
                <div
                  className="bg-emerald-500 h-2 rounded-full"
                  style={{ width: `${stats.easyTotal > 0 ? (stats.easy / stats.easyTotal) * 100 : (stats.easy > 0 ? 100 : 0)}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-amber-400 font-medium">Medium</span>
                <span className="text-(--text-muted)">{stats.medium} solved</span>
              </div>
              <div className="w-full bg-[#161d2d] rounded-full h-2">
                <div
                  className="bg-amber-500 h-2 rounded-full"
                  style={{ width: `${stats.mediumTotal > 0 ? (stats.medium / stats.mediumTotal) * 100 : (stats.medium > 0 ? 100 : 0)}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-rose-400 font-medium">Hard</span>
                <span className="text-(--text-muted)">{stats.hard} solved</span>
              </div>
              <div className="w-full bg-[#161d2d] rounded-full h-2">
                <div
                  className="bg-rose-500 h-2 rounded-full"
                  style={{ width: `${stats.hardTotal > 0 ? (stats.hard / stats.hardTotal) * 100 : (stats.hard > 0 ? 100 : 0)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Topic progress card */}
        <div className="p-5 rounded-xl border border-(--base-border) bg-(--bg-card1) space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-sm font-semibold text-white uppercase tracking-wider">Topic Mastery</h2>
            <span className="text-xs text-(--text-muted)">DSA categories</span>
          </div>

          <div className="space-y-3 pt-1">
            {topics.slice(0, 4).map((topic, idx) => (
              <ProgressBar
                key={idx}
                label={topic.name}
                value={topic.progress}
                solved={topic.solved}
                total={topic.total}
              />
            ))}
          </div>
        </div>

        {/* Recent Submissions */}
        <div className="p-5 rounded-xl border border-(--base-border) bg-(--bg-card1) space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-sm font-semibold text-white uppercase tracking-wider">Recent Activity</h2>
            <Link to="/practice" className="text-xs text-orange-400 hover:underline flex items-center gap-1">
              View all <ArrowUpRight size={12} />
            </Link>
          </div>

          {recent.length === 0 ? (
            <div className="py-8 text-center text-xs text-(--text-muted)">
              No submissions yet. Start solving problems to track your consistency!
            </div>
          ) : (
            <div className="space-y-2">
              {recent.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-2.5 rounded-lg border border-(--base-border) bg-(--bg-card2)/40 text-xs"
                >
                  <div className="truncate pr-2">
                    <p className="font-medium text-slate-200 truncate">{item.title}</p>
                    <p className="text-[10px] text-(--text-muted) capitalize">{item.language}</p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-medium shrink-0 ${
                      item.status?.toLowerCase() === "accepted"
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Heatmap Section */}
      <HeatMap activityMap={activityMap} />
    </div>
  );
};

export default DashBoard;
