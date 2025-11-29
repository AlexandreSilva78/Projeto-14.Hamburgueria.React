import Logo  from '../../assets/bacground/logo-sanny-burguer-removebg.png';
import { Banner, Container, Content, Title } from './styles';
import { CartItems, CartResume,} from '../../components';
export function Cart(){

    return(
        <Container>
            <Banner>
                <img src={Logo} alt="logo-sannyburguer" />
            </Banner>
            <Title>Checkout - Pedido</Title>
            <Content>
                <CartItems />
                <CartResume />
            </Content>
        </Container>            
    )
}