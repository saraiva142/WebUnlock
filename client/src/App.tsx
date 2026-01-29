import { Route, Switch } from "wouter";
import NotFound from "@/pages/not-found";
import WebUnlockLanding from "./pages/webunlock-landing";

function Router() {
  return (
    <Switch>
      <Route path="/" component={WebUnlockLanding} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return <Router />;
}
