import { useState } from "react";
import {
    PaymentElement,
    useStripe,
    useElements
} from "@stripe/react-stripe-js";
import { useLocation, useNavigate } from "react-router-dom";
import '../styles.css';
import { useCart } from "../../../hooks/CartContext";
import { api } from "../../../services/api";
import { toast } from "react-toastify";

export default function CheckoutForm() {
    const { cartProducts, clearCart } = useCart();
    const navigate = useNavigate();

    const stripe = useStripe();
    const elements = useElements();
    const {
        state: { dpmCheckerLink },
    } = useLocation();

    const [message, setMessage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) {
            console.error("Stripe or Elements com falha, tente novamente")
            return;
        }

        setIsLoading(true);

        const products = cartProducts.map((p) => ({
            id: p.id,
            name: p.name,
            quantity: p.quantity,
            price: p.price,
            path: p.path,
        }));

        try {

            const { data } = await api.post('/create-payment-intent', { products });

            const clientSecret = data.clientSecret;

            const { error: submitError } = await elements.submit();
            if (submitError) {
                toast.error(submitError.message);
                setIsLoading(false);
                return;
            }

            const { error, paymentIntent } = await stripe.confirmPayment({
                elements,
                clientSecret,
                redirect: 'if_required',
            });

            if (error) {
                toast.error(error.message);
                setMessage(error.message);
                setIsLoading(false);
                return;
            }

            const userJSON = localStorage.getItem('sannyburguer:userData');
            const user = userJSON ? JSON.parse(userJSON) : null;

            const body = {
                products,
                user: {
                    id: user?.id,
                    name: user?.name,
                }
            };

            const { data: orderCreated, status } = await api.post(
                '/orders',
                body,
                { validateStatus: () => true },
            );

            if (status === 200 || status === 201) {
                clearCart();
                toast.success('Pedido realizado com sucesso! 👌');

                localStorage.setItem('lastOrder', JSON.stringify(orderCreated));

                navigate(`/complete?payment_intent_client_secret=${paymentIntent.client_secret}`);

            } else {
                throw new Error();
            }

        } catch (error) {
            toast.error('😭 Falha no sistema! Tente novamente.🤯');
        }

        setIsLoading(false);
    };

    const paymentElementOptions = {
        layout: "accordion"
    }

    return (
        <div className="container">
            <form id="payment-form" onSubmit={handleSubmit}>

                <PaymentElement id="payment-element" options={paymentElementOptions} />
                <button
                    disabled={isLoading || !stripe || !elements}
                    id="submit"
                    className="button"
                >
                    <span id="button-text">
                        {isLoading ? (
                            <div className="spinner" id="spinner"></div>
                        ) : (
                            "Pagar Agora"
                        )}
                    </span>
                </button>
                {message && <div id="payment-message">{message}</div>}
            </form>

            <div id="dpm-annatotion">
                <p>
                    Os métodos de pagamento são disponibilizados de acordo com sua região.&nbsp;
                    <a
                        href={dpmCheckerLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        id="dpm-integration-checker"
                    >
                        Ver métodos de pagamento
                    </a>
                </p>
            </div>
        </div>
    );
}