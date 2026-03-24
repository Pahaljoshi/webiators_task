import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="hero-wrapper text-white position-relative">
      <div className="hero-blob hero-blob-1"></div>
      <div className="hero-blob hero-blob-2"></div>
      
      <Container className="position-relative" style={{ zIndex: 10, marginTop: '80px' }}>
        <Row className="align-items-center justify-content-between">
          <Col lg={6} className="mb-5 mb-lg-0 pe-lg-5">
            <span className="badge bg-white bg-opacity-25 border border-white border-opacity-25 rounded-pill px-3 py-2 mb-4 d-inline-flex align-items-center gap-2 animate__animated animate__fadeInDown">
              <span className="spinner-grow spinner-grow-sm text-info bg-white" style={{ width: '8px', height: '8px' }}></span>
              New Collection 2026
            </span>
            <h1 className="display-2 brand-font fw-bold mb-4 lh-1 shadow-sm-text animate__animated animate__fadeInUp">
              Curating <br/>
              <span style={{ color: 'transparent', WebkitTextStroke: '2px white' }}>The Future</span> <br/>
              Of Premium.
            </h1>
            <p className="lead mb-5 fw-light text-white text-opacity-75 fs-4 animate__animated animate__fadeInUp" style={{ animationDelay: '0.1s' }}>
              Exceptional quality meets visionary design. Discover products engineered for the extraordinary lifestyle.
            </p>
            <div className="d-flex flex-wrap gap-3 animate__animated animate__fadeInUp" style={{ animationDelay: '0.2s' }}>
              <Link to="/products" className="btn btn-premium rounded-pill px-5 py-3 shadow-lg fs-5 fw-bold d-inline-flex align-items-center justify-content-center">
                Explore Now <i className="bi bi-arrow-right-short ms-2 fs-4"></i>
              </Link>
              <Link to="/products?category=Electronics" className="btn btn-outline-light rounded-pill px-5 py-3 fs-5 fw-bold d-inline-flex align-items-center justify-content-center border-2">
                View Tech
              </Link>
            </div>
            
            {/* Trusted by section */}
            <div className="mt-5 pt-4 border-top border-white border-opacity-10 animate__animated animate__fadeInUp" style={{ animationDelay: '0.3s' }}>
              <p className="small text-white text-opacity-50 text-uppercase tracking-wider fw-bold mb-3">Recognized Quality</p>
              <div className="d-flex gap-4 opacity-50 fs-3">
                <i className="bi bi-apple"></i>
                <i className="bi bi-google"></i>
                <i className="bi bi-microsoft"></i>
                <i className="bi bi-meta"></i>
              </div>
            </div>
          </Col>
          
          <Col lg={6} className="d-none d-lg-block">
            <div className="position-relative animate-float d-flex justify-content-end">
              {/* Main floating card */}
              <div className="bg-white p-4 rounded-4 shadow-lg position-relative z-3 w-75" style={{ transform: 'rotate(2deg)' }}>
                <div className="overflow-hidden rounded-3 mb-3" style={{ height: '350px' }}>
                  <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop" alt="Premium Headphones" className="w-100 h-100 object-fit-cover" />
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h5 className="fw-bold text-dark mb-0">Sony WH-1000XM5</h5>
                    <p className="text-muted small mb-0">Noise Cancelling Pro</p>
                  </div>
                  <div className="btn btn-dark rounded-circle d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px' }}>
                    <i className="bi bi-bag-plus"></i>
                  </div>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
      
      {/* Decorative Bottom Wave */}
      <div className="position-absolute bottom-0 w-100">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,42.7C1120,32,1280,32,1360,32L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" fill="var(--light-bg)" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;
