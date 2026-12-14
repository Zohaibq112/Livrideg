import HomeHome from "../sections/HomeHome";
import HomeBlock2 from "../sections/HomeBlock2";
import HomeIntro from "../sections/HomeIntro";
import HomeArtistry from "../sections/HomeArtistry";
import HomeBlock5 from "../sections/HomeBlock5";
import HomeBlock6 from "../sections/HomeBlock6";
import HomeAbout from "../sections/HomeAbout";
import HomeBlock9 from "../sections/HomeBlock9";
import HomeBlock10 from "../sections/HomeBlock10";
import HomeBridal from "../sections/HomeBridal";
import HomeBlock14 from "../sections/HomeBlock14";
import HomeFaq from "../sections/HomeFaq";
import HomeBlock16 from "../sections/HomeBlock16";
import Portfolio from "../components/Portfolio";
import Education from "../components/Education";
import Reels from "../components/Reels";
import Header from "../components/Header";
import Footer from "../components/Footer";
import useReveal from "../hooks/useReveal";
import usePageTitle from "../hooks/usePageTitle";
import "../styles/home.css";

export default function Home() {
  const ref = useReveal();
  usePageTitle("Livia Rideg | Makeup Artist, Hair Stylist & Educator in Budapest");
  return (
    <div className="pg-home" ref={ref}>
      <a className="skip" href="#main">Skip to content</a>
      <Header page="home" />
      <main id="main">
        <HomeHome />
        <HomeBlock2 />
        <HomeIntro />
        <HomeArtistry />
        <HomeBlock5 />
        <HomeBlock6 />
        <HomeAbout />
        <Portfolio />
        <HomeBlock9 />
        <HomeBlock10 />
        <HomeBridal />
        <Education />
        <Reels />
        <HomeBlock14 />
        <HomeFaq />
        <HomeBlock16 />
      </main>
      <Footer page="home" />
    </div>
  );
}
