import React, { useEffect, useState } from 'react';
import { Form, Button, Accordion, Badge } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { setCategoryFilter, setPriceFilter, clearFilters } from '../../redux/slices/product';
import { getCategories } from '../../services/productService';

const ProductFilter = ({ onApply }) => {
  const dispatch = useDispatch();
  const { category, minPrice, maxPrice } = useSelector((state) => state.productSearch);
  const [categories, setCategories] = useState([]);
  const [localMin, setLocalMin] = useState(minPrice);
  const [localMax, setLocalMax] = useState(maxPrice);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCats = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error('Failed to fetch categories', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCats();
  }, []);

  useEffect(() => {
    setLocalMin(minPrice);
    setLocalMax(maxPrice);
  }, [minPrice, maxPrice]);

  const handleApplyFilter = () => {
    dispatch(setPriceFilter({ minPrice: localMin, maxPrice: localMax }));
    if (onApply) onApply(); // Close mobile drawer if applicable
  };

  const handleCategoryChange = (e) => {
    const newCategory = e.target.value;
    dispatch(setCategoryFilter(newCategory));
    // No need to fetch here, ProductList's useEffect will catch the change
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
    setLocalMin('');
    setLocalMax('');
    if (onApply) onApply();
  };

  return (
    <div className="product-filter shadow-sm p-4 bg-white rounded-4 border">
      <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
        <h5 className="mb-0 fw-bold outfit-font text-dark"><i className="bi bi-funnel text-primary me-2"></i>Filters</h5>
        <Button 
          variant="link" 
          size="sm" 
          onClick={handleClearFilters} 
          className="text-danger p-0 text-decoration-none shadow-none fw-semibold"
        >
          <i className="bi bi-arrow-counterclockwise"></i> Reset
        </Button>
      </div>
      
      <Accordion defaultActiveKey={['0', '1']} alwaysOpen flush className="filter-accordion">
        <Accordion.Item eventKey="0" className="border-0 mb-3">
          <Accordion.Header className="fw-bold text-dark px-0">Category</Accordion.Header>
          <Accordion.Body className="px-0 py-2">
            {loading ? (
              <div className="text-center py-2">
                <div className="spinner-border spinner-border-sm text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : (
              <div className="category-select-wrapper">
                <Form.Select 
                  value={category} 
                  onChange={handleCategoryChange}
                  className="form-select-lg border-2 rounded-3 shadow-none border-light bg-light fw-medium"
                  style={{ fontSize: '0.95rem' }}
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.name}>{cat.name}</option>
                  ))}
                </Form.Select>
              </div>
            )}
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="1" className="border-0">
          <Accordion.Header className="fw-bold text-dark px-0">Price Range</Accordion.Header>
          <Accordion.Body className="px-0 py-2">
            <Form className="d-flex flex-column gap-3">
              <div className="row g-2">
                <div className="col-6">
                  <Form.Group>
                    <Form.Label className="small mb-1 fw-bold text-muted text-uppercase" style={{ fontSize: '0.65rem' }}>Min (₹)</Form.Label>
                    <Form.Control
                      type="number"
                      placeholder="Min"
                      value={localMin}
                      onChange={(e) => setLocalMin(e.target.value)}
                      className="form-control-lg border-2 rounded-3 shadow-none border-light bg-light fw-bold text-dark"
                      style={{ fontSize: '0.9rem' }}
                    />
                  </Form.Group>
                </div>
                <div className="col-6">
                  <Form.Group>
                    <Form.Label className="small mb-1 fw-bold text-muted text-uppercase" style={{ fontSize: '0.65rem' }}>Max (₹)</Form.Label>
                    <Form.Control
                      type="number"
                      placeholder="Max"
                      value={localMax}
                      onChange={(e) => setLocalMax(e.target.value)}
                      className="form-control-lg border-2 rounded-3 shadow-none border-light bg-light fw-bold text-dark"
                      style={{ fontSize: '0.9rem' }}
                    />
                  </Form.Group>
                </div>
              </div>
              <Button 
                variant="dark" 
                className="btn-premium w-100 py-3 mt-1 d-flex align-items-center justify-content-center gap-2" 
                onClick={handleApplyFilter}
              >
                <span>Apply Range</span>
                <i className="bi bi-chevron-right small"></i>
              </Button>
            </Form>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
      
      {(category || minPrice || maxPrice) && (
        <div className="mt-4 pt-4 border-top">
          <div className="small fw-bold text-muted text-uppercase mb-3" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>Active Filters</div>
          <div className="d-flex flex-wrap gap-2">
            {category && (
              <Badge bg="primary" pill className="px-3 py-2 bg-gradient-primary border-0 fw-medium d-flex align-items-center gap-2">
                {category}
                <i className="bi bi-x-circle cursor-pointer" onClick={() => dispatch(setCategoryFilter(''))}></i>
              </Badge>
            )}
            {(minPrice || maxPrice) && (
              <Badge bg="dark" pill className="px-3 py-2 border-0 fw-medium d-flex align-items-center gap-2" style={{ background: '#334155' }}>
                ₹{minPrice || 0} - ₹{maxPrice || '∞'}
                <i className="bi bi-x-circle cursor-pointer" onClick={() => dispatch(setPriceFilter({ minPrice: '', maxPrice: '' }))}></i>
              </Badge>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductFilter;

