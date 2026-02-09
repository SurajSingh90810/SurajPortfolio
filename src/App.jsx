import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";
import Portfolio from "./Portfolio"; // Ensure case matches file name (e.g. Portfolio.jsx)
import GoldRushDetail from "./GoldRushDetail";
import MatrixGoldDetail from "./MatrixGoldDetail";
import EmbedeDetail from "./EmbedeDetail";

// Component to scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/gold-rush" element={<GoldRushDetail />} />
        <Route path="/matrix-gold" element={<MatrixGoldDetail />} />
        <Route path="/embede" element={<EmbedeDetail />} />
      </Routes>
    </Router>
  );
};

export default App;
