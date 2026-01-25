import styled from "styled-components";

export const ContainerButton = styled.button`

    width: 100%;
    height: 52px;
    background-color: #9758a6;
    border: 0;
    border-radius: 5px;
    font-family: 'Road Rage', sans-serif;
    font-size: 30px;
    color: #fff;
    cursor: pointer;
    box-shadow: 0px 15px 30px rgba(0, 0, 0, 0.8);

    &:hover {
        background-color: #6f357c;
        background-image: url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='5' ry='5' stroke='%23FFFEFEFF' stroke-width='3' stroke-dasharray='6%2c 14' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e");
        border-radius: 5px;
    }
`