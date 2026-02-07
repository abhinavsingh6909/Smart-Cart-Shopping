import { useDispatch } from 'react-redux';
import { updateQuantity, removeFromCart } from '../features/cartSlice';
import { formatCurrency } from '../utils/formatCurrency';
import { Trash2, Plus, Minus } from 'lucide-react';
import './CartItem.css';

const CartItem = ({ item }) => {
    const dispatch = useDispatch();

    const handleQuantityChange = (newQuantity) => {
        if (newQuantity < 1) return;
        dispatch(updateQuantity({ id: item.id, quantity: newQuantity }));
    };

    const handleRemove = () => {
        dispatch(removeFromCart(item.id));
    };

    return (
        <div className="cart-item">
            <img src={item.image} alt={item.name} className="cart-item-image" />

            <div className="cart-item-details">
                <h3 className="cart-item-name">{item.name}</h3>
                <p className="cart-item-unit-price">{formatCurrency(item.price)}</p>
            </div>

            <div className="cart-item-actions">
                <div className="quantity-controls">
                    <button
                        className="quantity-btn"
                        onClick={() => handleQuantityChange(item.quantity - 1)}
                        disabled={item.quantity <= 1}
                    >
                        <Minus size={16} />
                    </button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button
                        className="quantity-btn"
                        onClick={() => handleQuantityChange(item.quantity + 1)}
                    >
                        <Plus size={16} />
                    </button>
                </div>

                <div className="cart-item-total">
                    {formatCurrency(item.price * item.quantity)}
                </div>

                <button className="remove-btn" onClick={handleRemove}>
                    <Trash2 size={20} />
                </button>
            </div>
        </div>
    );
};

export default CartItem;
