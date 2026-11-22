import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import About from "@/pages/about";
import Services from "@/pages/services";
import ForEmployers from "@/pages/for-employers";
import ForJobSeekers from "@/pages/for-job-seekers";
import Jobs from "@/pages/jobs";
import JobDetail from "@/pages/job-detail";
import Contact from "@/pages/contact";
import AdminDashboard from "@/pages/admin";
import LegalPages from "@/pages/legal";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/for-employers" component={ForEmployers} />
      <Route path="/for-job-seekers" component={ForJobSeekers} />
      <Route path="/jobs" component={Jobs} />
      <Route path="/jobs/:id" component={JobDetail} />
      <Route path="/contact" component={Contact} />
      <Route path="/admin" component={AdminDashboard} />

      {/* Legal & Compliance Routes */}
      <Route path="/privacy" component={LegalPages} />
      <Route path="/terms" component={LegalPages} />
      <Route path="/fraud-awareness" component={LegalPages} />

      {/* Legacy aliases and redirects */}
      <Route path="/why-us">
        {() => <Redirect to="/about" />}
      </Route>
      <Route path="/get-started">
        {() => <Redirect to="/for-employers" />}
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
