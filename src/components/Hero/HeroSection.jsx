import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiPlay, FiArrowDown } from 'react-icons/fi';
import danceImage from './image/dance.jpg'; // ✅ Import image
import './HeroSection.css';

const HeroSection = () => {
  const scrollToContent = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <section className="hero-section">
      <div className="hero-background">
        <img 
          src={danceImage} 
          alt="Donna Elliot on Unsplash - Dynamic dance studio" 
          className="hero-image" 
        />
        <div className="hero-overlay"></div>
      </div>
      
      <Container className="hero-content">
        <Row className="align-items-center min-vh-100">
          <Col lg={8}>
            <div className="hero-text">
              <h1 className="hero-title fade-in">
                Transform Your Body,
                <br />
                <span className="gradient-text">Elevate Your Soul</span>
              </h1>
              <p className="hero-subtitle slide-in-left">
                Join the premier dance and fitness community where passion meets performance. 
                Discover classes that inspire, trainers who motivate, and a community that supports.
              </p>
              <div className="hero-buttons slide-in-right">
                <Button as={Link} to="/signup" size="lg" className="btn-gradient me-3">
                  Join Now
                </Button>
                <Button as={Link} to="/classes" variant="outline-light" size="lg" className="btn-outline-gradient">
                  <FiPlay className="me-2" /> View Classes
                </Button>
              </div>
              <div className="hero-stats mt-5">
                <div className="stat-item">
                  <h3 className="stat-number">5000+</h3>
                  <p className="stat-label">Members</p>
                </div>
                <div className="stat-item">
                  <h3 className="stat-number">50+</h3>
                  <p className="stat-label">Trainers</p>
                </div>
                <div className="stat-item">
                  <h3 className="stat-number">100+</h3>
                  <p className="stat-label">Classes</p>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      <button className="scroll-indicator" onClick={scrollToContent} aria-label="Scroll down">
        <FiArrowDown />
      </button>
    </section>
  );
};

export default HeroSection;