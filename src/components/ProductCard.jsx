import "../styles/productCard.css";
import { addToCart } from "../services/cartService";

function ProductCard({ product }) {

  const handleAddToCart = async () => {

    try {

      await addToCart(product.id);

      alert("Product Added To Cart");

    } catch (error) {

      console.log(error);

      alert("Please Login First");
    }
  };

  return (
    <div className="product-card">

      <img
        src={product.imageUrl}
        alt={product.name}
      />

      <h3>{product.name}</h3>

      <p>{product.category}</p>

      <h4>₹{product.price}</h4>

      <button onClick={handleAddToCart}>
        Add To Cart
      </button>

    </div>
  );
}

export default ProductCard;