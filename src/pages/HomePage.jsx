import Hero from "../components/Hero";

import ViratSpotlight from "../components/ViratSpotlight";

import Footer from "../components/Footer";

import Achievements from "../components/Achievements";

import CountdownTimer from "../components/CountdownTimer";

import LiveScoreboard from "../components/LiveScoreboard";

import Timeline from "../components/Timeline";

const HomePage = () => {

  return (

    <div>

      <Hero />

      <ViratSpotlight />

      <Achievements />

      <CountdownTimer />

      <LiveScoreboard />

      <Timeline />

      <Footer />

    </div>

  );
};

export default HomePage;