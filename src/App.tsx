import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Analytics } from "@vercel/analytics/react";
import { Capacitor } from "@capacitor/core";
import Landing from "./pages/Landing";
import Game from "./pages/Game";
import Results from "./pages/Results";
import Archive from "./pages/Archive";
import NotFound from "./pages/NotFound";
import Footer from "./components/Footer";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>

      <Sonner />
      <BrowserRouter>
        <div className="flex h-screen flex-col">
          <div className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/play" element={<Game />} />
              <Route path="/results" element={<Results />} />
              <Route path="/archive" element={<Archive />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
      {!Capacitor.isNativePlatform() && <Analytics />}
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
