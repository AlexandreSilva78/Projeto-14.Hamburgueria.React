import { Table } from '../index';
import { useCart } from '../../hooks/CartContext';
import { 
    ButtonGroup, 
    EmptyCart, 
    ProductImage, 
    ProductTotalPrice, 
    TrashImage, 
    deleteProduct 
} from './styles';
import { TrashIcon } from '../../assets/icons/trash.svg';
import { formatPrice } from '../../utils/formatPrice';

export function CartItems(){
    const { cartProducts, decreaseProduct, increaseProduct } = useCart()

    return(
        <Table.Root>
            <Table.Header>
                <Table.Tr>
                    <Table.Th></Table.Th>
                    <Table.Th>Itens</Table.Th>
                    <Table.Th>Preços</Table.Th>
                    <Table.Th>Quantidade</Table.Th>
                    <Table.Th>Total</Table.Th>
                    <Table.Th></Table.Th>
                </Table.Tr>
            </Table.Header>
            <Table.Body>
                {cartProducts?.length ? (
                    cartProducts.map(product => (
                        <Table.Tr key={product.id}>
                            <Table.Td>
                                <ProductImage src={product.url}/>
                            </Table.Td>
                            <Table.Td>{product.name}</Table.Td>
                            <Table.Td>{product.currencyValue}</Table.Td>
                            <Table.Td>
                                <ButtonGroup>
                                    <button onClick={() => decreaseProduct(product.id)}> - </button>
                                    {product.quantity}
                                    <button onClick={() => increaseProduct(product.id)}> + </button>
                                </ButtonGroup>
                                
                            </Table.Td>
                            <Table.Td>
                                <ProductTotalPrice>
                                    {formatPrice(product.quantity * product.price)}
                                </ProductTotalPrice>
                            </Table.Td>
                            <Table.Td>
                                <TrashImage 
                                    src={TrashIcon} 
                                    alt='lixeira' 
                                    onClick={() => deleteProduct(product.id)} 
                                />
                            </Table.Td>                             
                        </Table.Tr>
                    ))
                ) : <EmptyCart>Carrinho Vazio</EmptyCart>
            }</Table.Body>
        </Table.Root>
    )
}

