import React, { useEffect } from "react";
import { Switch, Route, Redirect, useLocation } from "react-router-dom";
import Nav from "./components/Nav";
import EndOfPage from "./components/EndOfPage";
import Intro from "./components/Intro";
import Home from "./pages/Home";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectDetail from "./pages/ProjectDetail";
import Journey from "./pages/Journey";
import { installInterfaceSounds } from "./sound";
import "./styles/site.css";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => installInterfaceSounds(), []);
  return (
    <div className="site">
      <ScrollToTop />
      <Intro />
      <Nav />
      <main className="page" key={pathname}>
        <Switch>
          <Route exact path="/" component={Home} />
          <Route exact path="/projects" component={ProjectsPage} />
          <Route path="/projects/:slug" component={ProjectDetail} />
          <Route path="/journey" component={Journey} />
          <Redirect to="/" />
        </Switch>
      </main>
      <EndOfPage />
    </div>
  );
}
