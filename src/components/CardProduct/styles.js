import styled from "styled-components"; 

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    height: 100%;
    gap: 120px;
    padding: 20px;
    border-radius: 8px;
    background-color: #fff;
    cursor: grab;
    box-shadow: rgba(0, 0, 0, 0.35) 0px 5px 15px;
    position: relative;

    &:hover img {
        transform: scale(1.12);
        filter: drop-shadow(0 8px 12px rgba(0,0,0,0.25));
    }

    div {
        width: 100%;
        height: 80px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 5px;
    }

    p {
        font-size: 18px;
        color: #ff8c05;
        line-height: 20px;
        font-weight: 700;
        margin-top: 40px;
    }

    strong {
        font-size: 22px;
        color: #363636;
        font-weight: 800;
        line-height: 20px;
    }

    small {
        font-size: 12px;
        color: #050505;
        display: block;
        margin: 0px 0;
    }
`;

export const CardImage = styled.img` 
    height: 100px;
    position: absolute;
    top: -50px;
    border-radius: 15px;
    
    transition: 
        transform 0.6s cubic-bezier(0.22, 1, 0.36, 1),
        filter 0.6s ease;
`;