import { useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Sidebar } from "@/components/layout/sidebar";
import { DashboardOverview } from "@/components/dashboard/overview";
import { StorageMonitor } from "@/components/storage/storage-monitor";
import { Marketplace } from "@/components/marketplace/marketplace";
import { CreditPortal } from "@/components/credit/credit-portal";
import { AgriGPTChat } from "@/components/agrigpt/agrigpt-chat";
import { KCNWallet } from "@/components/kcn/kcn-wallet";
import heroImage from "@/assets/hero-agriculture.jpg";

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardOverview />;
      case "storage":
        return <StorageMonitor />;
      case "marketplace":
        return <Marketplace />;
      case "credit":
        return <CreditPortal />;
      case "agrigpt":
        return <AgriGPTChat />;
      case "kcn":
        return <KCNWallet />;
      case "analytics":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Farm Analytics</h2>
            <div className="h-96 bg-gradient-field rounded-lg flex items-center justify-center">
              <p className="text-muted-foreground">Detailed Analytics Dashboard Coming Soon</p>
            </div>
          </div>
        );
      default:
        return <DashboardOverview />;
    }
  };

  if (activeTab === "landing") {
    return (
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <div className="relative h-screen">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${heroImage})` }}
          >
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
          
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-earth bg-clip-text">
              KrishiSetu
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl">
              Empowering farmers with digital storage, direct markets, and accessible credit solutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setActiveTab("dashboard")}
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary-hover transition-smooth"
              >
                Enter Farmer Dashboard
              </button>
            <button 
              onClick={() => setActiveTab("agrigpt")}
              className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-foreground transition-smooth"
            >
              Try AgriGPT Assistant
            </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar 
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        userName="Ramlal Singh"
      />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isOpen={sidebarOpen}
        />
        
        <main className="flex-1 p-6 overflow-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Index;
