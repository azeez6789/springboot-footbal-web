
import React, { useState } from "react";
import {
  User,
  Shield,
  Bell,
  Settings,
  Globe,
  Lock,
  Mail,
  Phone,
  Save,
  ArrowLeft,
  Eye,
  EyeOff,
  Check,
  Menu,
  X,
  Monitor,
  Database,
  UserCog,
  SlidersHorizontal,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import AdminLayout from "../../component/userDashboard/AdminLayout1";
import StarryBackground from '../../../function-01/component/StarryBackground';

import Logo from "../../assets/opt3.png";

export default function SettingsPage({ role = "user" }) {
  const navigate = useNavigate();

  const isAdmin = role === "admin";

  const [activeTab, setActiveTab] = useState("profile");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
    universityId: "",
  });

  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    matchUpdates: true,
    eventNotifications: true,
    tournamentNotifications: true,
  });

  const [preferences, setPreferences] = useState({
    theme: "Dark",
    language: "English",
  });

  const [systemSettings, setSystemSettings] = useState({
    registration: true,
    maintenance: false,
    emailService: true,
    publicDashboard: true,
  });

  const tabs = [
    {
      id: "profile",
      label: isAdmin ? "Admin Profile" : "Profile Settings",
      icon: User,
    },
    {
      id: "security",
      label: "Security",
      icon: Shield,
    },
    {
      id: "notifications",
      label: "Notifications",
      icon: Bell,
    },
    ...(isAdmin
      ? [
          {
            id: "system",
            label: "System Settings",
            icon: Monitor,
          },
        ]
      : []),
    {
      id: "preferences",
      label: "Preferences",
      icon: SlidersHorizontal,
    },
  ];

  const handleProfileChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSecurityChange = (e) => {
    setSecurity({
      ...security,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    if (
      activeTab === "security" &&
      security.newPassword !== security.confirmPassword
    ) {
      alert("New password and confirm password do not match.");
      return;
    }

    // UI demonstration only.
    // Connect this function to your backend API to save permanently.
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  const InputField = ({
    label,
    name,
    value,
    onChange,
    placeholder,
    type = "text",
    icon: Icon,
  }) => (
    <div className="space-y-2">
      <label className="text-sm font-medium text-white/80">
        {label}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-green-400"
          />
        )}

        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full ${
            Icon ? "pl-12" : "px-4"
          } pr-4 py-3 rounded-xl bg-transparent border border-green-500/60 text-white placeholder-white/40 outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition`}
        />
      </div>
    </div>
  );

  const Toggle = ({ label, description, checked, onChange }) => (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-green-500/20 last:border-0">
      <div>
        <h4 className="text-white font-medium">{label}</h4>
        <p className="text-sm text-white/50 mt-1">{description}</p>
      </div>

      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`w-12 h-6 rounded-full relative transition ${
          checked ? "bg-green-500" : "bg-white/20"
        }`}
        aria-label={`Toggle ${label}`}
      >
        <span
          className={`absolute top-1 w-4 h-4 bg-white rounded-full transition ${
            checked ? "left-7" : "left-1"
          }`}
        />
      </button>
    </div>
  );

  const SectionTitle = ({ title, description, icon: Icon }) => (
    <div className="flex items-center gap-3 mb-7">
      <div className="p-3 rounded-xl border border-green-500/60 text-green-400">
        <Icon size={23} />
      </div>

      <div>
        <h2 className="text-xl font-bold text-white">{title}</h2>
        <p className="text-sm text-white/50 mt-1">{description}</p>
      </div>
    </div>
  );

  return (
        <AdminLayout>
    <div className="min-h-screen bg-transparent text-white overflow-hidden relative">
      {/* BACKGROUND */}
      <StarryBackground />

      {/* BACKGROUND GLOW */}
      <div className="absolute w-[500px] h-[500px] bg-blue-500/20 blur-[140px] rounded-full top-[-120px] left-[-120px] pointer-events-none" />

      <div className="absolute w-[500px] h-[500px] bg-green-400/20 blur-[160px] rounded-full bottom-[-120px] right-[-120px] pointer-events-none" />

      <div className="relative z-10">

        {/* HEADER */}
        <header className="sticky top-0 z-50 bg-transparent backdrop-blur-sm border-b border-green-500">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-between items-center py-4">

              {/* LOGO */}
              <div className="flex items-center gap-3">
                <img
                  src={Logo}
                  className="w-10 h-10 object-contain"
                  alt="SLIIT Football Logo"
                />

                <span className="font-bold text-xl">
                  SLIIT FOOTBALL
                </span>
              </div>

              {/* DESKTOP NAVIGATION */}
              <nav className="hidden md:flex items-center gap-8 text-white/80 text-sm">
                <a
                  onClick={() =>
                    navigate(
                      isAdmin
                        ? "/pages/admindash"
                        : "/pages/userdash"
                    )
                  }
                  className="hover:text-green-400 cursor-pointer transition"
                >
                  Home
                </a>

                <a
                  onClick={() => navigate("/pages/tournament")}
                  className="hover:text-green-400 cursor-pointer transition"
                >
                  Tournaments
                </a>

                <a
                  onClick={() => navigate("/pages/event")}
                  className="hover:text-green-400 cursor-pointer transition"
                >
                  Events
                </a>

                <a
                  onClick={() => navigate("/pages/ticket")}
                  className="hover:text-green-400 cursor-pointer transition"
                >
                  Tickets
                </a>

                <a
                  onClick={() => navigate("/component/about")}
                  className="hover:text-green-400 cursor-pointer transition"
                >
                  About
                </a>
              </nav>

              {/* HEADER BUTTONS */}
              <div className="hidden md:flex items-center gap-3">
                <button
                  onClick={() =>
                    navigate(
                      isAdmin
                        ? "/pages/admindash"
                        : "/pages/userdash"
                    )
                  }
                  className="px-5 py-2 rounded-xl bg-transparent border border-green-500/70 text-green-300 hover:bg-green-500/10 transition"
                >
                  Dashboard
                </button>

                <button
                  onClick={() => navigate("/component/login")}
                  className="px-5 py-2 rounded-xl bg-transparent border border-white/30 text-white hover:border-blue-400 hover:text-blue-300 transition"
                >
                  Log Out
                </button>
              </div>

              {/* MOBILE MENU BUTTON */}
              <button
                className="md:hidden text-white"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
              </button>
            </div>

            {/* MOBILE NAVIGATION */}
            {mobileMenuOpen && (
              <div className="md:hidden py-5 border-t border-green-500/40 space-y-4">
                <button
                  onClick={() =>
                    navigate(
                      isAdmin
                        ? "/pages/admindash"
                        : "/pages/userdash"
                    )
                  }
                  className="block w-full text-left text-white/80 hover:text-green-400"
                >
                  Home
                </button>

                <button
                  onClick={() => navigate("/pages/tournament")}
                  className="block w-full text-left text-white/80 hover:text-green-400"
                >
                  Tournaments
                </button>

                <button
                  onClick={() => navigate("/pages/event")}
                  className="block w-full text-left text-white/80 hover:text-green-400"
                >
                  Events
                </button>

                <button
                  onClick={() => navigate("/pages/ticket")}
                  className="block w-full text-left text-white/80 hover:text-green-400"
                >
                  Tickets
                </button>

                <button
                  onClick={() => navigate("/component/login")}
                  className="block w-full text-left text-white/80 hover:text-green-400"
                >
                  Log Out
                </button>
              </div>
            )}
          </div>
        </header>

        {/* PAGE TITLE */}
        <section className="max-w-7xl mx-auto px-6 pt-14 pb-8">
          <button
            onClick={() =>
              navigate(
                isAdmin
                  ? "/pages/admindash"
                  : "/pages/userdash"
              )
            }
            className="flex items-center gap-2 text-white/60 hover:text-green-400 mb-7 transition"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </button>

          <div className="flex items-center gap-4">
            <div className="p-4 rounded-2xl border border-green-500 text-green-400">
              <Settings size={32} />
            </div>

            <div>
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-green-300 text-transparent bg-clip-text">
                {isAdmin ? "Admin Settings" : "Account Settings"}
              </h1>

              <p className="text-white/60 mt-2">
                {isAdmin
                  ? "Manage your administrator account and system preferences."
                  : "Manage your profile, security and personal preferences."}
              </p>
            </div>
          </div>
        </section>

        {/* SETTINGS CONTENT */}
        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

            {/* SIDEBAR */}
            <aside className="lg:col-span-1">
              <div className="bg-transparent border border-green-500/70 backdrop-blur-sm rounded-2xl p-4">

                <h3 className="text-xs uppercase tracking-widest text-white/40 px-3 py-3">
                  Settings Menu
                </h3>

                <div className="space-y-2">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;

                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition border ${
                          activeTab === tab.id
                            ? "border-green-500 text-green-300 bg-green-500/10"
                            : "border-transparent text-white/60 hover:border-green-500/40 hover:text-white"
                        }`}
                      >
                        <Icon size={19} />
                        <span className="text-sm font-medium">
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* HELP CARD */}
              <div className="mt-5 bg-transparent border border-blue-400/60 backdrop-blur-sm rounded-2xl p-5">
                <div className="flex items-center gap-2 text-blue-300 mb-3">
                  <Shield size={21} />
                  <h3 className="font-semibold">Need Help?</h3>
                </div>

                <p className="text-sm text-white/50 leading-relaxed">
                  Contact the SLIIT Football support team if you need
                  assistance with your account.
                </p>

                <button
                  onClick={() => navigate("/component/about")}
                  className="mt-4 text-sm text-green-400 hover:text-green-300 transition"
                >
                  Contact Support →
                </button>
              </div>
            </aside>

            {/* MAIN SETTINGS PANEL */}
            <main className="lg:col-span-3">

              {/* PROFILE SETTINGS */}
              {activeTab === "profile" && (
                <div className="bg-transparent border border-green-500/70 backdrop-blur-sm rounded-2xl p-6 md:p-8">
                  <SectionTitle
                    title={isAdmin ? "Admin Profile" : "Profile Settings"}
                    description="Update your personal account information."
                    icon={UserCog}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField
                      label="Full Name"
                      name="fullName"
                      value={profile.fullName}
                      onChange={handleProfileChange}
                      placeholder="Enter your full name"
                      icon={User}
                    />

                    <InputField
                      label="Email Address"
                      name="email"
                      value={profile.email}
                      onChange={handleProfileChange}
                      placeholder="Enter your email"
                      type="email"
                      icon={Mail}
                    />

                    <InputField
                      label="Phone Number"
                      name="phone"
                      value={profile.phone}
                      onChange={handleProfileChange}
                      placeholder="Enter your phone number"
                      icon={Phone}
                    />

                    {!isAdmin && (
                      <InputField
                        label="University ID"
                        name="universityId"
                        value={profile.universityId}
                        onChange={handleProfileChange}
                        placeholder="Enter your university ID"
                        icon={User}
                      />
                    )}
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-green-400 text-black font-semibold hover:scale-105 transition"
                    >
                      <Save size={18} />
                      Save Profile
                    </button>
                  </div>
                </div>
              )}

              {/* SECURITY SETTINGS */}
              {activeTab === "security" && (
                <div className="bg-transparent border border-green-500/70 backdrop-blur-sm rounded-2xl p-6 md:p-8">
                  <SectionTitle
                    title="Security Settings"
                    description="Manage your password and account security."
                    icon={Lock}
                  />

                  <div className="space-y-6">
                    <InputField
                      label="Current Password"
                      name="currentPassword"
                      value={security.currentPassword}
                      onChange={handleSecurityChange}
                      placeholder="Enter current password"
                      type={showPassword ? "text" : "password"}
                      icon={Lock}
                    />

                    <InputField
                      label="New Password"
                      name="newPassword"
                      value={security.newPassword}
                      onChange={handleSecurityChange}
                      placeholder="Enter new password"
                      type={showPassword ? "text" : "password"}
                      icon={Lock}
                    />

                    <InputField
                      label="Confirm New Password"
                      name="confirmPassword"
                      value={security.confirmPassword}
                      onChange={handleSecurityChange}
                      placeholder="Confirm new password"
                      type={showPassword ? "text" : "password"}
                      icon={Lock}
                    />

                    <button
                      onClick={() => setShowPassword(!showPassword)}
                      className="flex items-center gap-2 text-sm text-blue-300 hover:text-green-300 transition"
                    >
                      {showPassword ? (
                        <EyeOff size={17} />
                      ) : (
                        <Eye size={17} />
                      )}
                      {showPassword ? "Hide Passwords" : "Show Passwords"}
                    </button>
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-green-400 text-black font-semibold hover:scale-105 transition"
                    >
                      <Save size={18} />
                      Update Password
                    </button>
                  </div>
                </div>
              )}

              {/* NOTIFICATION SETTINGS */}
              {activeTab === "notifications" && (
                <div className="bg-transparent border border-green-500/70 backdrop-blur-sm rounded-2xl p-6 md:p-8">
                  <SectionTitle
                    title="Notification Settings"
                    description="Choose which updates you want to receive."
                    icon={Bell}
                  />

                  <div>
                    <Toggle
                      label="Email Notifications"
                      description="Receive important updates through email."
                      checked={notifications.emailNotifications}
                      onChange={(value) =>
                        setNotifications({
                          ...notifications,
                          emailNotifications: value,
                        })
                      }
                    />

                    <Toggle
                      label="Match Updates"
                      description="Get notifications about football matches."
                      checked={notifications.matchUpdates}
                      onChange={(value) =>
                        setNotifications({
                          ...notifications,
                          matchUpdates: value,
                        })
                      }
                    />

                    <Toggle
                      label="Event Notifications"
                      description="Receive updates about upcoming events."
                      checked={notifications.eventNotifications}
                      onChange={(value) =>
                        setNotifications({
                          ...notifications,
                          eventNotifications: value,
                        })
                      }
                    />

                    <Toggle
                      label="Tournament Notifications"
                      description="Get updates about tournaments and registrations."
                      checked={notifications.tournamentNotifications}
                      onChange={(value) =>
                        setNotifications({
                          ...notifications,
                          tournamentNotifications: value,
                        })
                      }
                    />
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-green-400 text-black font-semibold hover:scale-105 transition"
                    >
                      <Save size={18} />
                      Save Notifications
                    </button>
                  </div>
                </div>
              )}

              {/* ADMIN SYSTEM SETTINGS */}
              {activeTab === "system" && isAdmin && (
                <div className="bg-transparent border border-green-500/70 backdrop-blur-sm rounded-2xl p-6 md:p-8">
                  <SectionTitle
                    title="System Settings"
                    description="Manage system features and administrator controls."
                    icon={Database}
                  />

                  <Toggle
                    label="User Registration"
                    description="Allow new users to register on the platform."
                    checked={systemSettings.registration}
                    onChange={(value) =>
                      setSystemSettings({
                        ...systemSettings,
                        registration: value,
                      })
                    }
                  />

                  <Toggle
                    label="Maintenance Mode"
                    description="Enable maintenance mode for the platform."
                    checked={systemSettings.maintenance}
                    onChange={(value) =>
                      setSystemSettings({
                        ...systemSettings,
                        maintenance: value,
                      })
                    }
                  />

                  <Toggle
                    label="Email Service"
                    description="Enable or disable system email notifications."
                    checked={systemSettings.emailService}
                    onChange={(value) =>
                      setSystemSettings({
                        ...systemSettings,
                        emailService: value,
                      })
                    }
                  />

                  <Toggle
                    label="Public Dashboard"
                    description="Allow users to view public dashboard information."
                    checked={systemSettings.publicDashboard}
                    onChange={(value) =>
                      setSystemSettings({
                        ...systemSettings,
                        publicDashboard: value,
                      })
                    }
                  />

                  <div className="mt-8 flex justify-end">
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-green-400 text-black font-semibold hover:scale-105 transition"
                    >
                      <Save size={18} />
                      Save System Settings
                    </button>
                  </div>
                </div>
              )}

              {/* PREFERENCES SETTINGS */}
              {activeTab === "preferences" && (
                <div className="bg-transparent border border-green-500/70 backdrop-blur-sm rounded-2xl p-6 md:p-8">
                  <SectionTitle
                    title="Preferences"
                    description="Customize your application experience."
                    icon={Globe}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white/80">
                        Theme
                      </label>

                      <select
                        value={preferences.theme}
                        onChange={(e) =>
                          setPreferences({
                            ...preferences,
                            theme: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-green-500/60 text-white outline-none focus:border-blue-400"
                      >
                        <option value="Dark">Dark Theme</option>
                        <option value="Light">Light Theme</option>
                        <option value="System">System Default</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white/80">
                        Language
                      </label>

                      <select
                        value={preferences.language}
                        onChange={(e) =>
                          setPreferences({
                            ...preferences,
                            language: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-green-500/60 text-white outline-none focus:border-blue-400"
                      >
                        <option value="English">English</option>
                        <option value="Sinhala">Sinhala</option>
                        <option value="Tamil">Tamil</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-green-400 text-black font-semibold hover:scale-105 transition"
                    >
                      <Save size={18} />
                      Save Preferences
                    </button>
                  </div>
                </div>
              )}

              {/* SAVE MESSAGE */}
              {saved && (
                <div className="mt-5 flex items-center gap-3 p-4 rounded-xl border border-green-500 bg-transparent text-green-300">
                  <Check size={20} />
                  <span>Settings saved successfully!</span>
                </div>
              )}

            </main>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-green-500/50 bg-transparent py-6">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-sm text-white/50">
              © 2026 SLIIT FOOTBALL. All Rights Reserved.
            </p>

            <p className="text-sm text-white/50">
              Powered by SLIIT Football Management System
            </p>
          </div>
        </footer>

      </div>
    </div>
    </AdminLayout>
  );
}
