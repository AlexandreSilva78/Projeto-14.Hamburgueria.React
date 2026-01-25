import { useNavigate } from "react-router-dom";
import {
    ContainerMain,
    Container,
    Title,
    Info,
    ProductList,
    ProductItem,
    Total,
    Button
} from "./styles";

export function OrderDetails() {
    const navigate = useNavigate();
    const orderJSON = localStorage.getItem('lastOrder');
    const order = orderJSON ? JSON.parse(orderJSON) : null;

    if (!order) {
        return (
            <ContainerMain>
                <Container>
                    <Title>Nenhum pedido encontrado.</Title>
                    <Button onClick={() => navigate('/')}>Voltar para loja</Button>
                </Container>
            </ContainerMain>
        );
    }

    const totalOrder = order.products
        .reduce((acc, p) => acc + p.price * p.quantity, 0) / 100;

    return (
        <ContainerMain>
            <Container>
                <Title>Detalhes do Pedido</Title>

                <Info><strong>ID do pedido:</strong> {order._id}</Info>
                <Info><strong>Cliente:</strong> {order.user?.name}</Info>
                <Info><strong>Status:</strong> {order.status}</Info>

                <h3>Produtos</h3>
                <ProductList>
                    {order.products.map((p) => (
                        <ProductItem key={p.id}>
                            <span>
                                {p.quantity}x {p.name} — R$ {(p.price / 100).toFixed(2)}
                            </span>
                            <img
                                src={p.url}
                            />
                        </ProductItem>
                    ))}
                </ProductList>

                <Total>Total: R$ {totalOrder.toFixed(2)}</Total>

                <Button onClick={() => navigate('/')}>Voltar para loja</Button>
            </Container>
        </ContainerMain>
    );
}