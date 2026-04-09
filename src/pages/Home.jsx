import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import HeroSection from "../components/home/HeroSection";
import ServicesSection from "../components/home/ServicesSection";
import WhyChooseSubrasysSection from "../components/home/WhyChooseSubrasysSection";
import StatsSection from "../components/home/StatsSection";
import FinalCtaSection from "../components/common/FinalCtaSection";

function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <WhyChooseSubrasysSection />
      <StatsSection />
      <FinalCtaSection />
      <Footer />
    </>
  );
}

export default Home;