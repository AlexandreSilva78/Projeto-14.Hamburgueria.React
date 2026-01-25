import { Link } from "react-router-dom";
import styled from "styled-components";
import BackgroundImage from '../../assets/background/Burguer-na-brasa.png'

export const Container = styled.nav`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    height: 100vh;
    
        background-image: url(${BackgroundImage});
        background-repeat: no-repeat;
        background-size: cover; 
        background-position: center center;
        position: relative;

    img {
        width: 100%;
        margin: 7px 0;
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
    }
`;

export const NavLinkContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
`;

export const NavLink = styled(Link)`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 20px;
    text-decoration: none;
    color: white;
    font-size: 20px;
    background-color: ${(props) => props.$isActive ? props.theme.purple : 'transparent'};

    &:hover {
        background-color: ${(props) => props.theme.purple};
    }
`;

export const Footer = styled.footer`
    width: 100%;
    margin-top: auto;
`;

export const Text = styled.span`
        font-size: 25px;
        font-weight: 800;
        color: #04f50e;
`;