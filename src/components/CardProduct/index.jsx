import PropTypes from 'prop-types';
import { CartButton } from '../CartButton';
import { Container, CardImage } from './styles';
import { useCart } from '../../hooks/CartContext';

export function CardProduct({ product }) {
    const { putProductInCart } = useCart();

    return (
        <Container>
            <CardImage src={product.url}
                alt={product.name} />
            <div>
                <p>{product.name}</p>
                <small>{product.description}</small>
                <strong>{product.currencyValue}</strong>
            </div>
            <CartButton onClick={() => putProductInCart(product)}></CartButton>
        </Container>
    );
}

CardProduct.propTypes = {
    product: PropTypes.object,
};
