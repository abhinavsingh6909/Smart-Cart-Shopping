# Smart Shopping Cart

An interactive E-commerce Shopping Cart App built with React, demonstrating advanced state management patterns using Redux and the Context API.

## 🚀 Features

- **Product Catalog**: Browse a list of products with images and prices.
- **Search & Filter**: Real-time product filtering by name.
- **Smart Cart Management**:
  - Add/Remove items with dynamic button states.
  - Adjust quantities directly in the cart.
  - Real-time total price and item count calculation.
- **User Profile**: Global user context integration (Context API) to manage and display user details.
- **Routing**: Seamless navigation between Home, Product Details, Cart, Checkout, and Profile pages.
- **Checkout Flow**: Simulated checkout process with order confirmation.

## 🛠️ Tech Stack

- **Frontend**: React (Hooks: `useState`, `useEffect`)
- **State Management**:
  - **Global Cart**: Redux (Toolkit recommended)
  - **User Data**: React Context API
- **Routing**: React Router
- **Styling**: CSS / CSS Modules

## 📦 Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/smart-shopping-cart.git
    cd smart-shopping-cart
    ```
2.  Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    ```
3.  Start the development server:
    ```bash
    npm start
    # or
    yarn start
    ```
4.  Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 📂 Project Structure

```
src/
├── components/       # Reusable UI components
├── context/          # UserContext definition
├── pages/            # Page components (Home, Cart, ProductDetails, etc.)
├── redux/            # Redux store, slices, and actions
├── App.js            # Main application component with Routing
└── index.js          # Entry point
```
