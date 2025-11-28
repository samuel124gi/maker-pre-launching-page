import styled from "@emotion/styled";
import colors from "../../../styles/colors";

export const MainContainer = styled.div`
  display: flex;
  width: 100%;
`;

export const InnerContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 100px;
  width: 85%;
  max-width: 85%;
  align-items: center;
  margin: 0px auto;
`;
export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  text-align: center;
`;
export const Heading = styled.h1`
  font-size: 32px;
  font-weight: bolder;
  line-height: 140%;
  letter-spacing: 0px;
  color: ${colors.white};
`;
export const Text = styled.p`
  font-size: 15px;
  font-weight: 400;
  line-height: 25px;
  letter-spacing: 0px;
  color: ${colors.primary02};
`;

export const ImageContainer = styled.div`
  position: absolute;
  left: 30px;
  top: -30px;
`;

export const CardsContainer = styled.div`
  gap: 30px;
  margin: 0px auto;
  display: flex;
  align-items: center;
  @media (max-width: 992px) {
    display: flex;
    flex-direction: column;
    gap: 60px;
  }
`;
export const Card = styled.div<{ free?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  width: 445px;
  position: relative;
  border-radius: 8px;
  background: ${({ free }) => (free ? "#093F68" : "#3EE9E5")};
  color: ${({ free }) => (free ? "#ffffff" : "#080C20")};
  height: ${({ free }) => (free ? "400px" : "430px")};
  @media (max-width: 600px) {
    width: 95%;
  }
`;
export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 390px;
  @media (max-width: 600px) {
    width: 90%;
  }
`;
export const ListContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
export const CardTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;
export const FlexContainer = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
`;
export const CardHeading = styled.h1`
  font-size: 18px;
  font-weight: bolder;
  line-height: 140%;
  letter-spacing: 0px;
`;
export const CardText = styled.h1`
  font-size: 15px;
  font-weight: 400;
  line-height: 25px;
  opacity: 0.6;
  letter-spacing: 0px;
`;
export const Price = styled.h1`
  font-size: 18px;
  font-weight: bolder;
  line-height: 140%;
  letter-spacing: 0px;
`;
export const List = styled.h1`
  font-size: 15px;
  font-weight: 400;
  line-height: 25px;
  letter-spacing: 0px;
`;
