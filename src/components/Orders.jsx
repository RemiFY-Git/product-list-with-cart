import React from 'react'

const Orders = ({ cart, total, close }) => {
  return (
    <div className="modal-overlay">
      
      <div className="modal">
        <img
              src="/assets/images/icon-order-confirmed.svg"
              alt="Confirmed icon"
            />
        <h2>Order Confirmed</h2>
        <p>We hope you enjoy your food!</p>

        <div className="modal-items">
          {cart.map((item) => (
            <div key={item.id}  className="modal-item">
              <img
                src={item.image.thumbnail}
                alt={item.name}
                className="order-thumbnail"
              />
              {/* {item.name} — {item.quantity}x */}
              <div>
                <h4>{item.name}</h4>
                <p>
                  {item.quantity}x @ $
                  {item.price.toFixed(2)}
                </p>
              </div>

              <strong>
                $
                {(item.quantity * item.price).toFixed(2)}
              </strong>
            </div>
          ))}
        </div>

        <div className="total">
          <span>Order Total</span>
          <strong>${total.toFixed(2)}</strong>
        </div>

        <button className='start' onClick={close}>Start New Order</button>
      </div>
    </div>
  );
}

export default Orders;
