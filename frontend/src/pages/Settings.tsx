// src/pages/Settings.tsx

import { useState } from "react";
import {
  FaUser,
  FaBell,
  FaPalette,
  FaShieldAlt,
  FaKey,
  FaChartLine,
  FaCreditCard,
  FaGlobe,
  FaToggleOn,
  FaToggleOff,
  FaMoon,
  FaSun,
  FaCheck,
  FaExclamationTriangle,
  FaTrash,
  FaPlus,
  FaSave,
} from "react-icons/fa";
import Layout from "../components/Layout";
import { useAuth, useTheme } from "../App";

// Types
interface SettingsSection {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export default function Settings() {
  const { user, updateProfile } = useAuth();
  const { theme, toggleTheme, isDark } = useTheme();
  
  const [activeSection, setActiveSection] = useState("account");
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    timezone: "UTC",
    language: "en",
  });

  const [notifications, setNotifications] = useState({
    emailSignals: true,
    emailNews: false,
    pushSignals: true,
    pushPriceAlerts: true,
    pushNews: false,
    signalSound: true,
  });

  const [tradingPrefs, setTradingPrefs] = useState({
    defaultRisk: "medium",
    autoStopLoss: true,
    stopLossPercent: 2,
    autoTakeProfit: true,
    takeProfitPercent: 5,
    confirmTrades: true,
  });

  const sections: SettingsSection[] = [
    { id: "account", label: "Account", icon: FaUser },
    { id: "notifications", label: "Notifications", icon: FaBell },
    { id: "trading", label: "Trading", icon: FaChartLine },
    { id: "appearance", label: "Appearance", icon: FaPalette },
    { id: "security", label: "Security", icon: FaShieldAlt },
    { id: "api", label: "API Keys", icon: FaKey },
    { id: "billing", label: "Billing", icon: FaCreditCard },
  ];

  const handleSave = async () => {
    setIsSaving(true);
    setSaveSuccess(false);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    updateProfile({ name: formData.name });
    setIsSaving(false);
    setSaveSuccess(true);
    
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  // Toggle component
  const Toggle = ({ 
    enabled, 
    onChange, 
    label,
    description,
  }: { 
    enabled: boolean; 
    onChange: () => void;
    label: string;
    description?: string;
  }) => (
    <div className="flex items-center justify-between py-4 border-b border-white/5 last:border-0">
      <div>
        <p className="font-medium text-white">{label}</p>
        {description && (
          <p className="text-sm text-text-muted mt-0.5">{description}</p>
        )}
      </div>
      <button
        onClick={onChange}
        className={`relative w-12 h-6 rounded-full transition-colors ${
          enabled ? "bg-primary-400" : "bg-dark-600"
        }`}
      >
        <span
          className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
            enabled ? "left-7" : "left-1"
          }`}
        />
      </button>
    </div>
  );

  // Section Card component
  const SectionCard = ({ 
    title, 
    description, 
    children 
  }: { 
    title: string;
    description?: string;
    children: React.ReactNode;
  }) => (
    <div className="card p-6 mb-6">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-white">{title}</h3>
        {description && (
          <p className="text-sm text-text-muted mt-1">{description}</p>
        )}
      </div>
      {children}
    </div>
  );

  // Render sections
  const renderSection = () => {
    switch (activeSection) {
      case "account":
        return (
          <>
            <SectionCard 
              title="Profile Information" 
              description="Update your personal details"
            >
              <div className="space-y-4">
                {/* Avatar */}
                <div className="flex items-center gap-4 pb-4 border-b border-white/5">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-300 to-primary-500 flex items-center justify-center text-2xl font-bold text-dark-900">
                    {formData.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <button className="btn-secondary text-sm py-2 px-4">
                      Upload Photo
                    </button>
                    <p className="text-xs text-text-dark mt-2">
                      JPG, PNG or GIF. Max 2MB.
                    </p>
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input"
                  />
                </div>

                {/* Timezone */}
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-2">
                    Timezone
                  </label>
                  <select
                    value={formData.timezone}
                    onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                    className="input"
                  >
                    <option value="UTC">UTC</option>
                    <option value="EST">Eastern Time (EST)</option>
                    <option value="PST">Pacific Time (PST)</option>
                    <option value="GMT">GMT</option>
                    <option value="CET">Central European (CET)</option>
                  </select>
                </div>

                {/* Language */}
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-2">
                    Language
                  </label>
                  <select
                    value={formData.language}
                    onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                    className="input"
                  >
                    <option value="en">English</option>
                    <option value="es">Español</option>
                    <option value="fr">Français</option>
                    <option value="de">Deutsch</option>
                    <option value="zh">中文</option>
                  </select>
                </div>
              </div>
            </SectionCard>

            {/* Danger Zone */}
            <SectionCard title="Danger Zone" description="Irreversible actions">
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-red-400">Delete Account</p>
                    <p className="text-sm text-text-muted mt-1">
                      Permanently delete your account and all data
                    </p>
                  </div>
                  <button className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-400 rounded-xl text-sm font-medium transition-colors">
                    <FaTrash className="inline mr-2" />
                    Delete
                  </button>
                </div>
              </div>
            </SectionCard>
          </>
        );

      case "notifications":
        return (
          <>
            <SectionCard 
              title="Email Notifications" 
              description="Configure which emails you receive"
            >
              <Toggle
                enabled={notifications.emailSignals}
                onChange={() => setNotifications({ ...notifications, emailSignals: !notifications.emailSignals })}
                label="Trading Signals"
                description="Get notified when new signals are generated"
              />
              <Toggle
                enabled={notifications.emailNews}
                onChange={() => setNotifications({ ...notifications, emailNews: !notifications.emailNews })}
                label="Market News"
                description="Daily market updates and analysis"
              />
            </SectionCard>

            <SectionCard 
              title="Push Notifications" 
              description="Real-time alerts on your device"
            >
              <Toggle
                enabled={notifications.pushSignals}
                onChange={() => setNotifications({ ...notifications, pushSignals: !notifications.pushSignals })}
                label="Signal Alerts"
                description="Instant push for buy/sell signals"
              />
              <Toggle
                enabled={notifications.pushPriceAlerts}
                onChange={() => setNotifications({ ...notifications, pushPriceAlerts: !notifications.pushPriceAlerts })}
                label="Price Alerts"
                description="When watched assets hit target prices"
              />
              <Toggle
                enabled={notifications.pushNews}
                onChange={() => setNotifications({ ...notifications, pushNews: !notifications.pushNews })}
                label="Breaking News"
                description="Important market-moving events"
              />
            </SectionCard>

            <SectionCard 
              title="Sound & Vibration" 
              description="Audio alerts"
            >
              <Toggle
                enabled={notifications.signalSound}
                onChange={() => setNotifications({ ...notifications, signalSound: !notifications.signalSound })}
                label="Signal Sound"
                description="Play sound when new signal arrives"
              />
            </SectionCard>
          </>
        );

      case "trading":
        return (
          <>
            <SectionCard 
              title="Risk Management" 
              description="Configure your risk preferences"
            >
              {/* Risk Level */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-text-muted mb-3">
                  Default Risk Level
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {["low", "medium", "high"].map((level) => (
                    <button
                      key={level}
                      onClick={() => setTradingPrefs({ ...tradingPrefs, defaultRisk: level })}
                      className={`p-4 rounded-xl border transition-all capitalize ${
                        tradingPrefs.defaultRisk === level
                          ? "border-primary-300 bg-primary-300/10 text-primary-300"
                          : "border-white/10 bg-dark-700/30 text-text-muted hover:border-white/20"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stop Loss */}
              <Toggle
                enabled={tradingPrefs.autoStopLoss}
                onChange={() => setTradingPrefs({ ...tradingPrefs, autoStopLoss: !tradingPrefs.autoStopLoss })}
                label="Auto Stop-Loss"
                description="Automatically set stop-loss on signals"
              />
              {tradingPrefs.autoStopLoss && (
                <div className="pl-4 pb-4 border-b border-white/5">
                  <label className="block text-sm text-text-muted mb-2">
                    Stop-Loss Percentage
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={tradingPrefs.stopLossPercent}
                      onChange={(e) => setTradingPrefs({ ...tradingPrefs, stopLossPercent: Number(e.target.value) })}
                      className="flex-1 accent-primary-300"
                    />
                    <span className="w-12 text-center font-medium text-primary-300">
                      {tradingPrefs.stopLossPercent}%
                    </span>
                  </div>
                </div>
              )}

              {/* Take Profit */}
              <Toggle
                enabled={tradingPrefs.autoTakeProfit}
                onChange={() => setTradingPrefs({ ...tradingPrefs, autoTakeProfit: !tradingPrefs.autoTakeProfit })}
                label="Auto Take-Profit"
                description="Automatically set take-profit targets"
              />
              {tradingPrefs.autoTakeProfit && (
                <div className="pl-4 pb-4 border-b border-white/5">
                  <label className="block text-sm text-text-muted mb-2">
                    Take-Profit Percentage
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min="1"
                      max="20"
                      value={tradingPrefs.takeProfitPercent}
                      onChange={(e) => setTradingPrefs({ ...tradingPrefs, takeProfitPercent: Number(e.target.value) })}
                      className="flex-1 accent-primary-300"
                    />
                    <span className="w-12 text-center font-medium text-primary-300">
                      {tradingPrefs.takeProfitPercent}%
                    </span>
                  </div>
                </div>
              )}

              {/* Confirm Trades */}
              <Toggle
                enabled={tradingPrefs.confirmTrades}
                onChange={() => setTradingPrefs({ ...tradingPrefs, confirmTrades: !tradingPrefs.confirmTrades })}
                label="Confirm Trades"
                description="Show confirmation before executing trades"
              />
            </SectionCard>

            <SectionCard 
              title="Default Watchlist" 
              description="Your favorite trading pairs"
            >
              <div className="flex flex-wrap gap-2">
                {["BTCUSD", "EURUSD", "AAPL", "XAUUSD", "ETHUSD"].map((pair) => (
                  <span
                    key={pair}
                    className="px-3 py-1.5 bg-dark-700/50 border border-white/10 rounded-lg text-sm text-white"
                  >
                    {pair}
                  </span>
                ))}
                <button className="px-3 py-1.5 border border-dashed border-white/20 rounded-lg text-sm text-text-muted hover:border-primary-300/50 hover:text-primary-300 transition-colors">
                  <FaPlus className="inline mr-1" />
                  Add
                </button>
              </div>
            </SectionCard>
          </>
        );

      case "appearance":
        return (
          <SectionCard 
            title="Theme & Display" 
            description="Customize how IntelliTrade looks"
          >
            {/* Theme Toggle */}
            <div className="flex items-center justify-between py-4 border-b border-white/5">
              <div>
                <p className="font-medium text-white">Theme</p>
                <p className="text-sm text-text-muted mt-0.5">
                  Choose between dark and light mode
                </p>
              </div>
              <div className="flex items-center gap-2 p-1 bg-dark-700/50 rounded-xl">
                <button
                  onClick={() => !isDark && toggleTheme()}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    isDark ? "bg-dark-600 text-white" : "text-text-muted"
                  }`}
                >
                  <FaMoon />
                  <span className="text-sm">Dark</span>
                </button>
                <button
                  onClick={() => isDark && toggleTheme()}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    !isDark ? "bg-white text-dark-900" : "text-text-muted"
                  }`}
                >
                  <FaSun />
                  <span className="text-sm">Light</span>
                </button>
              </div>
            </div>

            {/* Chart Theme */}
            <div className="py-4 border-b border-white/5">
              <p className="font-medium text-white mb-3">Chart Color Scheme</p>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { name: "Default", colors: ["#79DAD3", "#EF4444"] },
                  { name: "Classic", colors: ["#22C55E", "#EF4444"] },
                  { name: "Neon", colors: ["#00FF88", "#FF0080"] },
                  { name: "Subtle", colors: ["#60A5FA", "#FB923C"] },
                ].map((scheme) => (
                  <button
                    key={scheme.name}
                    className="p-3 rounded-xl border border-white/10 hover:border-primary-300/30 transition-colors"
                  >
                    <div className="flex gap-1 mb-2">
                      {scheme.colors.map((color, i) => (
                        <div
                          key={i}
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-text-muted">{scheme.name}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Compact Mode */}
            <Toggle
              enabled={false}
              onChange={() => {}}
              label="Compact Mode"
              description="Reduce spacing for more data on screen"
            />
          </SectionCard>
        );

      case "security":
        return (
          <>
            <SectionCard 
              title="Password" 
              description="Keep your account secure"
            >
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-2">
                    Current Password
                  </label>
                  <input type="password" className="input" placeholder="••••••••" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-2">
                    New Password
                  </label>
                  <input type="password" className="input" placeholder="••••••••" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-2">
                    Confirm New Password
                  </label>
                  <input type="password" className="input" placeholder="••••••••" />
                </div>
                <button className="btn-secondary">Update Password</button>
              </div>
            </SectionCard>

            <SectionCard 
              title="Two-Factor Authentication" 
              description="Add an extra layer of security"
            >
              <div className="flex items-center justify-between p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                <div className="flex items-center gap-3">
                  <FaExclamationTriangle className="text-yellow-400" />
                  <div>
                    <p className="font-medium text-yellow-400">2FA Not Enabled</p>
                    <p className="text-sm text-text-muted">
                      Protect your account with 2FA
                    </p>
                  </div>
                </div>
                <button className="btn-primary text-sm py-2 px-4">
                  Enable 2FA
                </button>
              </div>
            </SectionCard>

            <SectionCard 
              title="Active Sessions" 
              description="Manage your logged in devices"
            >
              <div className="space-y-3">
                {[
                  { device: "Chrome on MacOS", location: "New York, US", current: true },
                  { device: "Safari on iPhone", location: "New York, US", current: false },
                ].map((session, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 rounded-xl bg-dark-700/30 border border-white/5"
                  >
                    <div>
                      <p className="font-medium text-white">
                        {session.device}
                        {session.current && (
                          <span className="ml-2 text-xs px-2 py-0.5 bg-primary-300/20 text-primary-300 rounded-full">
                            Current
                          </span>
                        )}
                      </p>
                      <p className="text-sm text-text-muted">{session.location}</p>
                    </div>
                    {!session.current && (
                      <button className="text-sm text-red-400 hover:underline">
                        Revoke
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </SectionCard>
          </>
        );

      case "api":
        return (
          <SectionCard 
            title="API Keys" 
            description="Connect your exchange accounts"
          >
            <div className="space-y-4">
              {/* Existing Keys */}
              <div className="p-4 rounded-xl bg-dark-700/30 border border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                      <span className="text-lg">🔗</span>
                    </div>
                    <div>
                      <p className="font-medium text-white">Binance</p>
                      <p className="text-xs text-text-muted">Connected • Read Only</p>
                    </div>
                  </div>
                  <button className="text-sm text-red-400 hover:underline">
                    Disconnect
                  </button>
                </div>
              </div>

              {/* Add New */}
              <button className="w-full p-4 rounded-xl border border-dashed border-white/20 text-text-muted hover:border-primary-300/50 hover:text-primary-300 transition-colors">
                <FaPlus className="inline mr-2" />
                Connect Exchange
              </button>

              <p className="text-xs text-text-dark">
                We only request read-only access. Your funds are always safe.
              </p>
            </div>
          </SectionCard>
        );

      case "billing":
        return (
          <>
            <SectionCard 
              title="Current Plan" 
              description="Manage your subscription"
            >
              <div className="p-4 rounded-xl bg-gradient-to-br from-primary-300/20 to-primary-500/10 border border-primary-300/30">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-primary-300 font-medium">PRO PLAN</p>
                    <p className="text-2xl font-bold text-white mt-1">$29/month</p>
                    <p className="text-sm text-text-muted mt-1">Renews on Jan 15, 2025</p>
                  </div>
                  <button className="btn-secondary text-sm">
                    Manage Plan
                  </button>
                </div>
              </div>
            </SectionCard>

            <SectionCard 
              title="Payment Method" 
              description="Update your billing information"
            >
              <div className="p-4 rounded-xl bg-dark-700/30 border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-8 rounded bg-gradient-to-r from-blue-600 to-blue-400 flex items-center justify-center text-white text-xs font-bold">
                    VISA
                  </div>
                  <div>
                    <p className="font-medium text-white">•••• •••• •••• 4242</p>
                    <p className="text-xs text-text-muted">Expires 12/25</p>
                  </div>
                </div>
                <button className="text-sm text-primary-300 hover:underline">
                  Update
                </button>
              </div>
            </SectionCard>

            <SectionCard 
              title="Billing History" 
              description="Download past invoices"
            >
              <div className="space-y-2">
                {[
                  { date: "Dec 15, 2024", amount: "$29.00", status: "Paid" },
                  { date: "Nov 15, 2024", amount: "$29.00", status: "Paid" },
                  { date: "Oct 15, 2024", amount: "$29.00", status: "Paid" },
                ].map((invoice, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-dark-700/30 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-text-muted">{invoice.date}</span>
                      <span className="text-white font-medium">{invoice.amount}</span>
                      <span className="text-xs px-2 py-0.5 bg-green-500/20 text-green-400 rounded-full">
                        {invoice.status}
                      </span>
                    </div>
                    <button className="text-sm text-primary-300 hover:underline">
                      Download
                    </button>
                  </div>
                ))}
              </div>
            </SectionCard>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <Layout>
      {/* Header */}
      <header className="sticky top-0 z-30 bg-dark-900/80 backdrop-blur-xl border-b border-white/5">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white">Settings</h1>
              <p className="text-sm text-gray-400">
                Manage your account and preferences
              </p>
            </div>

            {/* Save Button */}
            <button
              onClick={handleSave}
              disabled={isSaving}
              className={`btn-primary px-6 ${saveSuccess ? "!bg-green-500" : ""}`}
            >
              {isSaving ? (
                <div className="w-5 h-5 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin" />
              ) : saveSuccess ? (
                <>
                  <FaCheck />
                  <span>Saved!</span>
                </>
              ) : (
                <>
                  <FaSave />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="p-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Navigation */}
          <nav className="lg:w-64 flex-shrink-0">
            <div className="card p-2 lg:sticky lg:top-24">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                    activeSection === section.id
                      ? "bg-primary-300/10 text-primary-300"
                      : "text-text-muted hover:text-white hover:bg-dark-700/50"
                  }`}
                >
                  <section.icon className="text-lg" />
                  <span className="font-medium">{section.label}</span>
                </button>
              ))}
            </div>
          </nav>

          {/* Content */}
          <div className="flex-1 max-w-3xl">
            {renderSection()}
          </div>
        </div>
      </div>
    </Layout>
  );
}