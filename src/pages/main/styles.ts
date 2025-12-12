import styled from "@emotion/styled";
import colors from "../../styles/colors";

export const MainContainer = styled.main`
  overflow: hidden;
  @media (max-width: 942px) {
    // padding: 50px 0px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
`;
export const InnerContainer = styled.div`
  position: absolute;
  width: 100%;
  top: 0;
  z-index: 11;
  display: flex;
  height: 100%;
  align-items: center;
  justify-content: center;
`;
export const BackgroundContainer = styled.div`
  height: 100vh;
  position: relative;
  right: -520px;
`;
export const QuoteContainer = styled.div`
  position: absolute;
  left: 200px;
  top: 150px;
`;
export const CirclesContainer = styled.div`
  position: absolute;
  bottom: 0px;
`;
export const Container = styled.div`
  width: 1000px;
  max-width: 1000px;
  margin: auto;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-end;
  @media (max-width: 942px) {
    flex-direction: column;
    gap: 50px;
    width: 100vw;
    max-width: 100vw;
    align-items: center;
    justify-content: center;
  }
`;

export const TextContainer = styled.div`
  width: 600px;
  @media (max-width: 768px) {
    gap: 16px;
  }
  @media (max-width: 600px) {
    align-items: center;
    text-align: center;
    width: 100%;
  }
  display: flex;
  flex-direction: column;
  gap: 32px;
  left: -50px;
  position: absolute;
  z-index: 50;
  @media (max-width: 942px) {
    align-items: center;
    width: 100%;
    justify-content: center;
    position: relative;
    text-align: center;
  }
`;

export const Text = styled.p`
  font-size: 32px;
  letter-spacing: 0px;
  line-height: 137.5%;
  color: ${colors.secondary03};
  font-weight: 300;
  @media (max-width: 768px) {
    font-size: 16px;
    width: 450px;
  }
  width: 590px;
`;
export const Name = styled.h1`
  font-size: 20px;
  letter-spacing: 0px;
  line-height: 190%;
  color: ${colors.secondary03};
  font-weight: bold;
  @media (max-width: 768px) {
    font-size: 35px;
  }
  z-index: 11;
`;
export const Title = styled.span`
  font-size: 20px;
  letter-spacing: 0px;
  line-height: 190%;
  color: ${colors.primary03};
  font-weight: 500;
  @media (max-width: 768px) {
    font-size: 35px;
  }
`;

export const BotomContainer = styled.div`
  display: flex;
  gap: 4px;
`;
export const ImageContainer = styled.div`
  position: relative;
`;
export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: relative;
`;
export const ButtonContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100px;
  height: 48px;
  bottom: -15px;
  border-radius: 28px;
  align-items: center;
  padding: 0px 16px;
  right: 350px;
  position: absolute;
  background: ${colors.primary01};
  @media (max-width: 942px) {
    bottom: 0;
  }
`;
export const Button = styled.div``;
