import Navbar from "../app/components/Navbar.jsx";
import ImageSection from "../app/components/ImageSection.jsx";
import CtaSection from "../app/components/CtaSection.jsx";
import CtaSlider from "../app/components/CtaSlider.jsx";
import WelcomeSection from "../app/components/WelcomeSection.jsx";
import HeroshotText from "../app/components/HeroshotText.jsx";
import CommunitySection from "../app/components/CommunitySection.jsx";
import GetAppSection from "../app/components/GetAppSection.jsx";
import FAQSection from "../app/components/FAQSection.jsx";
import Footer from "../app/components/Footer.jsx";

function App() {
  return (
    <>
      <Navbar></Navbar>
      <ImageSection></ImageSection>
      <CtaSection></CtaSection>
      <CtaSlider></CtaSlider>
      <WelcomeSection></WelcomeSection>
      <HeroshotText></HeroshotText>
      <CommunitySection></CommunitySection>
      <GetAppSection></GetAppSection>
      <FAQSection></FAQSection>
      <Footer></Footer>
    </>
  );
}

export default App;
