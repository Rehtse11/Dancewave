import { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiUser, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const NavigationBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <Navbar 
        expand="lg" 
        fixed="top" 
        className={`custom-navbar ${scrolled ? 'scrolled' : ''}`}
      >
        <Container>
          <Navbar.Brand as={Link} to="/" className="brand-logo">
            <span className="gradient-text fw-bold fs-3">Dancewave</span>
          </Navbar.Brand>
          
          <button 
            className="mobile-menu-toggle d-lg-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>

          <Navbar.Collapse id="basic-navbar-nav" className="d-none d-lg-flex">
            <Nav className="mx-auto">
              <Nav.Link as={Link} to="/" className="nav-link-custom">Home</Nav.Link>
              <Nav.Link as={Link} to="/about" className="nav-link-custom">About</Nav.Link>
              <Nav.Link as={Link} to="/classes" className="nav-link-custom">Classes</Nav.Link>
              <Nav.Link as={Link} to="/schedule" className="nav-link-custom">Schedule</Nav.Link>
              <Nav.Link as={Link} to="/pricing" className="nav-link-custom">Membership</Nav.Link>
              <Nav.Link as={Link} to="/trainers" className="nav-link-custom">Trainers</Nav.Link>
              <Nav.Link as={Link} to="/gallery" className="nav-link-custom">Gallery</Nav.Link>
              <Nav.Link as={Link} to="/blog" className="nav-link-custom">Blog</Nav.Link>
              <Nav.Link as={Link} to="/contact" className="nav-link-custom">Contact</Nav.Link>
            </Nav>
            <div className="d-flex align-items-center gap-2">
              {isAuthenticated ? (
                <>
                  <Button 
                    variant="outline-light" 
                    size="sm"
                    as={Link}
                    to="/profile"
                    className="btn-outline-gradient"
                  >
                    <FiUser className="me-1" /> Profile
                  </Button>
                  <Button 
                    variant="light" 
                    size="sm"
                    onClick={handleLogout}
                    className="btn-gradient"
                  >
                    <FiLogOut className="me-1" /> Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button 
                    variant="outline-light" 
                    size="sm"
                    as={Link}
                    to="/login"
                    className="btn-outline-gradient"
                  >
                    Login
                  </Button>
                  <Button 
                    variant="light" 
                    size="sm"
                    as={Link}
                    to="/signup"
                    className="btn-gradient"
                  >
                    Sign Up
                  </Button>
                </>
              )}
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Mobile Sidebar Menu */}
      <div className={`mobile-sidebar ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-sidebar-content">
          <Nav className="flex-column">
            <Nav.Link as={Link} to="/" onClick={closeMobileMenu}>Home</Nav.Link>
            <Nav.Link as={Link} to="/about" onClick={closeMobileMenu}>About</Nav.Link>
            <Nav.Link as={Link} to="/classes" onClick={closeMobileMenu}>Classes</Nav.Link>
            <Nav.Link as={Link} to="/schedule" onClick={closeMobileMenu}>Schedule</Nav.Link>
            <Nav.Link as={Link} to="/pricing" onClick={closeMobileMenu}>Membership</Nav.Link>
            <Nav.Link as={Link} to="/trainers" onClick={closeMobileMenu}>Trainers</Nav.Link>
            <Nav.Link as={Link} to="/gallery" onClick={closeMobileMenu}>Gallery</Nav.Link>
            <Nav.Link as={Link} to="/blog" onClick={closeMobileMenu}>Blog</Nav.Link>
            <Nav.Link as={Link} to="/contact" onClick={closeMobileMenu}>Contact</Nav.Link>
          </Nav>
          <div className="mobile-auth-buttons mt-4">
            {isAuthenticated ? (
              <>
                <Button 
                  variant="outline-light" 
                  className="w-100 mb-2 btn-outline-gradient"
                  as={Link}
                  to="/profile"
                  onClick={closeMobileMenu}
                >
                  <FiUser className="me-2" /> Profile
                </Button>
                <Button 
                  variant="light" 
                  className="w-100 btn-gradient"
                  onClick={handleLogout}
                >
                  <FiLogOut className="me-2" /> Logout
                </Button>
              </>
            ) : (
              <>
                <Button 
                  variant="outline-light" 
                  className="w-100 mb-2 btn-outline-gradient"
                  as={Link}
                  to="/login"
                  onClick={closeMobileMenu}
                >
                  Login
                </Button>
                <Button 
                  variant="light" 
                  className="w-100 btn-gradient"
                  as={Link}
                  to="/signup"
                  onClick={closeMobileMenu}
                >
                  Sign Up
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-sidebar-overlay" onClick={closeMobileMenu}></div>
      )}
    </>
  );
};

export default NavigationBar;