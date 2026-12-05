import { Toaster } from "@/components/ui/sonner";
import { lazy, Suspense } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import PageLoadingSkeleton from "./components/PageLoadingSkeleton";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
const ServiceCategory = lazy(() => import("./pages/ServiceCategory"));
const CaseStudyPage = lazy(() => import("./pages/CaseStudy"));
const Brand = lazy(() => import("./pages/Brand"));

function Router() {
  const fallback = <PageLoadingSkeleton fullScreen />;
  const [location] = useLocation();
  return (
    <div key={location} className="route-transition" data-route={location}>
      <Suspense fallback={fallback}>
        <Switch>
        <Route path="/" component={Home} />
        <Route path="/case-studies/:projectId" component={CaseStudyPage} />
        <Route path="/identity" component={Brand} />
        <Route path="/services/technology">
          <ServiceCategory category="technology" />
        </Route>
        <Route path="/services/design">
          <ServiceCategory category="design" />
        </Route>
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
        </Switch>
      </Suspense>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light" switchable>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
