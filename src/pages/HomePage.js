import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import { products as mockProducts } from "../mockData";
import "./HomePage.css";

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // Simulating API fetch
    setProducts(mockProducts);
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="home-page fade-in">
      <div className="hero-section">
        <h1 className="hero-title">E-commerce Shopping Cart App</h1>
        <p className="hero-subtitle">
          Curated collection for the modern lifestyle.
        </p>
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </div>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="no-results">
            <p>No products found matching "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
