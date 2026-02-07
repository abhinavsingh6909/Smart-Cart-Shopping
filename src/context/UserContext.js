import { createContext, useState, useContext } from 'react';

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState({
        name: 'Abhinav Singh',
        email: 'abhinav@example.com',
        address: 'Aligarh Uttar pradesh',
    });

    const updateUser = (newData) => {
        setUser((prev) => ({ ...prev, ...newData }));
    };

    return (
        <UserContext.Provider value={{ user, updateUser }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};
