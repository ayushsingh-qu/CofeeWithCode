import React from "react";
import { useState } from "react";
import {Flame,ArrowRight,Trophy,BookOpen,Clock3,Target,Sparkles,Code2} from "lucide-react";
import StatsCard from "../components/StatsCard";
import NavList from "../components/NavList";
import Footer from "./Footer";
import CourseCard from "../components/CourseCard";
import Todo from "../components/Todo";
import { NavLink } from "react-router";

const HeroSection = () => {
  return (
    <div
      className="relative overflow-hidden rounded-3xl shadow-2xl p-6 md:p-8 "
      style={{ background: "var(--bg-card)" }}>

      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-(--primary-color)/10 text-(--primary-color) text-sm mb-4">
          <Sparkles size={16} />
          Daily Coding Growth
        </div>

        <h1 className="text-3xl md:text-5xl font-bold text-(--text-title) leading-tight">
          Learn. Code. <br />
          <span className="text-(--primary-color)">Dominate DSA.</span>
        </h1>

        <p className="text-(--text-body) mt-4 max-w-2xl">
          Practice curated coding problems, track progress, and improve
          consistency with daily challenges.
        </p>

        <div className="flex gap-3 mt-6 flex-wrap">
          <NavLink to={'/practice'}>
           <button className="px-5 py-3 rounded-xl bg-(--primary-color) cursor-pointer text-black font-semibold hover:scale-105 transition">
            Start Solving
          </button>
          </NavLink>
          
        <NavLink to={'/learn'}>
         <button className="px-5 py-3 rounded-xl border border-(--base-border) text-(--text-heading) cursor-pointer hover:border-(--primary-color) transition">
            Explore Courses
          </button>
        </NavLink>
          
        </div>
      </div>
    </div>
  );
};


const ProblemOfTheDay = () => {

  return (
    <div
      className="rounded-2xl shadow-2xl p-5 flex items-center justify-between gap-4"
      style={{ background: "var(--bg-card)" }}>
      <div>
        <p className="text-sm text-(--text-muted)">Problem of the Day</p>
        <h2 className="text-xl font-bold text-(--text-title)">
          Two Sum Variant
        </h2>
        <p className="text-sm text-(--text-body) mt-1">
          Arrays • Hashing • Easy
        </p>
      </div>

      <button className="px-4 py-2 rounded-xl bg-orange-500/10 text-orange-400 hover:bg-orange-500/20 transition flex items-center gap-2">
        Solve
        <ArrowRight size={18} />
      </button>
    </div>
  );
};


const RecentQuestion = () => {
  const data = [
    "Binary Search Basics",
    "Reverse Linked List",
    "Valid Parentheses",
  ];

  return (
    <div
      className="rounded-2xl shadow-2xl p-5 h-full"
      style={{ background: "var(--bg-card)" }}
    >
      <h2 className="text-xl font-semibold text-(--text-title) border-l-4 border-(--primary-color) pl-4 mb-5">
        Recent Questions
      </h2>

      <div className="space-y-3">
        {data.map((item, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-xl px-4 py-3 bg-white/3 hover:bg-white/5 transition"
          >
            <span className="text-(--text-body)">{item}</span>
            <ArrowRight size={16} className="text-(--text-muted)" />
          </div>
        ))}
      </div>
    </div>
  );
};


const Explore = () => {
  return (
    <div
      className="rounded-2xl shadow-2xl p-5"
      style={{ background: "var(--bg-card)" }}
    >
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-2xl font-semibold text-(--text-title)">
          Featured Courses
        </h2>

        <button className="text-(--primary-color) text-sm hover:underline">
          View All
        </button>
      </div>

      <div className="flex gap-5 overflow-x-auto no-scrollbar pb-2">
        <CourseCard />
      </div>
    </div>
  );
};

/* ---------- HOME ---------- */
const Homepage = () => {
  const dashboardCards = [
  {
    icon: Code2,
    title: "Problems Solved",
    value: "248",
    subtitle: "Solved across all topics",
    trend: "+12 this week",
  },
  {
    icon: Trophy,
    title: "Contest Rating",
    value: "1,842",
    subtitle: "Global rank improving",
    trend: "+95 pts",
  },
  {
    icon: Clock3,
    title: "Study Time",
    value: "36 hrs",
    subtitle: "Coding practice this month",
    trend: "+6 hrs",
  },
  {
    icon: Flame,
    title: "Daily Streak",
    value: "27 Days",
    subtitle: "Keep consistency alive",
    trend: "🔥 Active",
  },
];

  return (
    <div className="px-4 md:px-6 py-6 space-y-6">
      <ProblemOfTheDay />
      <HeroSection />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {dashboardCards.map((card, index) => (
          <StatsCard
            key={index}
            icon={card.icon}
            title={card.title}
            value={card.value}
            subtitle={card.subtitle}
            trend={card.trend}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentQuestion />
        <Todo />
      </div>

      <Explore />

    </div>
  );
};

export default Homepage;