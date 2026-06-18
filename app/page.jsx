import document from './home-document.json';
import HeroSection from './components/HeroSection';
import NdisInfoSection from './components/NdisInfoSection';
import WhyChooseUs from './components/WhyChooseUs';
import OurServices from './components/OurServices';
import WelcomeSection from './components/WelcomeSection';
import JourneyImpactSection from './components/JourneyImpactSection';
import MapSection from './components/MapSection';
import SafeHtmlRenderer from './components/SafeHtmlRenderer';

export default function Home() {
  const footerIndex = document.body.indexOf('<footer');
  const footerHTML = footerIndex !== -1 ? document.body.slice(footerIndex) : '';

  return (
    <>
      <HeroSection />
      <NdisInfoSection />
      <WhyChooseUs />
      <OurServices />
      <WelcomeSection />
      <JourneyImpactSection />
      <MapSection />
      <SafeHtmlRenderer html={footerHTML} />
    </>
  );
}
