import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiTwitter, FiYoutube, FiMail, FiPhone, FiMapPin, FiArrowUp } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing to our newsletter!');
  };

  return (
    <footer className="footer">
      <Container>
        <Row className="g-4">
          <Col lg={4} md={6}>
            <h3 className="gradient-text fw-bold mb-3">Dancewave</h3>
            <p className="text-light mb-4">
              Transform your body and soul through the art of dance and fitness. Join our vibrant community today!
            </p>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FiFacebook />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FiInstagram />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <FiTwitter />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <FiYoutube />
              </a>
            </div>
          </Col>

          <Col lg={2} md={6}>
            <h5 className="text-white fw-bold mb-3">Quick Links</h5>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/classes">Classes</Link></li>
              <li><Link to="/schedule">Schedule</Link></li>
              <li><Link to="/trainers">Trainers</Link></li>
            </ul>
          </Col>

          <Col lg={3} md={6}>
            <h5 className="text-white fw-bold mb-3">Contact Info</h5>
            <ul className="contact-info">
              <li>
                <FiMapPin className="me-2" />
                123 Dance Street, Fitness City, FC 12345
              </li>
              <li>
                <FiPhone className="me-2" />
                +1 (555) 123-4567
              </li>
              <li>
                <FiMail className="me-2" />
                info@dancegym.com
              </li>
            </ul>
            <div className="mt-3">
              <p className="text-light mb-1"><strong>Business Hours:</strong></p>
              <p className="text-light small">Mon - Fri: 6:00 AM - 10:00 PM</p>
              <p className="text-light small">Sat - Sun: 8:00 AM - 8:00 PM</p>
            </div>
          </Col>

          <Col lg={3} md={6}>
            <h5 className="text-white fw-bold mb-3">Newsletter</h5>
            <p className="text-light mb-3">Subscribe to get updates on classes and special offers!</p>
            <Form onSubmit={handleNewsletterSubmit}>
              <Form.Group className="mb-2">
                <Form.Control 
                  type="email" 
                  placeholder="Your email address" 
                  required
                  className="newsletter-input"
                />
              </Form.Group>
              <Button type="submit" className="btn-gradient w-100">
                Subscribe
              </Button>
            </Form>
          </Col>
        </Row>

        <hr className="footer-divider" />

        <Row className="align-items-center">
          <Col md={6} className="text-center text-md-start">
            <p className="text-light mb-0">
              &copy; {new Date().getFullYear()} Dancewave. All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <Link to="/privacy" className="footer-link me-3">Privacy Policy</Link>
            <Link to="/terms" className="footer-link">Terms of Service</Link>
          </Col>
        </Row>
      </Container>

      <button className="back-to-top" onClick={scrollToTop} aria-label="Back to top">
        <FiArrowUp />
      </button>
    </footer>
  );
};

export default Footer;