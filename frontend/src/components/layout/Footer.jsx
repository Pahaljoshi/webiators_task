import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer-premium bg-dark text-white pt-5 mt-auto border-top border-white border-opacity-10">
      <Container className="pb-4">
        <Row className="gy-4">
          <Col lg={4} className="mb-4 pe-lg-5">
            <div className="d-flex align-items-center gap-2 mb-4">
              <div className="bg-gradient-primary rounded-circle d-flex align-items-center justify-content-center shadow-sm" style={{ width: '36px', height: '36px' }}>
                <i className="bi bi-lightning-charge-fill text-white fs-6"></i>
              </div>
              <span className="brand-font fw-bold fs-4 text-white text-gradient" style={{ letterSpacing: '-0.5px' }}>
                Elevate
              </span>
            </div>
            <p className="text-white text-opacity-50 fs-6 lh-lg mb-4">
              Curating the extraordinary since 2026. We source premium products that elevate your daily routine, combining flawless design with unmatched engineering.
            </p>
            <div className="d-flex gap-3 mt-4">
              <a href="#" className="text-white text-opacity-50 text-opacity-100-hover fs-5 transition"><i className="bi bi-instagram"></i></a>
              <a href="#" className="text-white text-opacity-50 text-opacity-100-hover fs-5 transition"><i className="bi bi-twitter-x"></i></a>
              <a href="#" className="text-white text-opacity-50 text-opacity-100-hover fs-5 transition"><i className="bi bi-linkedin"></i></a>
            </div>
          </Col>
          <Col sm={6} lg={2} className="mb-4">
            <h6 className="text-uppercase tracking-wider fw-bold text-white mb-4 small brand-font">Shop</h6>
            <ul className="list-unstyled d-flex flex-column gap-3">
              <li><Link to="/products?category=Electronics" className="text-white text-opacity-50 text-decoration-none hover-white transition">Electronics</Link></li>
              <li><Link to="/products?category=Clothing" className="text-white text-opacity-50 text-decoration-none hover-white transition">Apparel</Link></li>
              <li><Link to="/products?category=Books" className="text-white text-opacity-50 text-decoration-none hover-white transition">Literature</Link></li>
              <li><Link to="/products" className="text-white text-opacity-50 text-decoration-none hover-white transition">New Arrivals</Link></li>
            </ul>
          </Col>
          <Col sm={6} lg={2} className="mb-4">
            <h6 className="text-uppercase tracking-wider fw-bold text-white mb-4 small brand-font">Support</h6>
            <ul className="list-unstyled d-flex flex-column gap-3">
              <li><a href="#" className="text-white text-opacity-50 text-decoration-none hover-white transition">Help Center</a></li>
              <li><a href="#" className="text-white text-opacity-50 text-decoration-none hover-white transition">Track Order</a></li>
              <li><a href="#" className="text-white text-opacity-50 text-decoration-none hover-white transition">Returns</a></li>
              <li><a href="#" className="text-white text-opacity-50 text-decoration-none hover-white transition">Store Locator</a></li>
            </ul>
          </Col>
          <Col lg={4} className="mb-4">
            <h6 className="text-uppercase tracking-wider fw-bold text-white mb-4 small brand-font">Insider Access</h6>
            <p className="text-white text-opacity-50 mb-3 small">Sign up for exclusive offers, original stories, events and more.</p>
            <div className="input-group p-1 bg-white bg-opacity-10 rounded-pill mt-4 border border-white border-opacity-10">
              <input type="email" className="form-control bg-transparent border-0 text-white shadow-none ps-3 email-input" placeholder="Email Address" />
              <button className="btn btn-premium rounded-pill px-4" type="button">Join</button>
            </div>
          </Col>
        </Row>
      </Container>
      
      <div className="bg-black bg-opacity-25 py-3">
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="text-center text-md-start mb-2 mb-md-0">
              <span className="text-white text-opacity-25 small">&copy; {new Date().getFullYear()} Elevate Premium e-Commerce. All rights reserved.</span>
            </Col>
            <Col md={6} className="text-center text-md-end text-white text-opacity-25 small d-flex justify-content-center justify-content-md-end gap-3">
              <a href="#" className="text-inherit text-decoration-none">Privacy</a>
              <a href="#" className="text-inherit text-decoration-none">Terms</a>
              <a href="#" className="text-inherit text-decoration-none">Cookies</a>
            </Col>
          </Row>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;
