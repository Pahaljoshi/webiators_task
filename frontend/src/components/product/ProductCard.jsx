import React from 'react';
import { Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/slices/cartSlice';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  return (
    <div className="product-card h-100 position-relative p-2 ">
      <Link to={`/products/${product.id}`} className="text-decoration-none">
        <div className="product-img-wrapper position-relative bg-light rounded-4 overflow-hidden mb-3" style={{ height: '240px' }}>
          <img
            src={product.image_url || `https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop`}
            alt={product.name}
            className="w-100 h-100 object-fit-cover"
            loading="lazy"
          />

          {/* Overlaid UI elements */}
          <div className="position-absolute top-0 w-100 p-3 d-flex justify-content-between align-items-start z-2">
            <div>
              {product.stock < 10 && product.stock > 0 && (
                <Badge bg="warning" text="dark" className="shadow-sm rounded-pill fw-medium tracking-wide">
                  Rare Find
                </Badge>
              )}
              {product.stock === 0 && (
                <Badge bg="danger" className="shadow-sm rounded-pill fw-medium tracking-wide">
                  Sold Out
                </Badge>
              )}
            </div>
            <button className="btn btn-light rounded-circle shadow-sm border-0 d-flex align-items-center justify-content-center btn-hover-scale" style={{ width: '36px', height: '36px', backdropFilter: 'blur(5px)', background: 'rgba(255,255,255,0.8)' }}>
              <i className="bi bi-heart text-muted"></i>
            </button>
          </div>
        </div>
      </Link>

      <div className="px-3 pb-3 d-flex flex-column" style={{ minHeight: '140px' }}>
        <div className="d-flex justify-content-between align-items-center mb-1">
          {product.category_name && (
            <span className="text-primary text-uppercase small fw-bold tracking-wider" style={{ fontSize: '0.75rem' }}>
              {product.category_name}
            </span>
          )}
          <div className="d-flex align-items-center gap-1 text-warning small">
            <i className="bi bi-star-fill"></i>
            <span className="text-muted fw-medium">4.8</span>
          </div>
        </div>

        <h5 className="fw-bold text-dark text-truncate mb-2 brand-font">
          <Link to={`/products/${product.id}`} className="text-dark text-decoration-none hover-primary">
            {product.name}
          </Link>
        </h5>

        <p className="text-muted small flex-grow-1" style={{ display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {product.description || 'Premium quality built for the modern lifestyle. Engineered with precision.'}
        </p>

        <div className="mt-auto d-flex justify-content-between align-items-center pt-2">
          <span className="fs-5 fw-bold text-dark font-monospace">₹{Number(product.price).toFixed(2)}</span>
          <button
            className={`btn rounded-circle d-flex align-items-center justify-content-center shadow-sm ${product.stock > 0 ? 'btn-dark text-white' : 'btn-light text-muted'}`}
            style={{ width: '40px', height: '40px', transition: 'all 0.3s' }}
            disabled={product.stock === 0}
            onClick={() => { dispatch(addToCart({ ...product, qty: 1 })); toast.success(`"${product.name}" added to cart! 🛒`, { autoClose: 2000 }); }}
          >
            <i className={product.stock > 0 ? "bi bi-bag-plus" : "bi bi-slash-circle"}></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
