import Aim from "@/components/sections/Aim";
import Banner from "@/components/sections/Banner";
import Details from "@/components/sections/Details";
import Footer from "@/components/sections/Footer";
import Job from "@/components/sections/Job";
import MarketValue from "@/components/sections/MarketValue";
import Modules from "@/components/sections/Modules";
import Navbar from "@/components/sections/Navbar";
import Question from "@/components/sections/Question";
import ScrollToTop from "@/components/sections/ScrollToTopBtn";
import Tools from "@/components/sections/Tools";

export default function Home() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Banner />
      <Aim />
      <Modules />
      <Details />
      <MarketValue />
      <Job />
      <Tools />
      <Question />
      <Footer />
    </>
  );
}
