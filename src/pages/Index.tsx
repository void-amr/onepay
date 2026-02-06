import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Layers, BarChart2, Shield, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LandingHero } from "@/components/LandingHero";
import { ChatDemo } from "@/components/ChatDemo";
import { ArchitectureView } from "@/components/ArchitectureView";
import { ComparisonTable } from "@/components/ComparisonTable";
import { PrivacyDashboard } from "@/components/PrivacyDashboard";

type View = "landing" | "demo" | "architecture" | "comparison" | "privacy";

const Index = () => {
  const [currentView, setCurrentView] = useState<View>("landing");

  const handleStartDemo = () => {
    setCurrentView("demo");
  };

  const handleBackToLanding = () => {
    setCurrentView("landing");
  };

  const tabs = [
    { id: "demo", label: "Demo", icon: null },
    { id: "architecture", label: "Architecture", icon: Layers },
    { id: "comparison", label: "Comparison", icon: BarChart2 },
    { id: "privacy", label: "Privacy", icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        {currentView === "landing" ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LandingHero onStartDemo={handleStartDemo} />
          </motion.div>
        ) : (
          <motion.div
            key="demo-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen flex flex-col"
          >
            {/* Top Navigation */}
            <header className="flex items-center justify-between px-4 py-3 border-b border-border bg-card/80 backdrop-blur-lg sticky top-0 z-50">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleBackToLanding}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-gold-light flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-sm">O</span>
                  </div>
                  <span className="font-semibold text-foreground hidden sm:block">
                    OneCard AI Protocol
                  </span>
                </div>
              </div>

              {/* Tab Navigation */}
              <nav className="flex items-center gap-1 bg-muted/30 p-1 rounded-lg">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setCurrentView(tab.id as View)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-1.5 ${
                      currentView === tab.id
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab.icon && <tab.icon className="w-4 h-4" />}
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                ))}
              </nav>

              <Button
                variant="outline"
                size="sm"
                className="gap-2 text-muted-foreground border-border hover:text-foreground"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Download PDF</span>
              </Button>
            </header>

            {/* Main Content */}
            <main className="flex-1">
              <AnimatePresence mode="wait">
                {currentView === "demo" && (
                  <motion.div
                    key="chat-demo"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="h-[calc(100vh-57px)]"
                  >
                    <ChatDemo />
                  </motion.div>
                )}
                {currentView === "architecture" && (
                  <motion.div
                    key="architecture"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ArchitectureView />
                  </motion.div>
                )}
                {currentView === "comparison" && (
                  <motion.div
                    key="comparison"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ComparisonTable />
                  </motion.div>
                )}
                {currentView === "privacy" && (
                  <motion.div
                    key="privacy"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <PrivacyDashboard />
                  </motion.div>
                )}
              </AnimatePresence>
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
