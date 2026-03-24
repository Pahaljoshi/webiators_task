import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Pagination, Form, Button, Offcanvas } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { fetchProducts, setCategoryFilter } from '../../redux/slices/product';
import ProductGrid from '../../components/product/ProductGrid';
import ProductFilter from '../../components/product/ProductFilter';

const useQuery = () => {
  return new URLSearchParams(useLocation().search);
};

const ProductList = () => {
  const dispatch = useDispatch();
  const query = useQuery();
  const urlCategory = query.get('category');

  const { products, loading, error, page, pages, total } = useSelector((state) => state.productList);
  const { keyword, category, minPrice, maxPrice } = useSelector((state) => state.productSearch);
  const [sortOption, setSortOption] = useState('Newest');
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  const handleCloseMobileFilter = () => setShowMobileFilter(false);
  const handleShowMobileFilter = () => setShowMobileFilter(true);

  // Synchronize URL category with Redux state
  useEffect(() => {
    if (urlCategory) {
      dispatch(setCategoryFilter(urlCategory));
    }
  }, [urlCategory, dispatch]);

  // Combined fetch effect - This is the single source of truth for fetching
  useEffect(() => {
    const fetchParams = {
      keyword,
      category: urlCategory || category,
      minPrice,
      maxPrice,
      page: 1 // Always reset to page 1 when filters change
    };
    
    dispatch(fetchProducts(fetchParams));
  }, [dispatch, keyword, urlCategory, category, minPrice, maxPrice]);

  const handlePageChange = (newPage) => {
    dispatch(fetchProducts({ 
      keyword, 
      category: urlCategory || category, 
      minPrice, 
      maxPrice, 
      page: newPage 
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-light min-vh-100 py-4 mt-5">
      <Container>
        {/* Header Breadcrumb/Title Area */}
        <div className="bg-white p-4 rounded-4 shadow-sm border mb-4 mt-5 position-relative overflow-hidden">
          <div className="position-absolute top-0 start-0 w-100 h-100 bg-gradient-primary opacity-05"></div>
          <Row className="align-items-center position-relative">
            <Col md={6}>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb mb-1">
                  <li className="breadcrumb-item"><a href="/" className="text-decoration-none text-muted">Home</a></li>
                  <li className="breadcrumb-item active fw-medium text-primary" aria-current="page">Products</li>
                </ol>
              </nav>
              <h2 className="mb-0 fw-bold outfit-font">
                {keyword ? `Search: "${keyword}"` : category ? `${category}` : 'Explore All Products'}
              </h2>
              <span className="text-muted small mt-1 d-block fw-medium">{total} items premium products found</span>
            </Col>
            <Col md={6} className="d-flex justify-content-md-end mt-3 mt-md-0">
              <div className="d-flex align-items-center gap-2 bg-light p-2 rounded-pill border shadow-sm">
                <span className="text-muted small px-2 fw-semibold d-none d-sm-inline text-uppercase" style={{ fontSize: '0.7rem', letterSpacing: '1px' }}>Sort by:</span>
                <Form.Select
                  size="sm"
                  className="border-0 bg-transparent shadow-none fw-bold text-dark"
                  style={{ width: '150px', cursor: 'pointer', fontSize: '0.85rem' }}
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                >
                  <option>Newest First</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Best Rating</option>
                </Form.Select>
              </div>
            </Col>
          </Row>
        </div>

        <Row className="g-4">
          {/* Sidebar Filter - Desktop */}
          <Col lg={3} className="d-none d-lg-block">
            <div className="position-sticky" style={{ top: '100px' }}>
              <ProductFilter />
            </div>
          </Col>

          {/* Product Grid Area */}
          <Col lg={9}>
            {/* Mobile Filter Toggle & Stats */}
            <div className="d-lg-none mb-4 d-flex justify-content-between align-items-center bg-white p-3 rounded-4 shadow-sm border">
              <div>
                <span className="text-muted small fw-medium">Showing </span>
                <span className="fw-bold">{products.length}</span>
                <span className="text-muted small fw-medium"> of </span>
                <span className="fw-bold">{total}</span>
              </div>
              <Button
                variant="white"
                className="btn-premium btn-sm px-4 d-flex align-items-center gap-2"
                onClick={handleShowMobileFilter}
              >
                <i className="bi bi-sliders2"></i> <span>Filters</span>
              </Button>
            </div>

            <ProductGrid products={products} loading={loading} error={error} />

            {!loading && pages > 1 && (
              <div className="d-flex justify-content-center mt-5 mb-4">
                <Pagination className="shadow-sm rounded-pill overflow-hidden border-0">
                  <Pagination.First onClick={() => handlePageChange(1)} disabled={page === 1} className="border-0" />
                  <Pagination.Prev onClick={() => handlePageChange(page - 1)} disabled={page === 1} className="border-0" />
                  {[...Array(pages).keys()].map((p) => (
                    <Pagination.Item 
                      key={p + 1} 
                      active={p + 1 === page} 
                      onClick={() => handlePageChange(p + 1)}
                      className="border-0"
                    >
                      {p + 1}
                    </Pagination.Item>
                  ))}
                  <Pagination.Next onClick={() => handlePageChange(page + 1)} disabled={page === pages} className="border-0" />
                  <Pagination.Last onClick={() => handlePageChange(pages)} disabled={page === pages} className="border-0" />
                </Pagination>
              </div>
            )}
          </Col>
        </Row>
      </Container>

      {/* Mobile Filter Offcanvas */}
      <Offcanvas show={showMobileFilter} onHide={handleCloseMobileFilter} placement="end" className="rounded-start-4">
        <Offcanvas.Header closeButton className="border-bottom px-4">
          <Offcanvas.Title className="fw-bold outfit-font"><i className="bi bi-funnel me-2"></i>Filters</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="p-0">
          <div className="p-3">
            <ProductFilter onApply={() => setShowMobileFilter(false)} />
          </div>
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  );
};

export default ProductList;

