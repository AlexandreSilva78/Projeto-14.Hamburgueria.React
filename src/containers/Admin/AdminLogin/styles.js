import styled from "styled-components";
import BackgroundImage from '../../../assets/background/Burguer-na-brasa.png'

export const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;

  position: relative;
  background-image: url(${BackgroundImage});
  background-repeat: no-repeat;
  background-size: cover; 
  background-position: center center;
`;



export const LogoImage = styled.img`
    position: absolute;
    width: 690px;
    height: 93%;
    max-width: 80%;
    z-index: 1;

    mix-blend-mode: screen;
    pointer-events: none; 

    animation: pulse 2.4s ease-in-out infinite;
    transform-origin: center;

    @keyframes pulse {
        0% {
            transform: scale(1);
            filter: brightness(1);
        }
        50% {
            transform: scale(1.06);
            filter: brightness(1.15);
        }
        100% {
            transform: scale(1);
            filter: brightness(1);
        }
    }

  `;

export const Box = styled.div`
  width: 285px;
  height: 280px;
  background: #111;
  padding: 25px;
  border-radius: 12px;
  z-index: 2;
`;

export const Title = styled.h1`
  color: #fff;
  margin-bottom: 0px;
  text-align: center;
  font-size: 25px;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;

  input {
    padding: 8px;
    border-radius: 6px;
    border: none;
  }

    .password-wrapper {
      position: relative;
      width: 100%;
    }

    .password-wrapper input {
      padding: 10px;
      border-radius: 6px;
      border: none;
      width: 100%;
    }

    .toggle-password {
        position: absolute;
        right: 12px;
        top: 50%;
        transform: translateY(-50%);

        background: transparent;
        border: none;
        cursor: pointer;

        display: flex;
        align-items: center;
        justify-content: center;

        color: #9758a6;
    }

    .toggle-password:hover {
        opacity: 0.8;
    }
`;

export const Button = styled.button`
  background: ${(props) => props.theme.purple};
  color: white;
  padding: 5px;
  border-radius: 6px;
  border: none;
  font-weight: 700;
  cursor: pointer;
  font-size: 20px;

  &:hover {
    opacity: 0.85;
  }
`;