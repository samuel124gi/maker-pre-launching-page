import {
  Card,
  CardHeading,
  CardsContainer,
  CardText,
  Container,
  FlexContainer,
  Heading,
  ImageContainer,
  InnerContainer,
  List,
  ListContainer,
  MainContainer,
  Price,
  Text,
  TextContainer,
} from "./styles";
import FreeCheck from "../../../assets/icons/free-check.svg";
import PaidCheck from "../../../assets/icons/icon-check.svg";
import FreeIcon from "../../../assets/icons/icon-free.svg";
import PaidIcon from "../../../assets/icons/icon-paid.svg";
const items = [
  {
    heading: "Dip your toe",
    description:
      "Just getting started? No problem at all! Our free plan will take you a long way.",
    price: "Free",
    duration: "",
    first: "Custom domain",
    second: "Advanced analytics and reports",
    third: "High marketplace visibility",
    fourth: "5% fee per transaction",
    free: true,
    image: FreeIcon,
    icon: FreeCheck,
  },
  {
    heading: "Dive right in",
    description:
      "Ready for the big time? Our paid plan will help you take your business to the next level.",
    price: "$25.00",
    duration: "/ month",
    first: "Custom domain",
    second: "Advanced analytics and reports",
    third: "High marketplace visibility",
    fourth: "5% fee per transaction",
    free: false,
    icon: PaidCheck,
    image: PaidIcon,
  },
];

const PricingContainer = () => {
  return (
    <MainContainer>
      <InnerContainer>
        <TextContainer>
          <Heading>Our pricing plans</Heading>
          <Text>
            We only make money when our creators make money. Our plans are
            always
            <br /> affordable, and it’s completely free to get started.
          </Text>
        </TextContainer>
        <CardsContainer>
          {items.map((item) => (
            <Card free={item.free} key={item.heading}>
              <ImageContainer>
                <item.image />
              </ImageContainer>
              <Container>
                <CardHeading>{item.heading}</CardHeading>
                <CardText>{item.description}</CardText>
                <Price>{item.price}</Price>
                <ListContainer>
                  <FlexContainer>
                    <item.icon />
                    <List>{item.first}</List>
                  </FlexContainer>
                  <FlexContainer>
                    <item.icon />
                    <List>{item.second}</List>
                  </FlexContainer>
                  <FlexContainer>
                    <item.icon />

                    <List>{item.third}</List>
                  </FlexContainer>
                  <FlexContainer>
                    <item.icon />
                    <List>{item.fourth}</List>
                  </FlexContainer>
                </ListContainer>
              </Container>
            </Card>
          ))}
        </CardsContainer>
      </InnerContainer>
    </MainContainer>
  );
};

export default PricingContainer;
