import React from 'react'

const ProductCard = ({
  product,
  cart,
  addToCart,
  increaseQty,
  decreaseQty
}) => {
  const itemInCart = cart.find(item => item.id === product.id);

  return (
    <div className="card">
      <div className="image-wrapper">
      <picture> 
        <source media="(min-width:1024px)" 
        srcSet={product.image.desktop} /> 
        <source media="(min-width:768px)" 
        srcSet={product.image.tablet} /> 
        <img src={product.image.mobile} 
        alt={product.name} /> 
      </picture>

      {itemInCart ? (
        <div className="quantity">
          <button onClick={() => decreaseQty(product.id)}>
            <img
              src="/assets/images/icon-decrement-quantity.svg"
              alt="Decrease"
            /></button>

          <span>{itemInCart.quantity}</span>
          
          <button onClick={() => increaseQty(product.id)}>
            <img
              src="/assets/images/icon-increment-quantity.svg"
              alt="Increase"
            /></button>
        </div>
      ) : (
        <button
          className="add-btn"
          onClick={() => addToCart(product)}
        >
           <img
            src="/assets/images/icon-add-to-cart.svg"
            alt="Add to cart"
            className="cart-icon"
          />
          Add to Cart
        </button>
      )}
      </div>

      <p className="category">{product.category}</p>
      <h3>{product.name}</h3>
      <p className="price">${product.price.toFixed(2)}</p>

    </div>
  );
}

export default ProductCard;


