import styled from "@emotion/styled";
import colors from "../../../styles/colors";

export const MainContainer = styled.div`
  display: flex;
  align-items: center;
`;

export const InnerContainer = styled.div`
  width: 85%;
  max-width: 85%;
  gap: 24px;
  margin: 0px auto;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  & > div:nth-child(1) {
    transform: translatey(0px);
  }
  & > div:nth-child(2) {
    transform: translatey(45px);
  }

  & > div:nth-child(3) {
    transform: translatey(0px);
  }
  & > div:nth-child(4) {
    transform: translatey(45px);
  }
  @media (max-width: 768px) {
    grid-template-columns: repeat(1, 1fr);
    gap: 60px;
    & > div:nth-child(1) {
      transform: translatex(45px);
    }
    & > div:nth-child(2) {
      transform: translatex(0px);
    }

    & > div:nth-child(3) {
      transform: translatex(45px);
    }
    & > div:nth-child(4) {
      transform: translatex(0px);
    }
  }
  @media (max-width: 600px) {
    grid-template-columns: repeat(1, 1fr);
    gap: 60px;
    & > div:nth-child(1) {
      transform: translatex(0px);
    }
    & > div:nth-child(2) {
      transform: translatex(0px);
    }

    & > div:nth-child(3) {
      transform: translatex(0px);
    }
    & > div:nth-child(4) {
      transform: translatex(0px);
    }
  }
`;
export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
  @media (max-width: 768px) {
    flex-direction: row;
    align-items: center;
  }
  @media (max-width: 600px) {
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
`;
export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  @media (max-width: 768px) {
    width: 480px;
  }
  @media (max-width: 600px) {
    width: 100%;
    align-items: center;
    text-align: center;
  }
`;
export const Heading = styled.h1`
  font-size: 18px;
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
  @media (max-width: 768px) {
    width: 315px;
  }
`;

export const ImageContainer = styled.div`
  width: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 164px;
  border-radius: 48px;
  overflow: hidden;
  background: ${colors.secondary03};
  @media (max-width: 768px) {
    height: 120px;
    width: 120px;
    border-radius: 32px;
  }
`;
