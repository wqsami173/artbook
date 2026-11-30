
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  removeItem,
  updateQuantity
} from '../redux/CartSlice';

function CartItem() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const increaseQuantity = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity + 1
      })
    );
  };

  const decreaseQuantity = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({
          id: item.id,
          quantity: item.quantity - 1
        })
      );
    } else {
      dispatch(removeItem(item.id));
    }
  };

  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  const handleCheckout = () => {
    alert('Checkout Coming Soon!');
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f5f8f3'
    }}>

      {/* Navigation Bar */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 5%',
        backgroundColor: '#2e7d32',
        color: 'white'
      }}>
        <h2>Paradise Nursery</h2>

        <div style={{
          display: 'flex',
          gap: '25px'
        }}>
          <Link to="/" style={{ color: 'white' }}>Home</Link>
          <Link to="/plants" style={{ color: 'white' }}>Plants</Link>
          <Link to="/cart" style={{ color: 'white' }}>
            🛒 Cart ({cartCount})
          </Link>
        </div>
      </nav>

      <div style={{
        maxWidth: '1000px',
        margin: 'auto',
        padding: '30px 20px'
      }}>

        <h1>Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '50px'
          }}>
            <h2>Your cart is empty!</h2>
            <p>Discover our beautiful collection of plants.</p>

            <Link to="/plants">
              <button style={{
                backgroundColor: '#2e7d32',
                color: 'white',
                padding: '12px 25px',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}>
                Continue Shopping
              </button>
            </Link>
          </div>
        ) : (
          <>
            {cartItems.map((item) => (
              <div key={item.id} style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '15px',
                backgroundColor: 'white',
                padding: '20px',
                marginBottom: '15px',
                borderRadius: '10px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
              }}>

                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: '110px',
                    height: '110px',
                    objectFit: 'cover',
                    borderRadius: '8px'
                  }}
                />

                <div style={{ flex: '1', minWidth: '130px' }}>
                  <h3>{item.name}</h3>
                  <p>Unit Price: ${item.price}</p>
                  <p>
                    Total: ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <button
                    onClick={() => decreaseQuantity(item)}
                    style={buttonStyle}
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQuantity(item)}
                    style={buttonStyle}
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => handleRemove(item.id)}
                  style={{
                    backgroundColor: '#d32f2f',
                    color: 'white',
                    padding: '10px 15px',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer'
                  }}
                >
                  Delete
                </button>

              </div>
            ))}

            {/* Cart Summary */}
            <div style={{
              backgroundColor: 'white',
              padding: '25px',
              borderRadius: '10px',
              marginTop: '25px',
              textAlign: 'right'
            }}>
              <h2>
                Total Items: {cartCount}
              </h2>

              <h2>
                Total Amount: ${totalAmount.toFixed(2)}
              </h2>

              <button
                onClick={handleCheckout}
                style={{
                  backgroundColor: '#2e7d32',
                  color: 'white',
                  padding: '12px 25px',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  margin: '10px'
                }}
              >
                Checkout
              </button>

              <Link to="/plants">
                <button style={{
                  backgroundColor: '#555',
                  color: 'white',
                  padding: '12px 25px',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  margin: '10px'
                }}>
                  Continue Shopping
                </button>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const buttonStyle = {
  backgroundColor: '#2e7d32',
  color: 'white',
  width: '35px',
  height: '35px',
  border: 'none',
  borderRadius: '5px',
  fontSize: '20px',
  cursor: 'pointer'
};

export default CartItem;
