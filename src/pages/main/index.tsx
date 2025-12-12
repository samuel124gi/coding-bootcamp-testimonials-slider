import {
  BackgroundContainer,
  BotomContainer,
  Button,
  ButtonContainer,
  CirclesContainer,
  Container,
  Image,
  ImageContainer,
  InnerContainer,
  MainContainer,
  Name,
  QuoteContainer,
  Text,
  TextContainer,
  Title,
} from "./styles";
import BackgroundIcon from "../../assets/icons/pattern-bg.svg";
import QuoteIcon from "../../assets/icons/pattern-quotes.svg";
import CircleIcon from "../../assets/icons/pattern-curve.svg";
import NextIcon from "../../assets/icons/icon-next.svg";
import PrevIcon from "../../assets/icons/icon-prev.svg";
import firstImage from "../../assets//images/image-tanya.jpg";
import secImage from "../../assets//images/image-john.jpg";
import { useState } from "react";
const Main = () => {
  const [tanya, setTanya] = useState(true);
  const [john, setjohn] = useState(false);
  function handleTanya() {
    setTanya(true);
    setjohn(false);
  }
  function handleJohn() {
    setjohn(true);
    setTanya(false);
  }
  return (
    <MainContainer>
      <QuoteContainer>
        <QuoteIcon />
      </QuoteContainer>
      <CirclesContainer>
        <CircleIcon />
      </CirclesContainer>
      <BackgroundContainer>
        <BackgroundIcon />
      </BackgroundContainer>
      <InnerContainer>
        <Container>
          <ImageContainer>
            {tanya && <Image src={firstImage} />}
            {john && <Image src={secImage} />}
            <ButtonContainer>
              <Button onClick={handleTanya}>
                <PrevIcon />
              </Button>
              <Button onClick={handleJohn}>
                <NextIcon />
              </Button>
            </ButtonContainer>
          </ImageContainer>
          <TextContainer>
            {tanya && (
              <Text>
                “ I’ve been interested in coding for a while but never taken the
                jump, until now. I couldn’t recommend this course enough. I’m
                now in the job of my dreams and so excited about the future. ”
              </Text>
            )}{" "}
            {john && (
              <Text>
                “ If you want to lay the best foundation possible I’d recommend
                taking this course. The depth the instructors go into is
                incredible. I now feel so confident about starting up as a
                professional developer. ”
              </Text>
            )}
            {tanya && (
              <BotomContainer>
                <Name>
                  Tanya Sinclair <Title>UX Engineer</Title>
                </Name>
              </BotomContainer>
            )}
            {john && (
              <BotomContainer>
                <Name>John Tarkpor</Name>
                <Title>Junior Front-end Developer</Title>
              </BotomContainer>
            )}
          </TextContainer>
        </Container>
      </InnerContainer>
    </MainContainer>
  );
};

export default Main;
