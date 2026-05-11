import React, { useEffect, useState } from "react";

const HeatMap = () => {
  const [yearData, setYearData] = useState([]);

  const months = [
    "Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec",
  ];

  const today = new Date();
  const currentMonth = today.getMonth();
  const currentDate = today.getDate();

  /* Dummy API Call */
  useEffect(() => {
    const fetchHeatmap = async () => {
      // pretend backend response
      const apiData = months.map((month, monthIndex) => ({
        month,
        days: Array.from({ length: 35 }, (_, i) => ({
          id: `${monthIndex}-${i}`,
          day: i + 1,
          solved: 0, // default all zero
        })),
      }));

      setYearData(apiData);
    };

    fetchHeatmap();
  }, []);

  const getOpacity = (count) => {
    if (count === 0) return 0.08;
    if (count === 1) return 0.2;
    if (count === 2) return 0.35;
    if (count === 3) return 0.55;
    if (count === 4) return 0.75;
    return 1;
  };

  return (
    <div
      className="w-full rounded-3xl p-6 mt-8"
      style={{
        background: "linear-gradient(135deg,var(--bg-card1),var(--bg-card3))",
        border: "1px solid var(--base-border)",
        boxShadow: "0 15px 30px rgba(0,0,0,0.25)",
      }}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
        <div>
          <h1
            className="text-3xl font-bold"
            style={{ color: "var(--text-title)" }}
          >
            Yearly Study Consistency
          </h1>

          <p style={{ color: "var(--text-body)" }}>
            Full year coding activity heatmap
          </p>
        </div>

        <span
          className="text-sm font-semibold"
          style={{ color: "var(--text-muted)" }}
        >
          Jan 1 - Dec 31, {today.getFullYear()}
        </span>
      </div>

      {/* Scroll Months */}
      <div className="overflow-x-auto pb-3 no-scrollbar">
        <div className="flex gap-5 w-max">
          {yearData.map((monthData, monthIndex) => (
            <div
              key={monthIndex}
              className="min-w-62 rounded-2xl p-4"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {/* Month Header */}
              <div className="flex justify-between items-center mb-4">
                <h2
                  className="text-lg font-bold"
                  style={{ color: "var(--text-heading)" }}
                >
                  {monthData.month}
                </h2>

                <span
                  className="text-xs px-2 py-1 rounded-full"
                  style={{
                    background: "rgba(99,102,241,0.15)",
                    color: "var(--primary-color)",
                  }}
                >
                  {monthData.days.reduce(
                    (a, b) => a + b.solved,
                    0
                  )} solved
                </span>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-7 gap-2">
                {monthData.days.map((cell) => {
                  const isToday =
                    monthIndex === currentMonth &&
                    cell.day === currentDate;

                  return (
                    <div
                      key={cell.id}
                      title={
                        isToday
                          ? "Today"
                          : `${cell.solved} solved`
                      }
                      className="aspect-square rounded-lg cursor-pointer transition-all duration-300 flex items-center justify-center text-[10px] font-bold"
                      style={{
                        background: isToday
                          ? "#22c55e"
                          : `rgba(99,102,241,${getOpacity(
                              cell.solved
                            )})`,

                        color: "white",

                        border: isToday
                          ? "2px solid #4ade80"
                          : "1px solid rgba(255,255,255,0.05)",

                        boxShadow: isToday
                          ? "0 0 12px rgba(34,197,94,0.55)"
                          : "none",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform =
                          "scale(1.15)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform =
                          "scale(1)";
                      }}
                    >
                      {cell.day <= 31 ? cell.day : ""}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div
        className="flex justify-center items-center gap-2 mt-8 pt-5"
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <span
          className="text-xs font-semibold"
          style={{ color: "var(--text-muted)" }}
        >
          Less
        </span>

        {[0, 1, 2, 3, 4, 5].map((n) => (
          <div
            key={n}
            className="h-4 w-4 rounded-md"
            style={{
              background: `rgba(99,102,241,${getOpacity(n)})`,
            }}
          />
        ))}

        <span
          className="text-xs font-semibold"
          style={{ color: "var(--text-muted)" }}
        >
          More
        </span>

        <div className="h-4 w-4 rounded-md bg-green-500 ml-3" />

        <span
          className="text-xs font-semibold"
          style={{ color: "var(--text-muted)" }}
        >
          Today
        </span>
      </div>
    </div>
  );
};

export default HeatMap;