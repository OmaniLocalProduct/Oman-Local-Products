import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, makePayment, clearMessage } from '../Features/ProductsSlice';
import { Container, Table, Button, Alert, Row, Col } from 'reactstrap';
import { Link } from 'react-router-dom';
import { decreaseQuantity } from '../Features/ProductsSlice';
import { increaseQuantity } from '../Features/ProductsSlice';

const Cart = () => {
  const cart = useSelector(state => state.products.cart);
  const paymentMessage = useSelector(state => state.products.paymentMessage);
  const dispatch = useDispatch();
  const totalAmount = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
 
  return (
    <Container>
      <Row>
        <Col>
          <h2 className='my-4'>Shopping Cart</h2>
         
          {paymentMessage && (
            <Alert color="success" toggle={() => dispatch(clearMessage())}>
              {paymentMessage}
            </Alert>
          )}
 
          {cart.length === 0 ? (
            <div className="text-center">
              <p>Your cart is empty</p>
              <Link to="/home">
                <Button color="primary">Continue Shopping</Button>
              </Link>
            </div>
          ) : (
            <>
              <Table responsive striped className="cart-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th>Action</th>
                  </tr>
                </thead>
 
                <tbody>
                  {cart.map(item => (
                    <tr key={item.id}>
                      <td>
                        <div className="d-flex align-items-center">
                          <img
                            src={item.image}
                            alt={item.name}
                            style={{
                              width: '60px',
                              height: '60px',
                              objectFit: 'cover',
                              marginRight: '15px',
                              borderRadius: '5px'
                            }}
                          />
                          <span className="fw-bold">{item.name}</span>
                        </div>
                      </td>
 
                      <td className="align-middle">
                        ${item.price.toFixed(3)}
                      </td>
                       {/* FIXED QUANTITY COLUMN */}
                      <td className="align-middle qty-column">
                        <div className="qty-wrapper">
 
                          <Button
                            color="secondary"
                            size="sm"
                            onClick={() => dispatch(decreaseQuantity(item.id))}
                            disabled={item.quantity <= 1}
                            className="qty-btn"
                          >
                            −
                          </Button>
 
                          <span className="qty-number">{item.quantity}</span>
 
                          <Button
                            color="secondary"
                            size="sm"
                            onClick={() => dispatch(increaseQuantity(item.id))}
                            className="qty-btn"
                          >
                            +
                          </Button>
 
                        </div>
                      </td>
 
                      <td className="align-middle fw-bold">
                        ${(item.price * item.quantity).toFixed(3)}
                      </td>
 
                      <td className="align-middle">
                        <Button
                          color="danger"
                          size="sm"
                          onClick={() => dispatch(removeFromCart(item.id))}
                          className="remove-btn"
                        >
                          Remove
                        </Button>
                      </td>
 
                    </tr>
                  ))}
                </tbody>
              </Table>
             
              <Row className="mt-4">
                <Col className="text-end">
                  <div className="total-section">
                    <h4 className="total-amount">Total: ${totalAmount.toFixed(3)}</h4>
                    <Button
                      color="success"
                      size="lg"
                      className="payment-btn"
                      onClick={() => dispatch(makePayment())}
                    >
                      Proceed To Payment
                    </Button>
                  </div>
                </Col>
              </Row>
            </>
          )}
        </Col>
      </Row>
    </Container>
  );
};
 
export default Cart;