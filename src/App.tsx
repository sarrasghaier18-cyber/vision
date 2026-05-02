import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLayout } from "@/components/AppLayout";
import ArchitecturePage from "./pages/ArchitecturePage";
import DashboardPage from "./pages/DashboardPage";
import IntelligencePage from "./pages/IntelligencePage";
import OCRPage from "./pages/OCRPage";
import SmartVisionPage from "./pages/SmartVisionPage";
import CommunicationsPage from "./pages/CommunicationsPage";
import ReportsPage from "./pages/ReportsPage";
import LearningPage from "./pages/LearningPage";
import OrchestratorPage from "./pages/OrchestratorPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<ArchitecturePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/intelligence" element={<IntelligencePage />} />
            <Route path="/ocr" element={<OCRPage />} />
            <Route path="/smartvision" element={<SmartVisionPage />} />
            <Route path="/communications" element={<CommunicationsPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/learning" element={<LearningPage />} />
            <Route path="/orchestrator" element={<OrchestratorPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
