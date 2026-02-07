import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart, selectCartItems } from '../features/cartSlice';
import { products as mockProducts } from '../mockData';
import { formatCurrency } from '../utils/formatCurrency';
import { ShoppingBag, ArrowLeft, Trash2, Check } from 'lucide-react';
import './ProductDetailsPage.css';

const ProductDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const cartItems = useSelector(selectCartItems);

    const [product, setProduct] = useState(null);

    useEffect(() => {
        const foundProduct = mockProducts.find((p) => p.id === parseInt(id));
        setProduct(foundProduct);
    }, [id]);

    if (!product) {
        return <div className="loading">Loading product details...</div>;
    }

    const isInCart = cartItems.some((item) => item.id === product.id);

    const handleAction = () => {
        if (isInCart) {
            dispatch(removeFromCart(product.id));
        } else {
            dispatch(addToCart(product));
        }
    };

    return (
        <div className="product-details-page container fade-in">
            <button onClick={() => navigate(-1)} className="back-btn">
                <ArrowLeft size={20} /> Back
            </button>

            <div className="details-grid">
                <div className="details-image-container">
                    <img src={product.image} alt={product.name} className="details-image" />
                </div>

                <div className="details-info">
                    <h1 className="details-title">{product.name}</h1>
                    <div className="details-rating">
                        ⭐ {product.rating} / 5.0
                    </div>

                    <div className="details-price">{formatCurrency(product.price)}</div>

                    <p className="details-description">{product.description}</p>

                    <div className="details-actions">
                        <button
                            className={`btn ${isInCart ? 'btn-danger' : 'btn-primary'} btn-lg`}
                            onClick={handleAction}
                        >
                            {isInCart ? (
                                <>
                                    <Trash2 size={24} /> Remove from Cart
                                </>
                            ) : (
                                <>
                                    <ShoppingBag size={24} /> Add to Cart
                                </>
                            )}
                        </button>

                        {isInCart && (
                            <div className="in-cart-indicator">
                                <Check size={20} className="text-success" />
                                <span>This item is currently in your cart.</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsPage;
