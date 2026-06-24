import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { getCart, removeCartItem } from "../services/cartService";

function Cart() {

  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {

    try {

      const response = await getCart();

      setCart(response.data.items);

    } catch (error) {

      console.log(error);

    }
  };

  const handleRemove = async (cartItemId) => {

    try {

      await removeCartItem(cartItemId);

      alert("Item Removed");

      loadCart();

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          maxWidth: "1000px",
          margin: "30px auto",
          padding: "20px"
        }}
      >
        <h1>My Cart</h1>

        {
          cart.length === 0 ? (

            <h3>Cart is Empty</h3>

          ) : (

            cart.map(item => (

              <div
                key={item.cartItemId}
                style={{
                  border: "1px solid #ddd",
                  padding: "15px",
                  marginBottom: "15px",
                  borderRadius: "10px"
                }}
              >
                <img
                  src={item.imageUrl}
                  alt={item.productName}
                  width="120"
                />

                <h3>{item.productName}</h3>

                <p>₹ {item.price}</p>

                <p>Quantity : {item.quantity}</p>

                <button
                  onClick={() =>
                    handleRemove(item.cartItemId)
                  }
                >
                  Remove
                </button>

              </div>

            ))
          )
        }

        {
          cart.length > 0 && (

            <button
              onClick={() => navigate("/checkout")}
              style={{
                padding: "12px 20px",
                marginTop: "20px",
                cursor: "pointer"
              }}
            >
              Proceed To Checkout
            </button>

          )
        }

      </div>

      <Footer />
    </>
  );
}

export default Cart;