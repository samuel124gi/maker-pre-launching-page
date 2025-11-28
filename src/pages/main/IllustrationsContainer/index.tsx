import IllustrationPassion from "../../../assets/icons/illustration-passions.svg";
import IllustrationFreedom from "../../../assets/icons/illustration-financial-freedom.svg";
import IllustrationLifestyle from "../../../assets/icons/illustration-lifestyle.svg";
import IllustrationWork from "../../../assets/icons/illustration-work-anywhere.svg";
import {
  Container,
  Heading,
  ImageContainer,
  InnerContainer,
  MainContainer,
  Text,
  TextContainer,
} from "./styles";
const IllustrationsContainer = () => {
  const items = [
    {
      image: IllustrationPassion,
      heading: "Indulge your passions",
      text: "Your passions shouldn't be just for the weekend. Earn a living doing what you love.",
    },
    {
      image: IllustrationFreedom,
      heading: "Gain financial freedom",
      text: "Start making money work for you. There’s nothing quite like earning while you sleep. ",
    },
    {
      image: IllustrationLifestyle,
      heading: "Choose your lifestyle",
      text: "Own your daily schedule. Fancy a lie-in? Go for it! Take charge of your week.",
    },
    {
      image: IllustrationWork,
      heading: "Work from anywhere",
      text: "Selling online means not being pinned down. Want to work AND travel? Go for it!",
    },
  ];
  return (
    <MainContainer>
      <InnerContainer>
        {items.map((item) => {
          return (
            <Container>
              <ImageContainer>
                <item.image />
              </ImageContainer>
              <TextContainer>
                <Heading>{item.heading}</Heading>
                <Text>{item.text}</Text>
              </TextContainer>
            </Container>
          );
        })}
      </InnerContainer>
    </MainContainer>
  );
};

export default IllustrationsContainer;
