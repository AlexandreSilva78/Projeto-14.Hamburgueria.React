import { Link as ReactLink } from 'react-router-dom';
import styled from 'styled-components';
import Background from '../../assets/background/background-fast-food-no-bg.png';
import BackgroundImage from '../../assets/background/Burguer-na-brasa.png'

export const Container = styled.div`
    display: flex;
    height: 100vh;
    width: 100vw;
`;

export const LeftContainer = styled.div`

    height: 100%;
    width: 100%;
    max-width: 50%;
    display: flex;
    justify-content: center;
    align-items: center;

    background-image: url(${BackgroundImage});
    background-repeat: no-repeat;
    background-size: cover; 
    background-position: center center;
    position: relative;
`;

export const LogoImage = styled.img`
    width: 500px;
    height: auto;
    z-index: 2;
    display: block;
    margin: 0 auto;
    position: relative;
    border-radius: 100px;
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

export const RightContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;

    height: 100%;
    width: 100%;
    max-width: 50%;

    background: url('${Background}');
    background-color: #1e1e1e;   
    background-size: 700px;

    p{
        color: #fff;
        font-size: 18px;
        font-weight: 800;

        a {
            text-decoration: underline;
        }
    }
`;

export const Title = styled.h2`
    font-family: "Road Rage", sans-serif;
    font-size: 40px;
    color: #fff;

    span {
        color: #9758a6;
        font-family: "Road Rage", sans-serif;
    }
`;

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 20px;
    width: 100%;
    max-width: 400px;
`;

export const InputContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    width: 100%;

    input {
        width: 100%;
        height: 52px;
        border: none;
        border-radius: 5px;
        padding: 0 16px;
    }

    label {
        font-size: 18px;
        font-weight: 600;
        color: #fff;
        height: 10px;
        margin-bottom: 10px;
    }

    p {
        font-size: 14px;
        line-height: 80%;
        color: #ff4d4d;
        font-weight: 600;
        height: 10px;
    }

    .password-wrapper {
    position: relative;
        width: 100%;
    }

    .password-wrapper input {
        padding-right: 46px;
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

export const Link = styled(ReactLink)`
    text-align: none;
    color: #fff;
`;