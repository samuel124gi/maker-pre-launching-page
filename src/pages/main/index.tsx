import Footer from "./Footer";
import Hero from "./Hero";
import IllustrationsContainer from "./IllustrationsContainer";
import PricingContainer from "./PricingContainer";
import { MainContainer } from "./styles";

const Main = () => {
  return (
    <MainContainer>
      <Hero />
      <IllustrationsContainer />
      <PricingContainer />
      <Footer />
    </MainContainer>
  );
};

export default Main;
