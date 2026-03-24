import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Button, Badge, Spinner, Alert, Form } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductDetails, clearProductDetails } from '../../redux/slices/product';
import { addToCart } from '../../redux/slices/cartSlice';

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { product, loading, error } = useSelector((state) => state.productDetails);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    dispatch(fetchProductDetails(id));
    return () => {
      dispatch(clearProductDetails());
    };
  }, [dispatch, id]);

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty }));
    // Optional placeholder: logic to open cart drawer or toast could happen here
  };

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center min-vh-50">
      <div className="text-center">
        <Spinner animation="border" variant="primary" style={{ width: '3rem', height: '3rem' }} />
        <p className="mt-3 text-muted fw-medium fs-5">Loading product details...</p>
      </div>
    </div>
  );

  if (error) return (
    <Container className="my-5">
      <Alert variant="danger" className="shadow-sm rounded-3 py-4 text-center">
        <i className="bi bi-exclamation-triangle display-4 text-danger mb-3 d-block"></i>
        <h4 className="fw-bold text-danger mb-2">Error Loading Product</h4>
        <p className="mb-0">{error}</p>
        <Button as={Link} to="/products" variant="outline-danger" className="mt-3 rounded-pill px-4">Return to Products</Button>
      </Alert>
    </Container>
  );

  if (!product) return null;

  return (
    <div className="bg-light py-5 min-vh-100 mt-5">
      <Container>
        {/* Breadcrumb */}
        <nav aria-label="breadcrumb" className="mb-4 bg-white p-3 rounded-3 shadow-sm border px-4">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item"><Link to="/" className="text-decoration-none text-muted">Home</Link></li>
            <li className="breadcrumb-item"><Link to="/products" className="text-decoration-none text-muted">Products</Link></li>
            {product.category_name && (
              <li className="breadcrumb-item"><Link to={`/products?category=${product.category_name}`} className="text-decoration-none text-muted">{product.category_name}</Link></li>
            )}
            <li className="breadcrumb-item active fw-bold text-dark text-truncate" style={{ maxWidth: '200px' }} aria-current="page">{product.name}</li>
          </ol>
        </nav>

        <div className="bg-white rounded-4 shadow-sm border p-0 overflow-hidden mb-5">
          <Row className="g-0">
            {/* Image Gallery Column */}
            <Col md={6} className="bg-white border-end position-relative">
              <div className="p-4 p-md-5 d-flex align-items-center justify-content-center" style={{ minHeight: '500px' }}>
                <img
                  src={product.image_url || 'https://via.placeholder.com/600x600.png?text=No+Image'}
                  alt={product.name}
                  className="img-fluid object-fit-contain"
                  style={{ maxHeight: '450px', transition: 'transform 0.3s ease' }}
                />
              </div>

              {/* Image Badges */}
              {product.stock > 0 && product.stock <= 5 && (
                <Badge bg="warning" text="dark" className="position-absolute top-0 start-0 m-4 px-3 py-2 fs-6 shadow-sm rounded-pill">
                  Only {product.stock} left in stock!
                </Badge>
              )}
              {product.stock === 0 && (
                <Badge bg="danger" className="position-absolute top-0 start-0 m-4 px-3 py-2 fs-6 shadow-sm rounded-pill">
                  Out of Stock
                </Badge>
              )}

              {/* Thumbnail strip (mockup) */}
              <div className="d-flex justify-content-center gap-2 pb-4 px-4 overflow-auto mt-n4">
                {[1, 2, 3, 4].map(idx => (
                  <div key={idx} className={`border rounded-2 overflow-hidden ${idx === 1 ? 'border-primary border-2 shadow-sm' : 'border-light'} opacity-${idx === 1 ? '100' : '50 bg-light'}`} style={{ width: '60px', height: '60px', cursor: 'pointer' }}>
                    <img src={product.image_url || 'https://via.placeholder.com/600x600.png'} alt=" thumb" className="w-100 h-100 object-fit-cover" />
                  </div>
                ))}
              </div>
            </Col>

            {/* Product Info Column */}
            <Col md={6} className="p-4 p-lg-5">
              <div className="d-flex flex-column h-100">

                {/* Header info */}
                <div className="mb-4">
                  {product.category_name && (
                    <Badge bg="primary" className="mb-2 fw-normal px-2 bg-opacity-10 text-primary border border-primary border-opacity-25 rounded-pill">
                      {product.category_name}
                    </Badge>
                  )}
                  <h1 className="fw-bold mb-2 text-dark lh-tight">{product.name}</h1>

                  <div className="d-flex align-items-center gap-2 mb-3">
                    <div className="text-warning">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-half"></i>
                    </div>
                    <span className="text-muted small">(4.5/5 from 124 reviews)</span>
                  </div>

                  <div className="d-flex align-items-baseline gap-3 mb-4">
                    <span className="display-5 fw-bold text-primary">₹{Number(product.price).toFixed(2)}</span>
                    <span className="text-muted text-decoration-line-through fs-5">₹{(Number(product.price) * 1.25).toFixed(2)}</span>
                    <Badge bg="success" className="rounded-pill p-2 px-3 fw-medium">Save 25%</Badge>
                  </div>

                  <p className="text-muted lh-lg mb-4" style={{ fontSize: '1.05rem' }}>{product.description}</p>
                </div>

                <hr className="text-muted opacity-25" />

                {/* Purchase area */}
                <div className="mt-auto pt-3">
                  <div className="d-flex align-items-center mb-4">
                    <span className={`fw-medium me-3 ${product.stock > 0 ? 'text-success' : 'text-danger'}`}>
                      <i className={`bi ms-1 ${product.stock > 0 ? 'bi-check-circle-fill' : 'bi-x-circle-fill'} me-1`}></i>
                      {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                    </span>
                  </div>

                  {product.stock > 0 && (
                    <div className="d-flex flex-column flex-sm-row gap-3 mb-4">
                      <div className="d-flex align-items-center border rounded-pill px-3 py-2 bg-light shadow-sm" style={{ width: 'fit-content' }}>
                        <Button
                          variant="link"
                          className="p-0 text-dark text-decoration-none shadow-none"
                          onClick={() => setQty(q => Math.max(1, q - 1))}
                        >
                          <i className="bi bi-dash fs-4"></i>
                        </Button>
                        <span className="fs-5 fw-bold px-4">{qty}</span>
                        <Button
                          variant="link"
                          className="p-0 text-dark text-decoration-none shadow-none"
                          onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                        >
                          <i className="bi bi-plus fs-4"></i>
                        </Button>
                      </div>

                      <Button
                        onClick={addToCartHandler}
                        className="flex-grow-1 rounded-pill shadow fs-5 py-2 fw-bold btn-primary position-relative overflow-hidden"
                      >
                        <i className="bi bi-cart-plus me-2 fs-4"></i> Add to Cart
                      </Button>

                      <Button variant="outline-dark" className="rounded-circle d-flex align-items-center justify-content-center shadow-sm" style={{ width: '54px', height: '54px' }}>
                        <i className="bi bi-heart fs-4"></i>
                      </Button>
                    </div>
                  )}

                  <div className="d-flex align-items-center gap-4 text-muted small mt-4 pt-3 border-top">
                    <div><i className="bi bi-truck fs-5 text-primary me-2"></i> Free Shipping</div>
                    <div><i className="bi bi-shield-check fs-5 text-primary me-2"></i> 30-Day Returns</div>
                    <div><i className="bi bi-lock fs-5 text-primary me-2"></i> Secure Payment</div>
                  </div>
                </div>

              </div>
            </Col>
          </Row>
        </div>

        {/* Product Details Tabs */}
        <div className="bg-white rounded-3 shadow-sm border p-4 mb-5">
          <ul className="nav nav-pills nav-fill mb-4 border-bottom pb-3">
            <li className="nav-item">
              <button className={`nav-link fw-bold ${activeTab === 'description' ? 'active rounded-pill shadow-sm' : 'text-dark'}`} onClick={() => setActiveTab('description')}>Description</button>
            </li>
            <li className="nav-item">
              <button className={`nav-link fw-bold ${activeTab === 'specifications' ? 'active rounded-pill shadow-sm' : 'text-dark'}`} onClick={() => setActiveTab('specifications')}>Specifications</button>
            </li>
            <li className="nav-item">
              <button className={`nav-link fw-bold ${activeTab === 'reviews' ? 'active rounded-pill shadow-sm' : 'text-dark'}`} onClick={() => setActiveTab('reviews')}>Reviews (124)</button>
            </li>
          </ul>

          <div className="p-3">
            {activeTab === 'description' && (
              <div className="animate__animated animate__fadeIn">
                <h4 className="fw-bold mb-3">Product Overview</h4>
                <p className="text-muted lh-lg mb-4">{product.description}</p>
                <p className="text-muted lh-lg">Experience the next generation of premium quality with the {product.name}. Designed with meticulous attention to detail and crafted from the finest materials, this product delivers exceptional performance and unmatched durability. Whether you're upgrading your essentials or looking for the perfect gift, this seamlessly blends style and functionality to exceed your expectations.</p>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="animate__animated animate__fadeIn">
                <h4 className="fw-bold mb-4">Technical Specifications</h4>
                <Row>
                  <Col md={6}>
                    <table className="table table-borderless table-striped">
                      <tbody>
                        <tr><th className="text-muted fw-medium w-50 pe-3 text-end">Brand Type</th><td className="fw-bold text-dark w-50">Premium Generic</td></tr>
                        <tr><th className="text-muted fw-medium w-50 pe-3 text-end">Model Year</th><td className="fw-bold text-dark w-50">2023</td></tr>
                        <tr><th className="text-muted fw-medium w-50 pe-3 text-end">Item Weight</th><td className="fw-bold text-dark w-50">1.5 lbs</td></tr>
                      </tbody>
                    </table>
                  </Col>
                  <Col md={6}>
                    <table className="table table-borderless table-striped">
                      <tbody>
                        <tr><th className="text-muted fw-medium w-50 pe-3 text-end">Dimensions</th><td className="fw-bold text-dark w-50">10 x 5 x 2 in</td></tr>
                        <tr><th className="text-muted fw-medium w-50 pe-3 text-end">Color</th><td className="fw-bold text-dark w-50">Standard Edition</td></tr>
                        <tr><th className="text-muted fw-medium w-50 pe-3 text-end">Warranty</th><td className="fw-bold text-dark w-50">1 Year Limited</td></tr>
                      </tbody>
                    </table>
                  </Col>
                </Row>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="animate__animated animate__fadeIn text-center py-4">
                <div className="display-1 text-warning mb-2">★★★★½</div>
                <h3 className="fw-bold">4.5 out of 5 stars</h3>
                <p className="text-muted mb-4">Based on 124 customer reviews</p>
                <Button variant="outline-dark" className="rounded-pill px-4 fw-bold shadow-sm">Write a Review</Button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ProductDetails;
