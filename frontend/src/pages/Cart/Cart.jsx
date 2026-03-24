import React from 'react';
import { Container, Row, Col, Button, Image, ListGroup, Card } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { addToCart, removeFromCart } from '../../redux/slices/cartSlice';
import { toast } from 'react-toastify';

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems } = useSelector((state) => state.cart);

  const updateQtyHandler = (item, qtyDelta) => {
    dispatch(addToCart({ ...item, qty: qtyDelta }));
  };

  const removeFromCartHandler = (id, name) => {
    dispatch(removeFromCart(id));
    toast.warn(`"${name}" removed from cart.`, { autoClose: 2000 });
  };

  const checkoutHandler = () => {
    navigate('/login?redirect=shipping');
  };

  return (
    <div className="bg-light min-vh-100 py-5 mt-5">
      <Container>
        <h2 className="display-6 brand-font fw-bold text-dark mb-4 mt-5">Shopping Cart</h2>
        
        {cartItems.length === 0 ? (
          <div className="text-center py-5 bg-white rounded-4 shadow-sm border mt-4">
            <div className="display-1 text-muted mb-3"><i className="bi bi-cart-x"></i></div>
            <h3 className="fw-bold mb-3">Your Cart is Empty</h3>
            <p className="text-muted mb-4 fs-5">Looks like you haven't added anything to your cart yet.</p>
            <Button as={Link} to="/products" className="btn-premium px-5 py-3 rounded-pill fs-5">
              Explore Premium Products
            </Button>
          </div>
        ) : (
          <Row className="g-4">
            <Col lg={8}>
              <div className="bg-white rounded-4 shadow-sm border overflow-hidden p-0">
                <ListGroup variant="flush">
                  {cartItems.map((item) => (
                    <ListGroup.Item key={item.id} className="p-4 border-bottom">
                      <Row className="align-items-center">
                        <Col md={2} className="text-center mb-3 mb-md-0">
                          <Link to={`/products/${item.id}`}>
                            <div className="bg-light rounded-3 p-2 overflow-hidden position-relative" style={{ height: '90px', width: '90px', margin: '0 auto' }}>
                              <Image src={item.image_url || 'https://via.placeholder.com/150'} alt={item.name} className="w-100 h-100 object-fit-cover" />
                            </div>
                          </Link>
                        </Col>
                        <Col md={4} className="mb-3 mb-md-0">
                          <Link to={`/products/${item.id}`} className="text-dark fw-bold text-decoration-none fs-5 hover-primary d-block mb-1 text-truncate">
                            {item.name}
                          </Link>
                          <span className="text-muted small">Category: {item.category_name || 'Premium'}</span>
                        </Col>
                        <Col md={2} className="mb-3 mb-md-0 text-md-center">
                          <span className="fs-5 fw-bold font-monospace">₹{Number(item.price).toFixed(2)}</span>
                        </Col>
                        <Col md={3} className="mb-3 mb-md-0">
                          <div className="d-flex align-items-center justify-content-center border rounded-pill bg-light mx-auto" style={{ maxWidth: '120px' }}>
                            <Button 
                              variant="link" 
                              className="text-dark text-decoration-none p-1 shadow-none"
                              onClick={() => {
                                if (item.qty > 1) {
                                  updateQtyHandler(item, -1);
                                }
                              }}
                            >
                              <i className="bi bi-dash fs-5"></i>
                            </Button>
                            <span className="fw-bold px-3">{item.qty}</span>
                            <Button 
                              variant="link" 
                              className="text-dark text-decoration-none p-1 shadow-none"
                              onClick={() => updateQtyHandler(item, 1)}
                              disabled={item.qty >= item.stock}
                            >
                              <i className="bi bi-plus fs-5"></i>
                            </Button>
                          </div>
                        </Col>
                        <Col md={1} className="text-center">
                          <Button variant="light" className="text-danger border-0 rounded-circle shadow-sm" onClick={() => removeFromCartHandler(item.id, item.name)}>
                            <i className="bi bi-trash fs-5"></i>
                          </Button>
                        </Col>
                      </Row>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </div>
            </Col>

            <Col lg={4}>
              <Card className="border-0 shadow-sm rounded-4 sticky-top" style={{ top: '100px', zIndex: 1 }}>
                <Card.Body className="p-4 p-lg-5">
                  <h4 className="fw-bold brand-font mb-4">Order Summary</h4>
                  <div className="d-flex justify-content-between mb-3 text-muted">
                    <span>Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)} items)</span>
                    <span className="fw-medium text-dark font-monospace">₹{cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-3 text-muted">
                    <span>Shipping</span>
                    <span className="text-success fw-medium">Free Express</span>
                  </div>
                  <div className="d-flex justify-content-between mb-4 text-muted">
                    <span>Tax Estimate (18%)</span>
                    <span className="fw-medium text-dark font-monospace">₹{(cartItems.reduce((acc, item) => acc + item.qty * item.price, 0) * 0.18).toFixed(2)}</span>
                  </div>
                  
                  <hr className="opacity-25 my-4" />
                  
                  <div className="d-flex justify-content-between mb-5 align-items-center">
                    <span className="fs-5 fw-bold text-dark">Total</span>
                    <span className="fs-3 fw-bold text-primary font-monospace">
                      ₹{(cartItems.reduce((acc, item) => acc + item.qty * item.price, 0) * 1.18).toFixed(2)}
                    </span>
                  </div>

                  <Button 
                    className="btn-premium w-100 py-3 rounded-pill fs-5"
                    disabled={cartItems.length === 0}
                    onClick={checkoutHandler}
                  >
                    Proceed to Checkout <i className="bi bi-arrow-right-short ms-1 align-middle fs-4"></i>
                  </Button>

                  <div className="mt-4 text-center text-muted small">
                    <i className="bi bi-shield-lock-fill text-success me-1"></i> Secure 256-bit SSL Encryption
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}
      </Container>
    </div>
  );
};

export default Cart;
