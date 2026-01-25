import { Route, Routes } from "react-router-dom";
import { 
    Cart, 
    Checkout, 
    CompletePayment, 
    EditProducts, 
    Home, 
    Login,
    Menu, 
    NewProducts, 
    Orders, 
    Products, 
    Register } from '../containers';
import { UserLayout } from "../layouts/UserLayout";
import { AdminLayout } from "../layouts/AdminLayout";
import { NewCategory } from '../containers/Admin/NewCategory';
import { OrderDetails } from "../components/OrderDetails";
import { AdminLogin } from '../containers/Admin/AdminLogin';

export function Router() {

    return (
        <Routes>

            <Route path="/" element={<UserLayout />} >
                <Route index element={<Home />} />
                <Route path="cardapio" element={<Menu />} />
                <Route path="carrinho" element={<Cart />} />
                <Route path="checkout" element={<Checkout />} />
                <Route path="complete" element={<CompletePayment />} />
                <Route path="order-details" element={<OrderDetails />} />
            </Route>

            <Route path="/admin/login" element={<AdminLogin />} /> 

            <Route path='/admin' element={<AdminLayout/>}>
                <Route path='pedidos' element={<Orders/>} />
                <Route path='novo-produto' element={<NewProducts/>} />
                <Route path='editar-produto/:id' element={<EditProducts/>} />
                <Route path='produtos' element={<Products/>} />

                <Route path='nova-categoria' element={<NewCategory />} />
            </Route>

                <Route path="/login" element={<Login />} />
                <Route path="/cadastro" element={<Register />} />
        </Routes>
    );
}