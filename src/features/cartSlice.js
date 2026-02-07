import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [],
};

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const product = action.payload;
            const existingItem = state.items.find((item) => item.id === product.id);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({ ...product, quantity: 1 });
            }
        },
        removeFromCart: (state, action) => {
            const productId = action.payload;
            state.items = state.items.filter((item) => item.id !== productId);
        },
        updateQuantity: (state, action) => {
            const { id, quantity } = action.payload;
            const item = state.items.find((item) => item.id === id);
            if (item) {
                item.quantity = Math.max(1, quantity);
            }
        },
        clearCart: (state) => {
            state.items = [];
        },
    },
    selectors: {
        selectCartItems: (state) => state.items,
        selectCartTotal: (state) =>
            state.items.reduce((total, item) => total + item.price * item.quantity, 0),
        selectCartCount: (state) =>
            state.items.reduce((count, item) => count + item.quantity, 0),
    },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;

export const { selectCartItems, selectCartTotal, selectCartCount } = cartSlice.selectors;

export default cartSlice.reducer;
