import styled from "@emotion/styled";
import colors from "../../../styles/colors";

export const MainContainer = styled.div`
  display: flex;
  align-items: center;
  jsutify-content: center;
`;

export const BackgroundContainer = styled.div`
  display: flex;
  justify-content: space-between;
  position: relative;
  align-items: center;
`;
export const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  width: 100%;
`;
export const InnerContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 120px;
  width: 85%;
  max-width: 85%;
  margin: 0px auto;
`;
export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 48px;
`;
export const TopTextContainer = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 24px;
  text-align: center;
`;
export const Heading = styled.h1`
  font-size: 48px;
  line-height: 120%;
  letter-spacing: 0px;
  font-weight: 800;
  color: ${colors.white};
  width: 500px;
  @media (max-width: 768px) {
    width: 500px;
  }
  @media (max-width: 600px) {
    width: 340px;
  }
`;
export const Span = styled.span`
  color: ${colors.secondary01};
`;
export const Description = styled.p`
  font-size: 15px;
  line-height: 25px;
  letter-spacing: 0px;
  font-weight: 600;
  color: ${colors.primary02};
`;
