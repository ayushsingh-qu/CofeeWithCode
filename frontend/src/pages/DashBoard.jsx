import React, { useEffect, useState } from "react";
import { Trophy, Flame, CheckCircle, Clock, BarChart3 } from "lucide-react";
import HeatMap from "../components/HeatMap";


const fetchDashboardData = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        stats: {
          solved: 120,
          easy: 60,
          medium: 45,
          hard: 15,
          streak: 7,
          accuracy: 68,
          submissions: 210,
        },
        recent: [
          { title: "Two Sum", status: "Accepted" },
          { title: "Binary Tree", status: "Wrong" },
          { title: "Sliding Window", status: "Accepted" },
        ],
        topics: [
          { name: "Arrays", progress: 80 },
          { name: "DP", progress: 40 },
          { name: "Graphs", progress: 20 },
        ],
        recommended: [
          "Longest Substring Without Repeating",
          "Knapsack Problem",
        ],
      });
    }, 800);
  });
};

const Card = ({ icon: Icon, title, value, sub }) => (
  <div className=" hover:bg-(--bg-card3)/50 p-4 rounded-2xl shadow hover:shadow-md transition flex justify-between items-center"
  style={{ background: "var(--bg-card)" }}>
    <div>
      <p className="text-sm text-(--text-muted)">{title}</p>
      <h2 className="text-xl text-(--primary-color) font-semibold">{value}</h2>
      {sub && <p className="text-xs text-(--text-muted)">{sub}</p>}
    </div>
    <div className="bg-(--bg-card2) p-2 rounded-xl text-(--primary-color)">
      <Icon className="w-5 h-5" />
    </div>
  </div>
);

const ProgressBar = ({ label, value }) => (
  <div>
  <div className="mb-4 ">
    <div className="flex justify-between text-sm mb-1">
      <span>{label}</span>
      <span>{value}%</span>
    </div>
    <div className="w-full bg-(--base-border) rounded-full h-4">
      <div
        className="bg-(--primary-color) h-4 rounded-full"
        style={{ width: `${value}%` }}
      ></div>
    </div>
  </div>
  </div>
 
);


const DashBoard = ()=> {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchDashboardData().then(setData);
  }, []);

  if (!data) return <p className="p-6">Loading dashboard...</p>;

  return (
    <div className="p-6 backdrop-blur-2xl min-h-screen">
      <h1 className="text-2xl font-bold mb-6 px-4 border-l-4 border-(--primary-color)">Coding Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card icon={CheckCircle} title="Solved" value={data.stats.solved} sub={`Easy ${data.stats.easy} / Medium ${data.stats.medium} / Hard ${data.stats.hard}`} />
        <Card icon={Flame} title="Streak" value={`${data.stats.streak} days`} />
        <Card icon={BarChart3} title="Accuracy" value={`${data.stats.accuracy}%`} />
        <Card icon={Clock} title="Submissions" value={data.stats.submissions} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <div className="bg-(--bg-card3) p-4 rounded-2xl shadow">
          <h2 className="font-semibold text-xl mb-3 text-(--text-main)">Recent Activity</h2>
          {data.recent.map((item, i) => (
            <div key={i} className="flex justify-between text-lg py-2 bg-(--bg-card2) my-4 px-4 rounded-lg border border-(--base-border)">
              <span>{item.title}</span>
              <span className={item.status === "Accepted" ? "text-green-500" : "text-red-500"}>
                {item.status}
              </span>
            </div>
          ))}
        </div>

      <div className="bg-(--bg-card3) p-4 rounded-2xl shadow   ">
        <h2 className="font-semibold mb-3 text-xl text-(--text-main)">Topic Progress</h2>
        {data.topics.map((t, i) => (
          <ProgressBar key={i} label={t.name} value={t.progress} />
        ))}
      </div>
      </div>

      <div>
        <HeatMap/>
      </div>
    </div>
  );
}


export default DashBoard
