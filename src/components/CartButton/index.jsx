import Cart from '../../assets/cart.svg';
import { ContainerButton } from '../../assets/Cart.svg';

export function CartButton({ ...props }) {

    return (
        <ContainerButton {...props}>
            <img src={Cart} alt='carrinho-de-compras' />
        </ContainerButton>
    );
}