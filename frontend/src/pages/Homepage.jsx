import React, { useEffect, useState } from "react";
import { Flame, ArrowRight, Trophy, BookOpen, Clock3, Target, Sparkles, Code2, CheckCircle2 } from "lucide-react";
import StatsCard from "../components/StatsCard";
import CourseCard from "../components/CourseCard";
import Todo from "../components/Todo";
import { Link, NavLink } from "react-router";
import axiosClint from "../utils/AxiosClint";

const HeroSection = () => {
  return (
    <div className="rounded-2xl p-6 md:p-8 border border-(--base-border) bg-gradient-to-br from-[#141926] via-[#10141f] to-[#0d1017]">
      <div className="max-w-2xl space-y-4">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-orange-500/10 text-orange-400 text-xs font-medium border border-orange-500/20">
          <Sparkles size={13} />
          Focus & Consistency
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
          Level up your DSA intuition, <br />
          <span className="text-orange-500">one problem at a time.</span>
        </h1>

        <p className="text-xs sm:text-sm text-(--text-body) leading-relaxed">
          Master algorithms, analyze past submissions, review structured notes, and maintain your streak with lightweight daily practice.
        </p>

        <div className="flex gap-3 pt-2 flex-wrap">
          <NavLink to="/practice">
            <button className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-medium text-xs transition flex items-center gap-1.5 shadow-sm">
              <Code2 size={15} />
              Start Solving
            </button>
          </NavLink>

          <NavLink to="/learn">
            <button className="px-4 py-2 rounded-lg border border-(--base-border) bg-(--bg-card1) text-slate-300 hover:text-white hover:border-slate-700 font-medium text-xs transition flex items-center gap-1.5">
              <BookOpen size={15} />
              Study Guides
            </button>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

const ProblemOfTheDay = ({ problem }) => {
  if (!problem) return null;

  return (
    <div className="rounded-xl p-4 border border-(--base-border) bg-(--bg-card1) flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-orange-400">
            Problem of the Day
          </span>
          <span className="text-[11px] px-2 py-0.2 rounded font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 capitalize">
            {problem.difficulty || "Easy"}
          </span>
        </div>

        <h2 className="text-base font-bold text-white mt-1">
          {problem.title}
        </h2>
        <p className="text-xs text-(--text-muted) mt-0.5">
          Tags: {Array.isArray(problem.tags) ? problem.tags.join(" • ") : problem.tags || "Array"}
        </p>
      </div>

      <Link to={`/practice/${problem._id}`} className="shrink-0">
        <button className="px-3.5 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-medium transition flex items-center gap-1.5">
          Solve Problem
          <ArrowRight size={14} />
        </button>
      </Link>
    </div>
  );
};

const RecentQuestion = ({ questions = [] }) => {
  return (
    <div className="rounded-xl p-5 border border-(--base-border) bg-(--bg-card1) flex flex-col justify-between h-full space-y-3">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
            Curated Challenges
          </h3>
          <p className="text-xs text-(--text-muted)">Jump right back into problem solving</p>
        </div>
        <Link to="/practice" className="text-xs text-orange-400 hover:underline">
          View all
        </Link>
      </div>

      <div className="space-y-1.5">
        {questions.slice(0, 4).map((item) => (
          <Link
            key={item._id}
            to={`/practice/${item._id}`}
            className="flex items-center justify-between p-2.5 rounded-lg border border-(--base-border) bg-(--bg-card2)/40 hover:border-slate-700 transition text-xs group"
          >
            <div className="truncate pr-2">
              <span className="text-slate-200 group-hover:text-orange-400 transition font-medium block truncate">
                {item.title}
              </span>
              <span className="text-[10px] text-(--text-muted) capitalize">
                {item.difficulty} • {item.tags}
              </span>
            </div>
            <ArrowRight size={14} className="text-(--text-muted) group-hover:text-orange-400 group-hover:translate-x-0.5 transition shrink-0" />
          </Link>
        ))}
      </div>
    </div>
  );
};

const Homepage = () => {
  const [allProblems, setAllProblems] = useState([]);
  const [dashboardStats, setDashboardStats] = useState(null);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [probRes, dashRes] = await Promise.allSettled([
          axiosClint.get("/problem/allProblem"),
          axiosClint.get("/user/dashboard")
        ]);

        if (probRes.status === "fulfilled" && Array.isArray(probRes.value.data)) {
          setAllProblems(probRes.value.data);
        }
        if (dashRes.status === "fulfilled") {
          setDashboardStats(dashRes.value.data?.stats);
        }
      } catch (err) {
        console.error("Home data error:", err);
      }
    };

    fetchHomeData();
  }, []);

  const potd = allProblems[0] || {
    _id: "demo",
    title: "Two Sum",
    difficulty: "easy",
    tags: "array"
  };

  const cards = [
    {
      icon: Code2,
      title: "Problems Solved",
      value: String(dashboardStats?.solved ?? allProblems.length > 0 ? "0" : "0"),
      subtitle: `${dashboardStats?.solved || 0} completed so far`,
      trend: "Tracked",
    },
    {
      icon: Flame,
      title: "Daily Streak",
      value: `${dashboardStats?.streak || 1} Days`,
      subtitle: "Consistency streak",
      trend: "🔥 Active",
    },
    {
      icon: Target,
      title: "Accuracy",
      value: `${dashboardStats?.accuracy || 0}%`,
      subtitle: "Accepted rate",
      trend: "Optimal",
    },
    {
      icon: Trophy,
      title: "Total Submissions",
      value: String(dashboardStats?.submissions || 0),
      subtitle: "Recorded attempts",
      trend: "Logged",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <ProblemOfTheDay problem={potd} />
      <HeroSection />

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {cards.map((card, idx) => (
          <StatsCard
            key={idx}
            icon={card.icon}
            title={card.title}
            value={card.value}
            subtitle={card.subtitle}
            trend={card.trend}
          />
        ))}
      </div>

      {/* Two Column Grid: Recent Questions & Daily Todo */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentQuestion questions={allProblems} />
        <Todo />
      </div>

      {/* Courses / Guides */}
      <div className="p-5 rounded-xl border border-(--base-border) bg-(--bg-card1) space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Featured Learning Tracks
            </h3>
            <p className="text-xs text-(--text-muted)">Master core algorithms with structured paths</p>
          </div>
          <Link to="/learn" className="text-xs text-orange-400 hover:underline">
            View All Guides
          </Link>
        </div>

        <CourseCard />
      </div>
    </div>
  );
};

export default Homepage;