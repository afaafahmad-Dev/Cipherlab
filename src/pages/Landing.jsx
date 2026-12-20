import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import CipherGrid from "../components/CipherGrid.jsx";
import QuickTest from "../components/QuickTest.jsx";
import TeamSection from "../components/TeamSection.jsx";
import Footer from "../components/Footer.jsx";

export default function Landing() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CipherGrid />
        <QuickTest />
        <TeamSection />
      </main>
      <Footer />
    </>
  );
}
