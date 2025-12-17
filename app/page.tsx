import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import PartnerLogos from './sections/PartnerLogos';
import CryptoTicker from './sections/CryptoTicker';
import GetRewarded from './sections/GetRewarded';
import JoinCommunity from './sections/JoinCommunity';
import Footer from './sections/Footer';

export default function Home() {
  return (
    <div className="dark min-h-screen bg-black">
      <Navbar />
      <Hero />
      <PartnerLogos />
      <CryptoTicker />
      <GetRewarded />
      <JoinCommunity />
      <Footer />
    </div>
  );
}
