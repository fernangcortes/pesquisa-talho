import { useState } from "react";
import { 
  BookOpen, Layers, Terminal, Cpu, Network, MessageSquare, 
  Sparkles, HelpCircle, ArrowUpRight 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import Header from "./components/Header";
import OverviewTab from "./components/OverviewTab";
import SoftwareComparisonTab from "./components/SoftwareComparisonTab";
import ProgrammingAlternativesTab from "./components/ProgrammingAlternativesTab";
import McpFrontierTab from "./components/McpFrontierTab";
import IntegrationMapper from "./components/IntegrationMapper";
import AiResearcherChat from "./components/AiResearcherChat";

type TabId = "overview" | "comparison" | "mlt" | "mcp" | "mapper" | "chat";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  const tabs = [
    { id: "overview", label: "Visão Geral & OTIO", icon: BookOpen },
    { id: "comparison", label: "Comparativo de Softwares", icon: Layers },
    { id: "mlt", label: "Programação & MLT", icon: Terminal },
    { id: "mcp", label: "Fronteira IA & MCP", icon: Cpu },
    { id: "mapper", label: "Mapeador Sandbox", icon: Network },
    { id: "chat", label: "Pesquisador IA", icon: MessageSquare },
  ] as const;

  const renderActiveContent = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewTab />;
      case "comparison":
        return <SoftwareComparisonTab />;
      case "mlt":
        return <ProgrammingAlternativesTab />;
      case "mcp":
        return <McpFrontierTab />;
      case "mapper":
        return <IntegrationMapper />;
      case "chat":
        return <AiResearcherChat />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Header />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 space-y-6">
        {/* Navigation Tabs Bar */}
        <div className="flex flex-wrap gap-2 bg-slate-900 border border-slate-800 p-1.5 rounded-xl">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-btn-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs md:text-sm font-semibold tracking-wide transition-all ${
                  isActive
                    ? "bg-amber-500 text-slate-950 shadow-md font-bold"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                }`}
              >
                <Icon className={`w-4 h-4 stroke-[1.5] ${isActive ? "stroke-[2]" : ""}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab content renderer wrapped in a subtle animate container */}
        <div className="bg-slate-950 min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
            >
              {renderActiveContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer Info banner */}
        <footer className="border-t border-slate-900 pt-6 pb-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div>
            <p>© 2026 Capiau-Talho Hub. Desenvolvido para pesquisa acadêmica e de engenharia de pós-produção.</p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/fernangcortes/capiau-talho-v03"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 flex items-center gap-0.5 underline transition-colors"
            >
              <span>Capiau-Talho v03</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <span>•</span>
            <a
              href="https://opentimelineio.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 flex items-center gap-0.5 underline transition-colors"
            >
              <span>ASWF OTIO</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <span>•</span>
            <a
              href="https://palmier.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 flex items-center gap-0.5 underline transition-colors"
            >
              <span>Palmier MCP</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
