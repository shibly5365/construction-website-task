import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Preloader from "./components/layout/Preloader";

function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [startAnimation, setStartAnimation] = useState(false);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }

    window.scrollTo({ top: 0, left: 0 });
  }, []);

  const handleLoaderComplete = () => {
    setShowLoader(false);
    window.setTimeout(() => setStartAnimation(true), 80);
  };

  const playPreloader = () => {
    setStartAnimation(false);
    setShowLoader(true);
  };

  return (
    <BrowserRouter>
      {showLoader && <Preloader onComplete={handleLoaderComplete} />}
      <Routes>
        <Route
          path="/"
          element={<Home startAnimation={startAnimation} playPreloader={playPreloader} />}
        />
        <Route
          path="/contact"
          element={<Contact startAnimation={startAnimation} playPreloader={playPreloader} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
