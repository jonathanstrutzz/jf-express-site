/** JF Express — Clareza em Movimento: rotas públicas para site, operação, cotação e rastreamento. */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect, useState } from "react";
import NotFound from "@/pages/NotFound";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Operacao from "./pages/Operacao";
import Cotacao from "./pages/Cotacao";
import Rastreamento from "./pages/Rastreamento";


function AppRoutes() {
  const [path, setPath] = useState(() => window.location.hash.replace(/^#/, "") || "/");

  useEffect(() => {
    const syncPath = () => setPath(window.location.hash.replace(/^#/, "") || "/");
    window.addEventListener("hashchange", syncPath);
    return () => window.removeEventListener("hashchange", syncPath);
  }, []);

  if (path === "/" || path === "") return <Home />;
  if (path === "/operacao") return <Operacao />;
  if (path === "/cotacao") return <Cotacao />;
  if (path === "/rastrear") return <Rastreamento />;
  if (path === "/404") return <NotFound />;
  return <NotFound />;
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <AppRoutes />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
