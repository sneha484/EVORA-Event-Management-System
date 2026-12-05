import { useState } from "react";

import HeroSlider from "../components/slider/HeroSlider";
import SearchBar from "../components/search/SearchBar";
import Events from "../components/events/Events";
import WhyChoose from "../components/whychoose/WhyChoose";
import AIDecoration from "../components/aidecoration/AIDecoration";
import Services from "../components/services/Services";
import Vendors from "../components/vendors/Vendors";
import Testimonials from "../components/testimonials/Testimonials";
import Stats from "../components/stats/Stats";
import Footer from "../components/Footer";

function Home() {
  const [search, setSearch] = useState("");

  return (
    <>
      <HeroSlider />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <Events
        search={search}
      />

      <WhyChoose />
      <AIDecoration />
      <Services />
      <Vendors />
      <Testimonials />
      <Stats />
      <Footer />
    </>
  );
}

export default Home;