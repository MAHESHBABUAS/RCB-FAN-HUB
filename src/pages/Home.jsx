import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Squad from "./Squad";
import Stats from "../components/Stats";
import MatchCenter from "../components/MatchCenter";
import FanForm from "../components/FanForm";
import ThemeToggle from "../components/ThemeToggle";
import Footer from "../components/Footer";
import ScrollProgress from "../components/ScrollProgress";

const Home = () => {
  return (
    <div className="bg-black">

      <ScrollProgress />

      <Navbar />

      <Hero />

      <Squad />

      <Stats />

      <MatchCenter />

      <FanForm />

      <ThemeToggle />

      <Footer />

    </div>
  );
};

export default Home;