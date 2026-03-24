import React from 'react';
import { Row, Col, Alert } from 'react-bootstrap';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, loading, error }) => {
  if (loading) {
    return (
      <Row className="g-4">
        {[...Array(8)].map((_, i) => (
          <Col key={i} sm={6} md={4} lg={3}>
            <div className="card h-100 shadow-sm border-0 rounded-3 placeholder-glow">
              <div className="card-img-top bg-light placeholder" style={{ height: '220px' }}></div>
              <div className="card-body d-flex flex-column p-4">
                <h5 className="card-title placeholder-glow mb-3"><span className="placeholder col-8 bg-secondary rounded"></span></h5>
                <p className="card-text placeholder-glow mb-4"><span className="placeholder col-12 bg-secondary rounded"></span><span className="placeholder col-10 bg-secondary rounded"></span></p>
                <div className="mt-auto d-flex justify-content-between">
                  <span className="placeholder col-4 bg-primary rounded px-2"></span>
                  <span className="placeholder col-5 bg-dark rounded px-3"></span>
                </div>
              </div>
            </div>
          </Col>
        ))}
      </Row>
    );
  }

  if (error) {
    return <Alert variant="danger" className="text-center shadow-sm rounded-3 py-4">{error}</Alert>;
  }

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-5 bg-white rounded-3 shadow-sm">
        <i className="bi bi-search display-1 text-muted mb-3 d-block"></i>
        <h4 className="fw-bold text-muted">No products found</h4>
        <p className="text-muted mb-0">Try adjusting your search or filters to find what you're looking for.</p>
      </div>
    );
  }

  return (
    <Row className="g-4">
      {products.map((product) => (
        <Col key={product.id} sm={6} md={6} lg={4} xl={3}>
          <ProductCard product={product} />
        </Col>
      ))}
    </Row>
  );
};

export default ProductGrid;
