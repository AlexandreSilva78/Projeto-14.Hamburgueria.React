import styled from "styled-components";

export const ContainerMain = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24px;
  background: #fafafa;
`;

export const Container = styled.div`
  width: 100%;
  max-width: 600px;
  padding: 24px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
`;

export const Title = styled.h2`
  font-size: 24px;
  margin-bottom: 12px;
  font-weight: 600;
`;

export const Info = styled.p`
  font-size: 16px;
  margin: 6px 0;
`;

export const ProductList = styled.ul`
  list-style: none;
  padding-left: 0;
  margin-top: 10px;
`;

export const ProductItem = styled.li`
  display: flex;
  align-items: center;
  gap: 35%;
  padding: 10px;
  margin-bottom: 8px;
  border-radius: 6px;
  background: #f7f7f7;
  font-size: 15px;
  flex-wrap: wrap;

  img {
    width: 80px;
    height: 80px;
    object-fit: cover;
    border-radius: 6px;
    flex-shrink: 0;
    }

    span {
      margin-left: 40px;
      font-size: 15px;
    }
`;

export const Total = styled.h3`
  margin-top: 16px;
  font-size: 20px;
  font-weight: bold;
`;

export const Button = styled.button`
  margin-top: 24px;
  padding: 12px 20px;
  font-size: 16px;
  background: #e63946;
  color: #fff;
  font-weight: bold;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    opacity: 0.9;
  }
`;