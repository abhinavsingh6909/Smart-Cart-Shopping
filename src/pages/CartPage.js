import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { selectCartItems, selectCartTotal, selectCartCount } from '../features/cartSlice';
import CartItem from '../components/CartItem';
import { formatCurrency } from '../utils/formatCurrency';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import './CartPage.css';

const CartPage = () => {
    const navigate = useNavigate();
    const cartItems = useSelector(selectCartItems);
    const total = useSelector(selectCartTotal);
    const count = useSelector(selectCartCount);

    if (cartItems.length === 0) {
        return (
            <div className="empty-cart-container fade-in">
                <div className="empty-cart-content">
                    <ShoppingBag size={64} className="empty-cart-icon" />
                    <h2>Your cart is empty</h2>
                    <p>Looks like you haven't added anything to your cart yet.</p>
                    <Link to="/" className="btn btn-primary">
                        Start Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page container fade-in">
            <h1 className="page-title">Your Shopping Cart</h1>

            <div className="cart-grid">
                <div className="cart-items-section card">
                    <div className="cart-header">
                        <span>Product</span>
                        <span className="desktop-only">Details</span>
                    </div>
                    <div className="cart-list">
                        {cartItems.map((item) => (
                            <CartItem key={item.id} item={item} />
                        ))}
                    </div>
                </div>

                <div className="cart-summary-section">
                    <div className="card summary-card">
                        <h2 className="summary-title">Order Summary</h2>

                        <div className="summary-row">
                            <span>Subtotal ({count} items)</span>
                            <span>{formatCurrency(total)}</span>
                        </div>

                        <div className="summary-row">
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>

                        <div className="summary-divider"></div>

                        <div className="summary-row total-row">
                            <span>Total</span>
                            <span>{formatCurrency(total)}</span>
                        </div>

                        <button
                            className="btn btn-primary checkout-btn"
                            onClick={() => navigate('/checkout')}
                        >
                            Proceed to Checkout <ArrowRight size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
