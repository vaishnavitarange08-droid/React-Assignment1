import React, { useState } from 'react';

const ProductPrice = () => {

  const ProductName = "Laptop";
  const Price = 50000;

  const [quantity, setQuantity] = useState(1);

  return (
    <>
      <div className="container">

        <h2>Product: {ProductName}</h2>
        <h3>Price: ₹{Price}</h3>

        <button
          className="btn btn-success me-2"
          onClick={() => {
            if (quantity > 1) {
              setQuantity(quantity - 1);
            }
          }}
        >
          -
        </button>

        {quantity}

        <button
          className="btn btn-success ms-2"
          onClick={() => setQuantity(quantity + 1)}
        >
          +
        </button>

        <h3>Quantity: {quantity}</h3>
        <h3>Total Amount: ₹{Price * quantity}</h3>

      </div>
    </>
  );
};

export default ProductPrice;