import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Suspense, lazy } from "react";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Gibaz4 from "./pages/Gibaz4";
import Gibaz4Painel from "./pages/Gibaz4Painel";

const Admin = lazy(() => import("./pages/Admin"));

function Router() {
  return (
    <Switch>
      <Route path={"/"}>{() => <Home section="inicio" />}</Route>
      <Route path={"/episodios"}>{() => <Home section="episodios" />}</Route>
      <Route path={"/calendario"}>{() => <Home section="calendario" />}</Route>
      <Route path={"/sobre"}>{() => <Home section="sobre" />}</Route>
      <Route path={"/participe"}>{() => <Home section="junte-se" />}</Route>
      <Route path={"/junte-se"}>{() => <Home section="junte-se" />}</Route>
      <Route path={"/convidados/junte-se"}>{() => <Home section="junte-se" />}</Route>
      <Route path={"/convidados"}>{() => <Home section="junte-se" />}</Route>
      <Route path={"/contato"}>{() => <Home section="contato" />}</Route>
      <Route path={"/patrocinio"}>{() => <Home section="contato" />}</Route>
      <Route path={"/gibaz4"} component={Gibaz4} />
      <Route path={"/gibaz4/painel"} component={Gibaz4Painel} />
      <Route path={"/admin"}>
        <Suspense
          fallback={
            <div className="grid min-h-screen place-items-center bg-background">
              <div className="size-8 animate-spin rounded-full border-2 border-brand/25 border-t-brand" />
            </div>
          }
        >
          <Admin />
        </Suspense>
      </Route>
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster theme="dark" position="bottom-right" />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
