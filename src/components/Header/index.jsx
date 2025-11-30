import { UserCircleIcon, ShoppingCartIcon } from '@phosphor-icons/react';
import { useNavigate, useResolvedPath } from 'react-router-dom';
import { useUser } from '../../hooks/UserContext.jsx';
import { Carrinho } from '../../assets/icons/carrinho-de-compras.png';
import { 
    Container, 
    HeaderLink, 
    LinkContainer, 
    Logout, 
    Navigation, 
    Options, 
    Profile,
    Content
} from './styles.js'

export function Header(){
    const navigate = useNavigate();
    const { logout, userInfo } = useUser();

    const { pathname } = useResolvedPath();

    function logoutUser(){
        logout();
        navigate('/login');
    }

    return (
        <Container> 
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
                            <p>
                                Olá, <span>{userInfo.name}</span>
                            </p>
                            <Logout onClick={logoutUser}>Sair</Logout>
                        </div>
                    </Profile>
                        <LinkContainer>
                            <ShoppingCartIcon color='#fff' size={24} />
                            <HeaderLink to='/carrinho'>
                            <img src='../../assets/icons/carrinho-de-compras.png' 
                            alt='imagem-carrinho-de-compras' 
                            classeName={Carrinho} />
                            Carrinho
                            </HeaderLink>
                        </LinkContainer>
                </Options>
            </Content>
        </Container>
    )
}