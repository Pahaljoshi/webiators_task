import React, { useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../../redux/slices/product';
import Hero from '../../components/layout/Hero';
import ProductGrid from '../../components/product/ProductGrid';
import { Link } from 'react-router-dom';

const Home = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.productList);

  useEffect(() => {
    dispatch(fetchProducts({ limit: 8 }));
  }, [dispatch]);

  const categories = [
    { name: 'Latest Tech', subtitle: 'Gadgets & Audio', icon: 'bi-earbuds', link: '/products?category=Electronics', bg: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)' },
    { name: 'Fashion', subtitle: 'Summer Drops', icon: 'bi-handbag', link: '/products?category=Clothing', bg: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)' },
    { name: 'Literature', subtitle: 'Bestsellers', icon: 'bi-book-half', link: '/products?category=Books', bg: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' },
    { name: 'Home Living', subtitle: 'Minimalist Decor', icon: 'bi-lamp', link: '/products?category=Home', bg: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' },
  ];

  return (
    <div className="bg-light-bg overflow-hidden">
      <Hero />
      
      {/* Categories Section */}
      <Container className="my-5 py-5 position-relative z-3" style={{ marginTop: '-80px' }}>
        <Row className="g-4">
          {categories.map((cat, idx) => (
            <Col key={idx} xs={12} sm={6} lg={3}>
              <Link to={cat.link} className="text-decoration-none">
                <div 
                  className="category-card p-4 text-white shadow-lg d-flex flex-column justify-content-between"
                  style={{ background: cat.bg, height: '220px', transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)' }}
                >
                  <div className="d-flex justify-content-between align-items-start z-2">
                    <span className="fs-1 opacity-75"><i className={`bi ${cat.icon}`}></i></span>
                    <i className="bi bi-arrow-up-right fs-4 opacity-50 product-card-arrow transition"></i>
                  </div>
                  <div className="z-2">
                    <p className="small text-white text-opacity-75 mb-1 text-uppercase tracking-wider fw-bold">{cat.subtitle}</p>
                    <h3 className="fw-bold mb-0 brand-font">{cat.name}</h3>
                  </div>
                </div>
              </Link>
            </Col>
          ))}
        </Row>
      </Container>
      
      {/* Trending Section */}
      <Container className="my-5 py-5">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-5">
          <div className="mb-4 mb-md-0">
            <span className="text-primary fw-bold text-uppercase tracking-wider small d-block mb-2"><i className="bi bi-fire text-danger"></i> Hot Right Now</span>
            <h2 className="display-5 brand-font fw-bold mb-0 text-dark">Trending This Week</h2>
            <p className="text-muted fs-5 mt-2 max-w-2xl">The most sought-after pieces, handpicked by our curators for your elevated lifestyle.</p>
          </div>
          <Link to="/products" className="btn btn-outline-dark rounded-pill px-4 py-2 fw-medium border-2 d-inline-flex align-items-center gap-2">
            View Collection <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
        
        {/* Dynamic Product Grid */}
        <ProductGrid products={products} loading={loading} error={error} />
      </Container>
      
      {/* Immersive Promotional Banner */}
      <div className="position-relative py-5 my-5 overflow-hidden">
        <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark z-0" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=2000&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed', opacity: 0.8 }}></div>
        <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-75 z-0"></div>
        
        <Container className="position-relative z-1 py-5 my-5">
          <Row className="justify-content-center text-center">
            <Col lg={8}>
              <span className="badge bg-primary bg-opacity-25 text-white border border-primary border-opacity-50 rounded-pill px-4 py-2 mb-4 d-inline-block fs-6 tracking-wide text-uppercase">Exclusive Drop</span>
              <h2 className="display-3 brand-font fw-bold text-white mb-4 text-shadow">The Minimalist Collection</h2>
              <p className="lead text-white text-opacity-75 mb-5 fs-4 fw-light">Sleek, refined, and undeniably modern. Experience our latest capsule designed to simplify and elevate your daily routine.</p>
              <div className="d-flex justify-content-center gap-4">
                <Link to="/products" className="btn btn-light btn-lg rounded-pill px-5 fw-bold shadow-lg">Shop The Drop</Link>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Value Propositions */}
      <Container className="mb-5 pb-5">
        <Row className="g-4 text-center">
          <Col md={4}>
            <div className="p-4 bg-white rounded-4 shadow-sm h-100">
              <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-inline-flex justify-content-center align-items-center mb-4" style={{ width: '80px', height: '80px' }}>
                <i className="bi bi-box-seam display-5"></i>
              </div>
              <h4 className="fw-bold brand-font mb-3">Premium Packaging</h4>
              <p className="text-muted">Every order arrives in our signature eco-friendly, luxury unboxing experience.</p>
            </div>
          </Col>
          <Col md={4}>
            <div className="p-4 bg-white rounded-4 shadow-sm h-100">
              <div className="bg-success bg-opacity-10 text-success rounded-circle d-inline-flex justify-content-center align-items-center mb-4" style={{ width: '80px', height: '80px' }}>
                <i className="bi bi-truck display-5"></i>
              </div>
              <h4 className="fw-bold brand-font mb-3">Global Express Delivery</h4>
              <p className="text-muted">Complimentary express shipping on all orders over ₹20,000 worldwide.</p>
            </div>
          </Col>
          <Col md={4}>
            <div className="p-4 bg-white rounded-4 shadow-sm h-100">
              <div className="bg-warning bg-opacity-10 text-warning rounded-circle d-inline-flex justify-content-center align-items-center mb-4" style={{ width: '80px', height: '80px' }}>
                <i className="bi bi-shield-check display-5"></i>
              </div>
              <h4 className="fw-bold brand-font mb-3">Authenticity Guarantee</h4>
              <p className="text-muted">All our products are 100% authentic and backed by our lifetime warranty.</p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;
