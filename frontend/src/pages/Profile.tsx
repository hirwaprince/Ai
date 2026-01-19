// src/pages/Profile.tsx

import { useState } from "react";
import {
  FaCamera,
  FaEdit,
  FaChartLine,
  FaTrophy,
  FaCalendarAlt,
  FaCheckCircle,
  FaStar,
  FaArrowUp,
  FaArrowDown,
} from "react-icons/fa";
import Layout from "../components/Layout";
import { useAuth } from "../App";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || "");

  const handleSave = () => {
    updateProfile({ name: editName });
    setIsEditing(false);
  };

  // Get user initials
  const getInitials = () => {
    if (user?.name) {
      return user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
    }
    return "U";
  };

  // Mock stats
  const stats = [
    { label: "Total Analyses", value: "127", icon: FaChartLine },
    { label: "Win Rate", value: "89%", icon: FaTrophy },
    { label: "Member Since", value: "Dec 2024", icon: FaCalendarAlt },
    { label: "Signals Followed", value: "43", icon: FaCheckCircle },
  ];

  const recentActivity = [
    { symbol: "BTCUSD", action: "Analyzed", result: "BUY", time: "2 hours ago", profit: "+5.2%" },
    { symbol: "EURUSD", action: "Analyzed", result: "SELL", time: "5 hours ago", profit: "+1.8%" },
    { symbol: "AAPL", action: "Analyzed", result: "BUY", time: "1 day ago", profit: "+3.1%" },
    { symbol: "XAUUSD", action: "Analyzed", result: "BUY", time: "2 days ago", profit: "-0.5%" },
    { symbol: "ETHUSD", action: "Analyzed", result: "SELL", time: "3 days ago", profit: "+2.4%" },
  ];

  const achievements = [
    { name: "First Analysis", description: "Complete your first AI analysis", earned: true },
    { name: "Winning Streak", description: "5 profitable trades in a row", earned: true },
    { name: "Market Master", description: "Analyze 100 different symbols", earned: true },
    { name: "Early Bird", description: "Trade during market open", earned: false },
    { name: "Diversified", description: "Trade across 5 different markets", earned: false },
  ];

  return (
    <Layout>
      {/* Header */}
      <header className="sticky top-0 z-30 bg-dark-900/80 backdrop-blur-xl border-b border-white/5">
        <div className="px-6 py-4">
          <h1 className="text-xl font-bold text-white">Profile</h1>
          <p className="text-sm text-gray-400">View and manage your profile</p>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* Profile Card */}
        <div className="card p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary-300 to-primary-500 flex items-center justify-center text-3xl font-bold text-dark-900">
                {getInitials()}
              </div>
              <button className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-dark-700 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-dark-600 transition-colors">
                <FaCamera className="text-sm" />
              </button>
            </div>

            {/* Info */}
            <div className="flex-1">
              {isEditing ? (
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="input text-xl font-bold py-2"
                    autoFocus
                  />
                  <button
                    onClick={handleSave}
                    className="btn-primary py-2 px-4"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="btn-secondary py-2 px-4"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-bold text-white">{user?.name}</h2>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <FaEdit />
                  </button>
                </div>
              )}
              <p className="text-gray-400 mt-1">{user?.email}</p>
              <div className="flex items-center gap-4 mt-3">
                <span className="px-3 py-1 rounded-full bg-primary-300/10 text-primary-300 text-sm font-medium">
                  Pro Member
                </span>
                <span className="text-sm text-gray-500">
                  ID: {user?.id?.slice(0, 8)}...
                </span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex gap-3">
              <button className="btn-secondary">
                Share Profile
              </button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="card p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-primary-300/10 flex items-center justify-center">
                  <stat.icon className="text-primary-300" />
                </div>
              </div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div className="card p-6">
            <h3 className="text-lg font-bold text-white mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((activity, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-xl bg-dark-700/30 hover:bg-dark-700/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      activity.result === "BUY" 
                        ? "bg-green-500/10 text-green-400" 
                        : "bg-red-500/10 text-red-400"
                    }`}>
                      {activity.result === "BUY" ? <FaArrowUp /> : <FaArrowDown />}
                    </div>
                    <div>
                      <p className="font-medium text-white">{activity.symbol}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-sm font-medium ${
                      activity.profit.startsWith("+") ? "text-green-400" : "text-red-400"
                    }`}>
                      {activity.profit}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="card p-6">
            <h3 className="text-lg font-bold text-white mb-4">Achievements</h3>
            <div className="space-y-3">
              {achievements.map((achievement, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                    achievement.earned 
                      ? "bg-dark-700/30" 
                      : "bg-dark-800/50 opacity-50"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    achievement.earned 
                      ? "bg-yellow-500/10 text-yellow-400" 
                      : "bg-gray-500/10 text-gray-500"
                  }`}>
                    <FaStar />
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium ${achievement.earned ? "text-white" : "text-gray-500"}`}>
                      {achievement.name}
                    </p>
                    <p className="text-xs text-gray-500">{achievement.description}</p>
                  </div>
                  {achievement.earned && (
                    <FaCheckCircle className="text-green-400" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Chart Placeholder */}
        <div className="card p-6">
          <h3 className="text-lg font-bold text-white mb-4">Performance Overview</h3>
          <div className="h-64 rounded-xl bg-dark-700/30 border border-white/5 flex items-center justify-center">
            <div className="text-center">
              <FaChartLine className="text-4xl text-gray-600 mx-auto mb-3" />
              <p className="text-gray-500">Performance chart coming soon</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}