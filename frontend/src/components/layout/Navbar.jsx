import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Form, Badge, Button } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchKeyword } from '../../redux/slices/product/productSearch';
import { logout } from '../../redux/slices/authSlice';
import { toast } from 'react-toastify';

const AppNavbar = () => {
  const [keyword, setKeyword] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { cartItems } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);

  const isHomePage = location.pathname === '/';
  const isTransparent = isHomePage && !scrolled;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      dispatch(setSearchKeyword(keyword));
      navigate('/products');
    } else {
      dispatch(setSearchKeyword(''));
      navigate('/products');
    }
  };

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className={`glass-nav py-3 ${isTransparent ? 'bg-transparent' : 'bg-white shadow-sm'}`}
      style={{ backdropFilter: isTransparent ? 'none' : 'blur(15px)' }}
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2">
          <div className="bg-gradient-primary rounded-circle d-flex align-items-center justify-content-center shadow-sm" style={{ width: '40px', height: '40px' }}>
            <i className="bi bi-lightning-charge-fill text-white fs-5"></i>
          </div>
          <span className={`brand-font fw-bold fs-4 ${!isTransparent ? 'text-dark text-gradient' : 'text-white'} pe-2`} style={{ letterSpacing: '-0.5px', transition: 'color 0.3s' }}>
            Elevate
          </span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" className="border-0 shadow-none" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto ms-xl-4 gap-3 fw-medium">
            <Nav.Link as={Link} to="/" className={`${!isTransparent ? 'text-dark' : 'text-white opacity-75'} hover-primary px-3`} style={{ transition: 'color 0.3s' }}>Home</Nav.Link>
            <Nav.Link as={Link} to="/products" className={`${!isTransparent ? 'text-dark' : 'text-white opacity-75'} hover-primary px-3`} style={{ transition: 'color 0.3s' }}>Shop</Nav.Link>
            <Nav.Link as={Link} to="/products?category=Electronics" className={`${!isTransparent ? 'text-dark' : 'text-white opacity-75'} hover-primary px-3`} style={{ transition: 'color 0.3s' }}>Categories</Nav.Link>
            <Nav.Link as={Link} to="#contact" className={`${!isTransparent ? 'text-dark' : 'text-white opacity-75'} hover-primary px-3`} style={{ transition: 'color 0.3s' }}>Contact</Nav.Link>
          </Nav>

          <Form className="d-flex mx-auto my-3 my-lg-0" onSubmit={handleSearch} style={{ maxWidth: '400px', width: '100%' }}>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0 rounded-start-pill ps-4 text-muted border-light">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="search"
                className="form-control border-start-0 rounded-end-pill py-2 search-input shadow-none border-light"
                placeholder="Search premium products..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
          </Form>

          <Nav className="ms-auto align-items-center gap-2 mt-3 mt-lg-0">
            {userInfo ? (
              <div className="d-flex align-items-center gap-3 me-3">
                <span className={`fw-bold ${!isTransparent ? 'text-primary' : 'text-white'}`}>
                  Hello, {userInfo.name.split(' ')[0]}
                </span>
                <Button
                  variant="link"
                  className={`p-0 text-decoration-none fw-medium ${!isTransparent ? 'text-danger' : 'text-white opacity-75'} hover-primary`}
                  onClick={() => { dispatch(logout()); toast.info('You have been signed out. See you soon! 👋'); }}
                >
                  Logout
                </Button>
              </div>
            ) : (
              <Link to="/login" className={`btn ${!isTransparent ? 'btn-outline-dark' : 'btn-outline-light'} rounded-pill px-4 fw-medium border-2`} style={{ transition: 'all 0.3s' }}>
                Sign In
              </Link>
            )}
            <Link
              to="/cart"
              className="btn btn-premium px-4 d-flex align-items-center gap-2 position-relative"
            >
              <i className="bi bi-bag-fill"></i>
              <span>Cart</span>
              <Badge pill bg="light" text="primary" className="ms-1 shadow-sm">{cartItems.reduce((acc, item) => acc + item.qty, 0)}</Badge>
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
