import { UserCircleIcon } from '@phosphor-icons/react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useUser } from '../../hooks/UserContext.jsx';
import Carrinho from '../../assets/icons/carrinho-de-compras.png';
import Logo from '../../assets/logotipo/logo-melhorado-fundo-preto.png';
import { useCart } from "../../hooks/CartContext";
import {
    Container,
    HeaderLink,
    LinkContainer,
    Logout,
    Navigation,
    Options,
    Profile,
    LoginLink,
    Content,
    LeftLogo
} from './styles.js'

export function Header() {
    const { cartProducts } = useCart();
    const cartCount = cartProducts.reduce((acc, p) => acc + p.quantity, 0);
    const navigate = useNavigate();
    const { logout, userInfo } = useUser();

    const { pathname } = useLocation();

    function logoutUser() {
        logout();
        navigate('/login');
    }

    return (
        <Container>
            <LeftLogo src={Logo} alt="logo-sannyburguer" />
            <Content>
                <Navigation>
                    <div>
                        <HeaderLink to='/' $isActive={pathname === '/'}>
                            Home
                        </HeaderLink>
                        <hr></hr>
                        <HeaderLink to='/cardapio' $isActive={pathname === '/cardapio'}>
                            Cardápio
                        </HeaderLink>
                    </div>
                </Navigation>
                <Options>
                    <Profile>
                        <UserCircleIcon color='#fff' size={24} />
                        <div>
                            {userInfo?.token ? (
                                <>
                                    <p>
                                        Olá, <span>{userInfo.name}</span>
                                    </p>
                                    <Logout onClick={logoutUser}>Sair</Logout>
                                </>
                            ) : (
                                <LoginLink to="/login">Entrar</LoginLink>
                            )}
                        </div>
                    </Profile>
                    <LinkContainer>
                        <HeaderLink to='/carrinho'>
                            <img src={Carrinho} alt="carrinho" className="Carrinho" />
                            <span className="cart-badge">{cartCount}</span>
                            Carrinho
                        </HeaderLink>
                    </LinkContainer>
                </Options>
            </Content>
        </Container>
    )
}