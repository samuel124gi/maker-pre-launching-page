import styled from "@emotion/styled";
import colors from "../../../styles/colors";

export const MainContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`;
export const FormContainer = styled.div`
  position: absolute;
  display: flex;
  gap: 40px;
  z-index: 11;
  flex-direction: column;
  align-items: center;
`;
export const Form = styled.form`
  display: flex;
  gap: 20px;
  height: 45px;
  width: 477px;
`;
export const Heading = styled.h1`
  font-size: 32px;
  font-weight: 900;
  color: ${colors.white};
  line-height: auto;
  letter-spacing: 0px;
`;
export const Error = styled.p`
  font-size: 12px;
  font-weight: 900;
  color: ${colors.white};
  line-height: 160%;
  color: ${colors.secondary02};
  letter-spacing: 0px;
  padding-left: 20px;
`;
export const Input = styled.input<{ error?: boolean }>`
  width: 100%;
  height: 100%;
  border-radius: 32px;
  background: ${colors.secondary03};
  border: 2px solid transparent;
  padding-left: 20px;
  &::placeholder {
    font-size: 15px;
    font-weight: 140%;
    color: ${colors.secondary04};
    line-height: 25px;
    letter-spacing: 0px;
  }
  font-size: 15px;
  font-weight: 140%;
  color: ${colors.white};
  line-height: 25px;
  outline: none;
  letter-spacing: 0px;
  &:focus {
    border-color: ${(props) => (props.error ? "#FF2965" : "#3EE9E5")};
    outline: none;
  }
`;
export const Button = styled.button`
  width: 150px;
  height: 100%;
  background: ${colors.secondary01};
  border-radius: 32px;
  border: none;
  font-size: 15px;
  font-weight: 900;
  color: ${colors.primary01};
  line-height: 25px;
  letter-spacing: 0px;
`;
export const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
`;
