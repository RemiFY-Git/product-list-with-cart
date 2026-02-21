import { useState } from "react";
import data from "./data.json";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import Orders from "./components/Orders";
import "./app.css";

function App() {
  const [cart, setCart] = useState([]);
  const [showModal, setShowModal] = useState(false);

  // Add to cart
  /* function addToCart(product) {
    setCart((prev) => [
      ...prev,
      { ...product, quantity: 1 }
    ]);
  } */
 function addToCart(product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  }

  // Increase quantity
  function increaseQty(id) {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  // Decrease quantity
  function decreaseQty(id) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id) {
  setCart((prev) =>
    prev.filter((item) => item.id !== id)
  );
}


  // Total price
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  function confirmOrder() {
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setCart([]);
  }

  return (
    <div className="container">
      <div className="products">
        <h1>Desserts</h1>
        
        <div className="grid">
          {data.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              cart={cart}
              addToCart={addToCart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
            />
          ))}
        </div>
      </div>

      <Cart
        cart={cart}
        total={total}
        totalItems={totalItems}
        increaseQty={increaseQty}
        decreaseQty={decreaseQty}
        removeFromCart={removeFromCart}
        confirmOrder={confirmOrder}
      />

      {showModal && (
        <Orders
          cart={cart}
          total={total}
          close={closeModal}
        />
      )}
    </div>
  );
}

export default App;
