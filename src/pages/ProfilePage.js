import { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import { User, Mail, MapPin, Save } from 'lucide-react';
import './ProfilePage.css';

const ProfilePage = () => {
    const { user, updateUser } = useUser();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: '',
    });
    const [isSaved, setIsSaved] = useState(false);

    useEffect(() => {
        setFormData(user);
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setIsSaved(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        updateUser(formData);
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 3000);
    };

    return (
        <div className="profile-page container fade-in">
            <div className="profile-card card">
                <h1 className="profile-title">My Profile</h1>

                <form onSubmit={handleSubmit} className="profile-form">
                    <div className="form-group">
                        <label htmlFor="name" className="form-label">
                            <User size={18} /> Full Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="form-input"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email" className="form-label">
                            <Mail size={18} /> Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="form-input"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="address" className="form-label">
                            <MapPin size={18} /> Shipping Address
                        </label>
                        <textarea
                            id="address"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            className="form-input form-textarea"
                            rows="3"
                        />
                    </div>

                    <button type="submit" className="btn btn-primary btn-save">
                        <Save size={20} /> Save Changes
                    </button>

                    {isSaved && (
                        <div className="save-success">
                            Profile updated successfully!
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};

export default ProfilePage;
