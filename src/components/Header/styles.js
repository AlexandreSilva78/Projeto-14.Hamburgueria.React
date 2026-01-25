import { PopsicleIcon } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import styled, { keyframes } from "styled-components";

const pulse = keyframes`
  0% {
    transform: scale(1);
    filter: brightness(1);
  }
  50% {
    transform: scale(1.15);
    filter: brightness(1.35);
  }
  100% {
    transform: scale(1);
    filter: brightness(1);
  }
`;

const runAcross = keyframes`
  0% {
    transform: translateX(0);
  }

  45% {
    transform: translateX(0);
  }

  55% {
    transform: translateX(120vw);
  }

  65% {
    transform: translateX(-120vw);
  }

  100% {
    transform: translateX(0);
  }
`;

export const Container = styled.div`
    background-color: ${(props) => props.theme.mainBlack};
    width: 100%;
    height: 75px;
    padding: 0 56px;
    overflow: hidden;
`;
export const Content = styled.nav`
    display: flex;
    align-items: center;
    justify-content: space-between;

    max-width: 1280px;
    
    margin-left: 15%;
    margin-top: -75px;
`;
export const Navigation = styled.nav`
    display: flex;
    align-items: center;
    justify-content: center;
    height: 72px;

    div {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 20px;

        hr {
            height: 20px;
            border: 1px solid #625e5e;
        }
    }
`;

export const LeftLogo = styled.img`
  width: 50px;
  max-width: 80%;
  height: auto;
  border-radius: 25px;
  cursor: pointer;
  margin-top: 15px;   

  position: relative;
  z-index: 2;

  animation:
    ${pulse} 2.8s ease-in-out infinite,
    ${runAcross} 25s ease-in-out infinite;

  transform-origin: center;
`;

export const HeaderLink = styled(Link)`
    display: flex;
    align-items: center;
    gap: 8px;

    color: ${(props) => (props.$isActive ? (props) => props.theme.purple : props.theme.white)};
    border-bottom: ${ (props) => (props.$isActive ? `1px solid ${(props) => props.theme.purple}` : 'none')};

    padding-bottom: 5px;
    text-decoration: none;
    font-size: 14px;
    transition: color 200ms;

    &:hover {
        color: #9758a6;
    }

    .Carrinho {
        margin: 28px;
        width: 28px;
    }

    .cart-badge {
        position: absolute;
        top: 32px;
        right: 30px;
        background: red;
        color: white;
        width: 18px;
        height: 18px;
        font-size: 12px;
        border-radius: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
        font-weight: bold;
    }
`;
export const Options = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 48px;
`;
export const Profile = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 14px;

    p {
        color: #fff;
        line-height: 90%;
        font-weight: 300;

        span {
            font-weight: 700;
            color: #9758a6;
        }
    }
`;
export const LinkContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
`;
export const Logout = styled.button`
    color: #f33205;
    text-decoration: none;
    font-weight: 700;
    background-color: transparent;
    border: none;
`;
export const LoginLink = styled(Link)`
    color: rgb(66 241 12);
    font-weight: 700;
    text-decoration: none;

    &:hover {
        opacity: 0.8;
    }
`;