import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { User, Mail, Calendar, Shield, Trash2, LogOut, CheckCircle, Flame, BarChart3, AlertTriangle } from "lucide-react";
import axiosClint from "../utils/AxiosClint";
import { logoutUser } from "../AuthSlice";
import { useNavigate, Link } from "react-router";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const [profileData, setProfileData] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        const [profileRes, dashRes] = await Promise.allSettled([
          axiosClint.get("/user/profile"),
          axiosClint.get("/user/dashboard")
        ]);

        if (profileRes.status === "fulfilled") {
          setProfileData(profileRes.value.data);
        }
        if (dashRes.status === "fulfilled") {
          setDashboardData(dashRes.value.data);
        }
      } catch (err) {
        console.error("Profile fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  const handleDeleteAccount = async () => {
    try {
      setDeleting(true);
      await axiosClint.delete("/user/deleteProfile");
      dispatch(logoutUser());
      navigate("/signup");
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete account. Please try again.");
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  const initial = (user?.firstName || "U").charAt(0).toUpperCase();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header Profile Card */}
      <div className="p-6 rounded-2xl border border-(--base-border) bg-(--bg-card1) flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-3xl font-bold text-white shadow-lg shadow-orange-500/10">
            {initial}
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <h1 className="text-2xl font-bold text-white">
                {profileData?.firstName || user?.firstName} {profileData?.lastName || ""}
              </h1>
              <span className="px-2 py-0.5 rounded text-[11px] font-semibold uppercase bg-orange-500/10 text-orange-400 border border-orange-500/20">
                {profileData?.role || user?.role || "Coder"}
              </span>
            </div>

            <p className="text-xs text-slate-400 flex items-center gap-1.5 justify-center sm:justify-start">
              <Mail size={13} className="text-(--text-muted)" />
              {profileData?.emailId || user?.emailId}
            </p>

            {profileData?.createdAt && (
              <p className="text-xs text-(--text-muted) flex items-center gap-1.5 justify-center sm:justify-start">
                <Calendar size={13} />
                Joined {new Date(profileData.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
              </p>
            )}
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-(--base-border) bg-(--bg-card2) text-xs font-medium text-slate-300 hover:text-white hover:border-slate-600 transition"
        >
          <LogOut size={14} />
          Sign Out
        </button>
      </div>

      {/* Stats summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="p-4 rounded-xl border border-(--base-border) bg-(--bg-card1) text-center">
          <p className="text-xs text-(--text-muted)">Problems Solved</p>
          <h3 className="text-2xl font-bold text-white mt-1">
            {dashboardData?.stats?.solved ?? profileData?.problemSolved?.length ?? 0}
          </h3>
        </div>

        <div className="p-4 rounded-xl border border-(--base-border) bg-(--bg-card1) text-center">
          <p className="text-xs text-(--text-muted)">Current Streak</p>
          <h3 className="text-2xl font-bold text-orange-400 mt-1">
            {dashboardData?.stats?.streak ?? 1} Days
          </h3>
        </div>

        <div className="p-4 rounded-xl border border-(--base-border) bg-(--bg-card1) text-center">
          <p className="text-xs text-(--text-muted)">Accuracy Rate</p>
          <h3 className="text-2xl font-bold text-emerald-400 mt-1">
            {dashboardData?.stats?.accuracy ?? 0}%
          </h3>
        </div>
      </div>

      {/* Solved Problems / Badges list */}
      <div className="p-5 rounded-xl border border-(--base-border) bg-(--bg-card1) space-y-4">
        <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
          Solved Problems ({profileData?.problemSolved?.length || 0})
        </h2>

        {(!profileData?.problemSolved || profileData.problemSolved.length === 0) ? (
          <div className="py-8 text-center text-xs text-(--text-muted)">
            You haven't solved any problems yet.{" "}
            <Link to="/practice" className="text-orange-400 hover:underline">
              Explore Practice Problems
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {profileData.problemSolved.map((p, i) => (
              <div
                key={p._id || i}
                className="p-3 rounded-lg border border-(--base-border) bg-(--bg-card2)/30 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-emerald-400" />
                  <span className="font-medium text-slate-200">{p.title || "Coding Problem"}</span>
                </div>
                <Link
                  to={`/practice/${p._id || p}`}
                  className="text-orange-400 hover:underline text-[11px]"
                >
                  Review Code
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Account Settings & Danger Zone */}
      <div className="p-5 rounded-xl border border-red-950/40 bg-red-950/10 space-y-3">
        <h3 className="text-sm font-semibold text-red-400 flex items-center gap-2">
          <AlertTriangle size={15} />
          Danger Zone
        </h3>
        <p className="text-xs text-slate-400">
          Permanently delete your user account and all your associated submissions from CoffeeWithCode.
        </p>

        <button
          onClick={() => setShowDeleteModal(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-medium transition"
        >
          <Trash2 size={13} />
          Delete Account
        </button>
      </div>

      {/* Delete confirmation modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="max-w-md w-full rounded-2xl border border-(--base-border) bg-(--bg-card1) p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">Delete Profile</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Are you sure you want to delete your profile? This action is irreversible and will delete all submissions and records.
            </p>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-lg border border-(--base-border) text-xs text-slate-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                disabled={deleting}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-xs font-semibold text-white"
              >
                {deleting ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
