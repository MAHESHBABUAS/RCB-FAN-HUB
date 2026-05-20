import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import {
  useEffect,
  useState,
} from "react";

import Navbar from "./components/Navbar";

import Loader from "./components/Loader";

import ParticlesBackground from "./components/ParticlesBackground";

import CustomCursor from "./components/CustomCursor";

import HomePage from "./pages/HomePage";

import SquadPage from "./pages/SquadPage";

import MatchesPage from "./pages/MatchesPage";

import StatsPage from "./pages/StatsPage";

import TicketsPage from "./pages/TicketsPage";

import StorePage from "./pages/StorePage";

import FanFormPage from "./pages/FanFormPage";

import FanPostsPage from "./pages/FanPostsPage";

import StadiumPage from "./pages/StadiumPage";

function App() {

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    setTimeout(() => {

      setLoading(false);

    }, 2500);

  }, []);

  if (loading) {

    return <Loader />;

  }

  return (

    <BrowserRouter>

      <ParticlesBackground />

      <CustomCursor />

      <div className="bg-black min-h-screen">

        <Navbar />

        <Routes>

          <Route
            path="/"
            element={<HomePage />}
          />

          <Route
            path="/squad"
            element={<SquadPage />}
          />

          <Route
            path="/matches"
            element={<MatchesPage />}
          />

          <Route
            path="/stats"
            element={<StatsPage />}
          />

          <Route
            path="/tickets"
            element={<TicketsPage />}
          />

          <Route
            path="/store"
            element={<StorePage />}
          />

          <Route
            path="/fan-form"
            element={<FanFormPage />}
          />

          <Route
            path="/fan-posts"
            element={<FanPostsPage />}
          />

          <Route
            path="/stadium"
            element={<StadiumPage />}
          />

        </Routes>

      </div>

    </BrowserRouter>

  );
}

export default App;