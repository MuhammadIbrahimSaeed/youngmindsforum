import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Desktop } from "@/pages/Desktop";
import About from "@/pages/About";
import Programs from "@/pages/Programs";
import Events from "@/pages/Events";
import Community from "@/pages/Community";
import ForOrganisations from "@/pages/ForOrganisations";
import Partners from "@/pages/Partners";
import Contact from "@/pages/Contact";
import Admin from "@/pages/Admin";
import ProgramDetail from "@/pages/ProgramDetail";
import Gallery from "@/pages/Gallery";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Desktop} />
      <Route path="/about" component={About} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/programs/:id" component={ProgramDetail} />
      <Route path="/programs" component={Programs} />
      <Route path="/events" component={Events} />
      <Route path="/community" component={Community} />
      <Route path="/for-organisations" component={ForOrganisations} />
      <Route path="/partners" component={Partners} />
      <Route path="/contact" component={Contact} />
      <Route path="/admin" component={Admin} />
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
