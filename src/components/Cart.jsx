import React from 'react'

const Cart = ({
  cart,
  total,
  totalItems,
  increaseQty,
  decreaseQty,
  removeFromCart,
  confirmOrder,
}) => {
  return (
    <aside className="cart">
      <h2>Your Cart ({totalItems})</h2>

      {cart.length === 0 ? (
        <div className="empty">
          <img
            src="/assets/images/illustration-empty-cart.svg"
            alt="Empty cart"
          />
          <p>Your added items will appear here</p>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <div>
                
                <h4>{item.name}</h4>
                <p>
                  {item.quantity}x @ $
                  {item.price.toFixed(2)}
                </p>
              </div>

              <div className='controls'>
                {/* <button
                  onClick={() => decreaseQty(item.id)}
                >
                 <img
                    src="/assets/images/icon-decrement-quantity.svg"
                    alt="Decrease"
                  />
                </button>
                <button
                  onClick={() => increaseQty(item.id)}
                >
                  <img
                    src="/assets/images/icon-increment-quantity.svg"
                    alt="Increase"
                  />
                </button> */}
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  <img
                    src="/assets/images/icon-remove-item.svg"
                    alt="Remove"
                  />
                </button>
              </div>
            </div>
          ))}

          <div className="total">
            <span>Order Total</span>
            <strong>
              ${total.toFixed(2)}
            </strong>
          </div>

           <div className="carbon">
            <img
              src="/assets/images/icon-carbon-neutral.svg"
              alt="Carbon neutral"
            />
            <p>This is a carbon-neutral delivery</p>
          </div>

          <button
            className="confirm"
            onClick={confirmOrder}
          >
            Confirm Order
          </button>
        </>
      )}
    </aside>
  );
}

export default Cart;

