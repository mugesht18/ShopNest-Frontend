import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


import {
  createOrder,
  verifyPayment
} from "../services/paymentService";

import "../styles/checkout.css";

function Checkout() {

  const handlePayment = async () => {

    try {

      const response = await createOrder();

      const order = response.data;

      const options = {

        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.razorpayOrderId,

        name: "ShopNest",
        description: "Order Payment",

        handler: async function(paymentResponse) {

          try {

            await verifyPayment({

              localOrderId: order.localOrderId,

              razorpayPaymentId:
                paymentResponse.razorpay_payment_id,

              razorpayOrderId:
                paymentResponse.razorpay_order_id,

              razorpaySignature:
                paymentResponse.razorpay_signature
            });

            alert(
              "Payment verified and order placed successfully"
            );

          } catch(error) {

            console.log(error);

            alert("Payment verification failed");
          }
        }
      };

      const razorpay =
        new window.Razorpay(options);

      razorpay.open();

    } catch(error) {

      console.log(error);

      alert("Unable to create order");
    }
  };

  return (
    <>
      <Navbar />

      <div className="checkout-container">

        <div className="checkout-card">

          <h1>Secure Checkout</h1>

          <p>
            Complete your order safely using Razorpay.
          </p>

          <div className="checkout-summary">

            <h3>Order Summary</h3>

            <p>
              Review your cart and proceed with payment.
            </p>

          </div>

          <button
            className="pay-btn"
            onClick={handlePayment}
          >
            Pay Now
          </button>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Checkout;