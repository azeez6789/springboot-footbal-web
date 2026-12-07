
import { useState } from "react";
import {
  Settings,
  User,
  Lock,
  Bell,
  Monitor,
  Shield,
  Save,
  ArrowLeft,
  CheckCircle,
  Users,
  Database,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import Logo from "../../assets/opt3.png";
import StarryBackground from "../../../function-01/component/StarryBackground";

export default function SettingsPage({ role = "user" }) {
  const navigate = useNavigate();

  const isAdmin = role === "admin";

  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
    universityId: "",
  });

  const [password, setPassword] = useState({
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
    theme: "dark",
    language: "English",
  });

  const [systemSettings, setSystemSettings] = useState({
    registration: true,
    maintenance: false,
    emailService: true,
    publicDashboard: true,
  });

  // SETTINGS TABS
  const userTabs = [
    { id: "profile", label: "Profile Settings", icon: User },
    { id: "security", label: "Security", icon: Lock },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "preferences", label: "Preferences", icon: Monitor },
  ];

  const adminTabs = [
    { id: "profile", label: "Admin Profile", icon: User },
    { id: "security", label: "Security", icon: Lock },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "system", label: "System Settings", icon: Settings },
    { id: "preferences", label: "Preferences", icon: Monitor },
  ];

  const tabs = isAdmin ? adminTabs : userTabs;

  // SAVE SETTINGS
  const handleSave = (e) => {
    e.preventDefault();

    if (
      activeTab === "security" &&
      password.newPassword !== password.confirmPassword
    ) {
      alert("New password and confirm password do not match.");
      return;
    }

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };

  // NOTIFICATION TOGGLE
  const handleNotificationChange = (name) => {
    setNotifications((previous) => ({
      ...previous,
      [name]: !previous[name],
    }));
  };

  // ADMIN SYSTEM TOGGLE
  const handleSystemChange = (name) => {
    setSystemSettings((previous) => ({
      ...previous,
      [name]: !previous[name],
    }));
  };

  // REUSABLE TOGGLE COMPONENT
  const Toggle = ({ checked, onChange }) => (
    <button
      type="button"
      onClick={onChange}
      className={`w-12 h-6 rounded-full relative transition ${
        checked ? "bg-green-400" : "bg-white/20"
      }`}
    >
      <span
        className={`absolute top-1 w-4 h-4 bg-white rounded-full transition ${
          checked ? "left-7" : "left-1"
        }`}
      />
    </button>
  );

  // REUSABLE INPUT COMPONENT
  const Input = ({
    label,
    value,
    onChange,
    type = "text",
    placeholder,
  }) => (
    <div>
      <label className="block text-white/70 text-sm mb-2">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-green-500/30 text-white placeholder:text-white/30 outline-none focus:border-blue-400 focus:bg-white/10 transition"
      />
    </div>
  );

  // SECTION TITLE
  const SectionTitle = ({ title, description }) => (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-white">
        {title}
      </h2>

      <p className="text-white/50 text-sm mt-2">
        {description}
      </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0F172A] text-white relative overflow-hidden">

      <StarryBackground />

      {/* BACKGROUND GLOW */}
      <div className="absolute w-[450px] h-[450px] bg-blue-500/20 blur-[150px] rounded-full top-[-100px] left-[-100px]" />

      <div className="absolute w-[450px] h-[450px] bg-green-400/20 blur-[150px] rounded-full bottom-[-100px] right-[-100px]" />

      <div className="relative z-10">

        {/* HEADER */}
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-green-500/10 border-b border-green-500/50">

          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

            <div className="flex items-center gap-3">
              <img
                src={Logo}
                className="w-10 h-10"
                alt="Logo"
              />

              <span className="font-bold text-xl">
                SLIIT FOOTBALL
              </span>
            </div>

            <div className="flex items-center gap-4">

              <span className="text-sm text-white/60 hidden sm:block">
                {isAdmin ? "Administrator" : "User Dashboard"}
              </span>

              <button
                onClick={() =>
                  navigate(
                    isAdmin
                      ? "/pages/admindash"
                      : "/pages/userdash"
                  )
                }
                className="px-4 py-2 rounded-xl bg-white/10 border border-white/10 hover:bg-white/20 transition flex items-center gap-2"
              >
                <ArrowLeft size={17} />
                Dashboard
              </button>

            </div>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="max-w-7xl mx-auto px-6 py-12">

          {/* PAGE TITLE */}
          <div className="mb-10">

            <div className="flex items-center gap-3 mb-3">
              <Settings
                className="text-blue-400"
                size={30}
              />

              <h1 className="text-3xl md:text-4xl font-bold">
                {isAdmin ? "Admin Settings" : "Account Settings"}
              </h1>
            </div>

            <p className="text-white/60">
              {isAdmin
                ? "Manage your administrator account and system configuration."
                : "Manage your profile, security, notifications and preferences."}
            </p>

          </div>

          <div className="grid lg:grid-cols-4 gap-8">

            {/* SIDEBAR */}
            <aside className="lg:col-span-1">

              <div className="bg-green-500/10 border border-green-500/50 backdrop-blur-xl rounded-2xl p-5">

                <div className="flex items-center gap-3 pb-5 mb-5 border-b border-white/10">

                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-green-400 flex items-center justify-center">

                    {isAdmin ? (
                      <Shield size={23} className="text-black" />
                    ) : (
                      <User size={23} className="text-black" />
                    )}

                  </div>

                  <div>
                    <h3 className="font-semibold">
                      {isAdmin ? "Administrator" : "User Account"}
                    </h3>

                    <p className="text-xs text-white/50">
                      {isAdmin
                        ? "System Manager"
                        : "SLIIT Football Member"}
                    </p>
                  </div>

                </div>

                <div className="space-y-2">

                  {tabs.map((tab) => {
                    const Icon = tab.icon;

                    return (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setActiveTab(tab.id);
                          setSaved(false);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${
                          activeTab === tab.id
                            ? "bg-gradient-to-r from-blue-500/30 to-green-400/20 border border-blue-400/40 text-blue-300"
                            : "text-white/60 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <Icon size={19} />
                        {tab.label}
                      </button>
                    );
                  })}

                </div>

              </div>
            </aside>

            {/* SETTINGS CONTENT */}
            <section className="lg:col-span-3">

              <form
                onSubmit={handleSave}
                className="bg-green-500/10 border border-green-500/50 backdrop-blur-xl rounded-2xl p-6 md:p-8"
              >

                {/* PROFILE SETTINGS */}
                {activeTab === "profile" && (
                  <>

                    <SectionTitle
                      title={
                        isAdmin
                          ? "Admin Profile"
                          : "Profile Information"
                      }
                      description="Update your personal account information."
                    />

                    <div className="flex items-center gap-5 mb-8">

                      <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-green-400 flex items-center justify-center">
                        <User
                          size={35}
                          className="text-black"
                        />
                      </div>

                      <div>
                        <h3 className="font-semibold">
                          Profile Details
                        </h3>

                        <p className="text-white/50 text-sm">
                          Your account information
                        </p>
                      </div>

                    </div>

                    <div className="grid md:grid-cols-2 gap-6">

                      <Input
                        label="Full Name"
                        placeholder="Enter your full name"
                        value={profile.fullName}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            fullName: e.target.value,
                          })
                        }
                      />

                      <Input
                        label="Email Address"
                        type="email"
                        placeholder="Enter your email"
                        value={profile.email}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            email: e.target.value,
                          })
                        }
                      />

                      <Input
                        label="Phone Number"
                        placeholder="Enter your phone number"
                        value={profile.phone}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            phone: e.target.value,
                          })
                        }
                      />

                      {!isAdmin && (
                        <Input
                          label="University ID"
                          placeholder="Enter your university ID"
                          value={profile.universityId}
                          onChange={(e) =>
                            setProfile({
                              ...profile,
                              universityId: e.target.value,
                            })
                          }
                        />
                      )}

                    </div>
                  </>
                )}

                {/* SECURITY SETTINGS */}
                {activeTab === "security" && (
                  <>

                    <SectionTitle
                      title="Security Settings"
                      description="Change your password to keep your account secure."
                    />

                    <div className="space-y-6 max-w-xl">

                      <Input
                        label="Current Password"
                        type="password"
                        placeholder="Enter current password"
                        value={password.currentPassword}
                        onChange={(e) =>
                          setPassword({
                            ...password,
                            currentPassword: e.target.value,
                          })
                        }
                      />

                      <Input
                        label="New Password"
                        type="password"
                        placeholder="Enter new password"
                        value={password.newPassword}
                        onChange={(e) =>
                          setPassword({
                            ...password,
                            newPassword: e.target.value,
                          })
                        }
                      />

                      <Input
                        label="Confirm New Password"
                        type="password"
                        placeholder="Confirm new password"
                        value={password.confirmPassword}
                        onChange={(e) =>
                          setPassword({
                            ...password,
                            confirmPassword: e.target.value,
                          })
                        }
                      />

                    </div>

                    <div className="mt-8 p-4 rounded-xl bg-blue-500/10 border border-blue-400/30 flex gap-3">

                      <Shield className="text-blue-400 shrink-0" />

                      <p className="text-sm text-white/60">
                        Use a strong password containing uppercase letters,
                        lowercase letters, numbers and symbols.
                      </p>

                    </div>

                  </>
                )}

                {/* NOTIFICATION SETTINGS */}
                {activeTab === "notifications" && (
                  <>

                    <SectionTitle
                      title="Notification Settings"
                      description="Choose which updates you want to receive."
                    />

                    <div className="space-y-5">

                      {[
                        [
                          "emailNotifications",
                          "Email Notifications",
                          "Receive important updates through email.",
                        ],
                        [
                          "matchUpdates",
                          "Match Updates",
                          "Get updates about football matches.",
                        ],
                        [
                          "eventNotifications",
                          "Event Notifications",
                          "Receive information about upcoming events.",
                        ],
                        [
                          "tournamentNotifications",
                          "Tournament Notifications",
                          "Get tournament registration and result updates.",
                        ],
                      ].map(([key, title, description]) => (

                        <div
                          key={key}
                          className="flex justify-between items-center gap-4 p-4 rounded-xl bg-white/5 border border-green-500/20"
                        >

                          <div>
                            <h3 className="font-semibold">
                              {title}
                            </h3>

                            <p className="text-sm text-white/50 mt-1">
                              {description}
                            </p>
                          </div>

                          <Toggle
                            checked={notifications[key]}
                            onChange={() =>
                              handleNotificationChange(key)
                            }
                          />

                        </div>
                      ))}

                    </div>

                  </>
                )}

                {/* PREFERENCES */}
                {activeTab === "preferences" && (
                  <>

                    <SectionTitle
                      title="Dashboard Preferences"
                      description="Customize your dashboard experience."
                    />

                    <div className="space-y-6 max-w-xl">

                      <div>
                        <label className="block text-white/70 mb-2 text-sm">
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
                          className="w-full p-3 rounded-xl bg-slate-900 border border-green-500/30 text-white outline-none"
                        >
                          <option value="dark">Dark Theme</option>
                          <option value="light">Light Theme</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-white/70 mb-2 text-sm">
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
                          className="w-full p-3 rounded-xl bg-slate-900 border border-green-500/30 text-white outline-none"
                        >
                          <option value="English">English</option>
                          <option value="Sinhala">Sinhala</option>
                          <option value="Tamil">Tamil</option>
                        </select>
                      </div>

                    </div>

                  </>
                )}

                {/* ADMIN SYSTEM SETTINGS */}
                {activeTab === "system" && isAdmin && (
                  <>

                    <SectionTitle
                      title="System Configuration"
                      description="Manage general SLIIT Football platform settings."
                    />

                    <div className="space-y-5">

                      {[
                        [
                          "registration",
                          "User Registration",
                          "Allow new users to register.",
                        ],
                        [
                          "maintenance",
                          "Maintenance Mode",
                          "Enable maintenance mode for the platform.",
                        ],
                        [
                          "emailService",
                          "Email Service",
                          "Enable system email notifications.",
                        ],
                        [
                          "publicDashboard",
                          "Public Dashboard",
                          "Allow public access to the dashboard.",
                        ],
                      ].map(([key, title, description]) => (

                        <div
                          key={key}
                          className="flex justify-between items-center gap-4 p-4 rounded-xl bg-white/5 border border-green-500/20"
                        >

                          <div>
                            <h3 className="font-semibold">
                              {title}
                            </h3>

                            <p className="text-sm text-white/50 mt-1">
                              {description}
                            </p>
                          </div>

                          <Toggle
                            checked={systemSettings[key]}
                            onChange={() =>
                              handleSystemChange(key)
                            }
                          />

                        </div>
                      ))}

                    </div>

                    <div className="mt-8 grid sm:grid-cols-2 gap-4">

                      <div className="p-5 rounded-xl bg-blue-500/10 border border-blue-400/30">
                        <Users className="text-blue-400 mb-3" />

                        <h3 className="font-semibold">
                          User Management
                        </h3>

                        <p className="text-sm text-white/50 mt-1">
                          Manage registered platform users.
                        </p>
                      </div>

                      <div className="p-5 rounded-xl bg-green-500/10 border border-green-400/30">
                        <Database className="text-green-400 mb-3" />

                        <h3 className="font-semibold">
                          Database
                        </h3>

                        <p className="text-sm text-white/50 mt-1">
                          System database configuration.
                        </p>
                      </div>

                    </div>

                  </>
                )}

                {/* SAVE BUTTON */}
                <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-4">

                  <p className="text-sm text-white/40 self-center">
                    {saved
                      ? "Settings saved in this page session."
                      : "Review your changes before saving."}
                  </p>

                  <button
                    type="submit"
                    className="px-7 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-green-400 text-black font-bold hover:scale-[1.02] transition flex items-center justify-center gap-2"
                  >
                    {saved ? (
                      <CheckCircle size={19} />
                    ) : (
                      <Save size={19} />
                    )}

                    {saved ? "Saved" : "Save Changes"}
                  </button>

                </div>

              </form>
            </section>

          </div>
        </main>

        {/* FOOTER */}
        <footer className="text-center py-8 border-t border-white/10 bg-white/5 backdrop-blur-xl">

          <p className="text-white/50 text-sm">
            © 2026 SLIIT Football Management System
          </p>

        </footer>

      </div>
    </div>
  );
}
