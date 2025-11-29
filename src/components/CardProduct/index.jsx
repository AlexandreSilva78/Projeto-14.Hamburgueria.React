import PropTypes from 'prop-types';
import { CartButton } from '../CartButton';
import { Container, CardImage } from './styles';
import { useCart } from '../../hooks/CartContext';

export function CardProduct({ product }) {
    const { putProductInCart } = useCart();
    
    return (
        <Container>
            <CardImage src={product.url} alt={product.name} />
            <di>
                <p>{product.name}</p>
                <strong>R$ {product.currencyValue}</strong>
            </di>
            <CartButton onClic={() => putProductInCart(product)}></CartButton>
        </Container>
    );
}

CardProduct.propTypes = {
    product: PropTypes.object,
};
