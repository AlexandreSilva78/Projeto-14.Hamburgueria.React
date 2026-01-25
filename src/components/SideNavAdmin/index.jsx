import { SignOutIcon } from '@phosphor-icons/react';
import logo from '../../assets/logotipo/logo-melhorado-fundo-preto.png';

import { useUser } from '../../hooks/UserContext';
import { navLinks } from './navLinks';
import { Container, NavLink, NavLinkContainer, Text, Footer } from './styles';
import { useResolvedPath } from 'react-router-dom';


export function SideNavAdmin() {
    const { logout } = useUser();
    const { pathname } = useResolvedPath();

    return (
        <>
            <Container>
                <img src={logo} alt='Hamburguer logo SannyBurguer' />
                <NavLinkContainer>
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.id}
                            to={link.path}
                            $isActive={pathname === link.path}>
                            {link.icon}
                            <span>
                                {link.label}
                            </span>
                        </NavLink>
                    ))}
                </NavLinkContainer>
                <Footer>
                    <NavLink to='/admin/login' onClick={logout}>
                        <SignOutIcon />
                        <Text>Sair</Text>
                    </NavLink>
                </Footer>
            </Container>
        </>
    )
}