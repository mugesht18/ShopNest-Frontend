import { useEffect, useState } from "react";
import { getAllProducts } from "../services/productService";
import { addToCart } from "../services/cartService";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "../styles/products.css";

function Products() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const data = await getAllProducts();
    setProducts(data);
  };

  const handleAddToCart = async (id) => {

    try {

      await addToCart(id, 1);

      alert("Added To Cart");

    } catch {

      alert("Please Login First");
    }
  };

  return (
    <>
      <Navbar />

      <div className="products-container">

        <h1 className="products-title">
          Our Products
        </h1>

        <div className="product-grid">

          {products.map((product) => (

            <div
              key={product.id}
              className="product-card"
            >

              <img
                src={product.imageUrl}
                alt={product.name}
              />

              <h3>{product.name}</h3>

              <p>{product.category}</p>

              <h4>₹{product.price}</h4>

              <button
                onClick={() =>
                  handleAddToCart(product.id)
                }
              >
                Add To Cart
              </button>

            </div>

          ))}

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Products;