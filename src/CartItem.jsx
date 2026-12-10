import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, selectTotalAmount, selectTotalQuantity, updateQuantity } from './CartSlice.jsx';
import './CartItem.css';

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector(selectTotalQuantity);
  const totalAmount = useSelector(selectTotalAmount);
  const [message, setMessage] = useState('');

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  // Decreasing from 1 removes the plant from the cart.
  const handleDecrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleCheckout = () => {
    setMessage('Checkout is Coming Soon!');
  };

  return (
    <main className="cart-page">
      <h2>Total Plants: {totalQuantity}</h2>
      <h2>Total Cart Amount: ${totalAmount.toFixed(2)}</h2>

      {items.length === 0 && <p>Your cart is empty.</p>}

      <ul className="cart-list">
        {items.map((item) => (
          <li className="cart-row" key={item.name}>
            <img src={item.image} alt={item.name} />
            <div className="cart-details">
              <h3>{item.name}</h3>
              <p>Unit price: ${item.cost.toFixed(2)}</p>
              <div className="quantity-controls">
                <button
                  type="button"
                  onClick={() => handleDecrement(item)}
                  aria-label={`Decrease ${item.name}`}
                >
                  −
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => handleIncrement(item)}
                  aria-label={`Increase ${item.name}`}
                >
                  +
                </button>
              </div>
              <p className="subtotal">Subtotal: ${(item.cost * item.quantity).toFixed(2)}</p>
              <button type="button" className="delete-button" onClick={() => handleRemove(item)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="cart-actions">
        <button type="button" onClick={onContinueShopping}>
          Continue Shopping
        </button>
        <button type="button" onClick={handleCheckout}>
          Checkout
        </button>
      </div>
      {message && (
        <p className="checkout-message" role="status">
          {message}
        </p>
      )}
    </main>
  );
}

export default CartItem;
