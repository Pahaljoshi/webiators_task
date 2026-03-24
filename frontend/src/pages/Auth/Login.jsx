import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Card, Spinner } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login, clearAuthError } from '../../redux/slices/authSlice';
import { toast } from 'react-toastify';

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const auth = useSelector((state) => state.auth);
  const { loading, error, userInfo } = auth;

  const redirect = location.search ? location.search.split('=')[1] : '/';

  // Show error toast whenever error changes
  useEffect(() => {
    if (error) {
      toast.error(error, { toastId: 'login-error' });
    }
  }, [error]);

  // Redirect on successful login
  useEffect(() => {
    if (userInfo && !loading && !error) {
      if (window.location.pathname === '/login') {
        navigate(redirect);
      }
    }
  }, [navigate, userInfo, redirect, loading, error]);

  useEffect(() => {
    return () => { dispatch(clearAuthError()); };
  }, [dispatch]);

  const submitHandler = async (e) => {
    e.preventDefault();
    const result = await dispatch(login({ email, password }));
    if (login.fulfilled.match(result)) {
      toast.success('Welcome back! You are now signed in. 🎉');
    }
  };

  return (
    <div className="bg-light min-vh-100 d-flex align-items-center py-5 mt-5">
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={5}>
            <Card className="border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="p-4 p-md-5">
                <div className="text-center mb-4">
                  <div className="d-inline-flex align-items-center justify-content-center bg-primary bg-opacity-10 text-primary rounded-circle mb-3" style={{ width: '60px', height: '60px' }}>
                    <i className="bi bi-box-arrow-in-right fs-2"></i>
                  </div>
                  <h2 className="fw-bold brand-font text-dark">Welcome Back</h2>
                  <p className="text-muted">Sign in to your account</p>
                </div>
                
                <Form onSubmit={submitHandler}>
                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-bold text-muted">Email address</Form.Label>
                    <Form.Control type="email" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="off" className="py-2 shadow-sm rounded-3" />
                  </Form.Group>
                  <Form.Group className="mb-4">
                    <div className="d-flex justify-content-between">
                      <Form.Label className="small fw-bold text-muted">Password</Form.Label>
                      <Link to="#" className="small text-decoration-none">Forgot Password?</Link>
                    </div>
                    <Form.Control type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="new-password" className="py-2 shadow-sm rounded-3" />
                  </Form.Group>
                  <Button variant="primary" type="submit" disabled={loading} className="w-100 py-3 rounded-pill fw-bold btn-premium shadow">
                    {loading ? <Spinner size="sm" /> : 'Sign In'}
                  </Button>
                </Form>
              </div>
              <div className="bg-light p-4 text-center border-top">
                <p className="mb-0 text-muted">
                  Don't have an account? <Link to="/signup" className="text-primary text-decoration-none fw-bold">Sign up now</Link>
                </p>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Login;

