import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, selectCartItems } from '../features/cartSlice';
import { formatCurrency } from '../utils/formatCurrency';
import { ShoppingBag, Check } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();
    const cartItems = useSelector(selectCartItems);
    const isInCart = cartItems.some((item) => item.id === product.id);

    const handleAddToCart = (e) => {
        e.preventDefault(); // Prevent navigation if clicked on button
        dispatch(addToCart(product));
    };

    return (
        <Link to={`/product/${product.id}`} className="product-card card">
            <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" />
                {isInCart && (
                    <div className="in-cart-badge">
                        <Check size={16} /> In Cart
                    </div>
                )}
            </div>
            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <div className="product-footer">
                    <span className="product-price">{formatCurrency(product.price)}</span>
                    <button
                        className={`btn ${isInCart ? 'btn-secondary' : 'btn-primary'} btn-sm`}
                        onClick={handleAddToCart}
                    >
                        {isInCart ? 'Added' : (
                            <>
                                <ShoppingBag size={18} /> Add
                            </>
                        )}
                    </button>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
