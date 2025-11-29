import { SignOutIcon } from '@phosphor-icons/react';
import logo from '../../assets/bacground/logo-sanny-burguer-removebg.png';

import { useUser } from '../../hooks/UserContext';
import { navLinks } from './navLinks';
import { Container, NavLink, NavLinkContainer, Footer } from './styles';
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
                    <NavLink to='/login' onClick={logout}>
                        <SignOutIcon />
                        <p>Sair</p>
                    </NavLink>
                </Footer>
            </Container>
        </>
    )
}