import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { SignOutButton } from "../SignOutButton";
import { CityOverview } from "./CityOverview";
import { TrafficMonitoring } from "./TrafficMonitoring";
import { WaterManagement } from "./WaterManagement";
import { AlertCenter } from "./AlertCenter";
import { SmartProjects } from "./SmartProjects";
import { EnvironmentalData } from "./EnvironmentalData";
import { AIPredictions } from "./AIPredictions";

type TabType = "overview" | "traffic" | "water" | "alerts" | "projects" | "environment" | "ai";

export function SmartCityDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const loggedInUser = useQuery(api.auth.loggedInUser);
  const seedData = useMutation(api.seedData.seedSmartCityData);

  const handleSeedData = async () => {
    try {
      await seedData({});
    } catch (error) {
      console.error("Error seeding data:", error);
    }
  };

  const tabs = [
    { id: "overview", label: "City Overview", icon: "🏛️" },
    { id: "traffic", label: "Traffic", icon: "🚦" },
    { id: "water", label: "Water", icon: "💧" },
    { id: "alerts", label: "Alerts", icon: "🚨" },
    { id: "projects", label: "Smart Projects", icon: "🏗️" },
    { id: "environment", label: "Environment", icon: "🌱" },
    { id: "ai", label: "AI Insights", icon: "🤖" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/20 backdrop-blur-sm border-b border-yellow-400/30">
        <div className="px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <span className="text-black font-bold">🏛️</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                  Coimbatore Smart City Control Center
                </h1>
                <p className="text-blue-200 text-sm">Manchester of South India • Real-time Infrastructure Management</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-blue-200 text-sm">Welcome back,</p>
                <p className="text-yellow-400 font-semibold">{loggedInUser?.email}</p>
              </div>
              <button
                onClick={handleSeedData}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors"
              >
                Seed Data
              </button>
              <SignOutButton />
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6">
          <nav className="flex space-x-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`px-4 py-3 rounded-t-lg font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-yellow-400/20 text-yellow-400 border-b-2 border-yellow-400"
                    : "text-blue-200 hover:text-yellow-400 hover:bg-white/5"
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        {activeTab === "overview" && <CityOverview />}
        {activeTab === "traffic" && <TrafficMonitoring />}
        {activeTab === "water" && <WaterManagement />}
        {activeTab === "alerts" && <AlertCenter />}
        {activeTab === "projects" && <SmartProjects />}
        {activeTab === "environment" && <EnvironmentalData />}
        {activeTab === "ai" && <AIPredictions />}
      </main>

      {/* Footer */}
      <footer className="bg-black/20 border-t border-yellow-400/30 px-6 py-4">
        <div className="flex justify-between items-center text-sm text-blue-200">
          <p>© 2024 Coimbatore Smart City Mission • Powered by AI & IoT</p>
          <p>Last updated: {new Date().toLocaleString()}</p>
        </div>
      </footer>
    </div>
  );
}
