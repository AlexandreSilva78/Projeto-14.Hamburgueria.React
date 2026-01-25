import { Outlet, Navigate } from 'react-router-dom';
import { SideNavAdmin } from '../../components/SideNavAdmin';
import { Container } from './styles';

export function AdminLayout() {
    const userData = localStorage.getItem('sannyburguer:userData');

    if (!userData) {
        return <Navigate to="/admin/login" replace />;
    }

    let user;

    try {
        user = JSON.parse(userData);
    } catch {
        return <Navigate to="/admin/login" replace />;
    }

    if (!user.admin) {
        return <Navigate to="/" replace />;
    }

    return (
        <Container>
            <SideNavAdmin />
            <main>
                <section>
                    <Outlet />
                </section>
            </main>
        </Container>
    );
}