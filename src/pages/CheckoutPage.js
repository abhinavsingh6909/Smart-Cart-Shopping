import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { clearCart } from '../features/cartSlice';
import { CheckCircle, Home } from 'lucide-react';
import './CheckoutPage.css';

const CheckoutPage = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(clearCart());
    }, [dispatch]);

    return (
        <div className="checkout-page container fade-in">
            <div className="checkout-card card">
                <CheckCircle size={80} className="success-icon" />
                <h1 className="checkout-title">Order Confirmed!</h1>
                <p className="checkout-message">
                    Thank you for your purchase. Your order has been placed successfully and
                    is being processed.
                </p>
                <Link to="/" className="btn btn-primary btn-lg">
                    <Home size={20} /> Continue Shopping
                </Link>
            </div>
        </div>
    );
};

export default CheckoutPage;
