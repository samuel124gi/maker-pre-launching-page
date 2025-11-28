import {
  BackgroundContainer,
  Container,
  Description,
  Heading,
  InnerContainer,
  MainContainer,
  Span,
  TextContainer,
  TopTextContainer,
} from "./styles";
import Logo from "../../../assets/icons/logo.svg";
import FirstIcon from "../../../assets/icons/illustration-hero-left.svg";
import LastIcon from "../../../assets/icons/illustration-hero-right.svg";
import MiddleIcon from "../../../assets/icons/bg-hero-squiggle.svg";
import BottomIcon from "../../../assets/icons/icon-scroll.svg";
const Hero = () => {
  return (
    <MainContainer>
      <BackgroundContainer>
        <FirstIcon />
        <MiddleIcon />
        <LastIcon />
      </BackgroundContainer>
      <Container>
        <InnerContainer>
          <Logo />
          <TextContainer>
            <TopTextContainer>
              <Heading>
                Get paid for the work you <Span> love</Span> to do.
              </Heading>
              <Description>
                The 9-5 grind is so last century. We believe in living life on
                your own terms. <br /> Whether you’re looking to escape the rat
                race or set up a side hustle, we’ve <br /> got you covered.
              </Description>
            </TopTextContainer>
            <BottomIcon />
          </TextContainer>
        </InnerContainer>
      </Container>
    </MainContainer>
  );
};

export default Hero;
