import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PlayerProvider } from "@/context/PlayerContext";
import AppSidebar from "@/components/AppSidebar";
import PlayerBar from "@/components/PlayerBar";
import MobileNav from "@/components/MobileNav";
import HomePage from "@/pages/HomePage";
import SearchPage from "@/pages/SearchPage";
import RecommendationsPage from "@/pages/RecommendationsPage";
import PlaylistsPage from "@/pages/PlaylistsPage";
import LikedPage from "@/pages/LikedPage";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <PlayerProvider>
        <BrowserRouter>
          <div className="flex min-h-screen">
            <AppSidebar />
            <main className="flex-1 md:ml-60 pb-40 md:pb-24 p-6 overflow-y-auto scrollbar-thin">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/recommendations" element={<RecommendationsPage />} />
                <Route path="/playlists" element={<PlaylistsPage />} />
                <Route path="/liked" element={<LikedPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <MobileNav />
            <PlayerBar />
          </div>
        </BrowserRouter>
      </PlayerProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
