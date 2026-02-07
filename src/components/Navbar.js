import { Link } from 'react-router-dom';
import { ShoppingCart, User } from 'lucide-react';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../features/cartSlice';
import { useUser } from '../context/UserContext';
import './Navbar.css';

const Navbar = () => {
    const count = useSelector(selectCartCount);
    const { user } = useUser();

    return (
        <nav className="navbar">
            <div className="container navbar-content">
                <Link to="/" className="logo">
                    SmartCart
                </Link>

                <div className="nav-actions">
                    <Link to="/profile" className="user-info">
                        <span className="user-greeting">Hi {user.name.split(' ')[0]}</span>
                        <div className="icon-wrapper">
                            <User size={24} />
                        </div>
                    </Link>

                    <Link to="/cart" className="cart-link">
                        <div className="icon-wrapper">
                            <ShoppingCart size={24} />
                            {count > 0 && <span className="cart-badge">{count}</span>}
                        </div>
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
