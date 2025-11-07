import { useEffect } from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiUsers, FiAward, FiTrendingUp, FiStar } from 'react-icons/fi';
import AOS from 'aos';
import HeroSection from '../../components/Hero/HeroSection';
import TestimonialsCarousel from '../../components/Testimonials/TestimonialsCarousel';
import danceImage from '../../components/Hero/image/dance00.jpg'; // ✅ Import image
import './Home.css';

const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100
    });
  }, []);

  const highlights = [
    {
      icon: <FiUsers size={40} />,
      title: '5000+',
      subtitle: 'Active Members',
      color: '#E91E63'
    },
    {
      icon: <FiAward size={40} />,
      title: '50+',
      subtitle: 'Expert Trainers',
      color: '#9C27B0'
    },
    {
      icon: <FiTrendingUp size={40} />,
      title: '100+',
      subtitle: 'Classes Weekly',
      color: '#FF6F00'
    },
    {
      icon: <FiStar size={40} />,
      title: '4.9/5',
      subtitle: 'Average Rating',
      color: '#4CAF50'
    }
  ];

  const featuredClasses = [
    {
      title: 'Yoga & Meditation',
      description: 'Find your inner peace and flexibility',
      image: 'https://images.unsplash.com/photo-1758599879906-91085de59ccd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw0fHx5b2dhJTIwY2xhc3MlMjBpbnN0cnVjdG9yJTIwcGVhY2VmdWx8ZW58MHwwfHx8MTc2MjUxNzk5Mnww&ixlib=rb-4.1.0&q=85',
      level: 'All Levels',
      duration: '60 min'
    },
    {
      title: 'Hip Hop Dance',
      description: 'Express yourself with urban moves',
      image: 'https://images.unsplash.com/photo-1547637964-f049a7f317bc?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxoaXAlMjBob3AlMjBkYW5jZSUyMHVyYmFuJTIwZW5lcmd5fGVufDB8MHx8fDE3NjI1MTc5OTJ8MA&ixlib=rb-4.1.0&q=85',
      level: 'Intermediate',
      duration: '45 min'
    },
    {
      title: 'Zumba Fitness',
      description: 'Dance your way to fitness',
      image: 'https://images.unsplash.com/photo-1662549905044-e3f71c293989?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHx6dW1iYSUyMGZpdG5lc3MlMjBncm91cCUyMHdvcmtvdXR8ZW58MHwwfHx8MTc2MjUxNzk5Mnww&ixlib=rb-4.1.0&q=85',
      level: 'Beginner',
      duration: '50 min'
    },
    {
      title: 'Ballet Training',
      description: 'Master the art of classical dance',
      image: 'https://images.unsplash.com/photo-1685339009948-d807094b1457?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw0fHxiYWxsZXQlMjBkYW5jZXJzJTIwZWxlZ2FudCUyMHN0dWRpb3xlbnwwfDB8fHwxNzYyNTE3OTkyfDA&ixlib=rb-4.1.0&q=85',
      level: 'Advanced',
      duration: '90 min'
    }
  ];

  return (
    <div className="home-page">
      <HeroSection />

      {/* Introduction Section */}
      <section className="intro-section section-padding">
  <Container>
    <Row className="align-items-center">
      <Col lg={6} data-aos="fade-right">
        <h2 className="section-title"> Welcome to <span className="gradient-text">DanceGym</span> </h2>
        <p className="section-subtitle"> Where passion meets performance </p>
        <p className="lead mb-4"> At DanceGym, we believe in the transformative power of movement. Whether you're looking to improve your fitness, learn a new dance style, or simply have fun, we have the perfect class for you. </p>
        <p className="mb-4"> Our state-of-the-art facilities, expert instructors, and vibrant community create the ideal environment for you to achieve your goals and discover your potential. </p>
        <Button as={Link} to="/about" className="btn-gradient"> Learn More About Us <FiArrowRight className="ms-2" /> </Button>
      </Col>
      <Col lg={6} data-aos="fade-left">
        <div className="intro-image-wrapper">
          <img 
            src={danceImage} 
            alt="Donna Elliot on Unsplash - Dance studio" 
            className="img-fluid rounded-4 shadow-custom" 
          />
        </div>
      </Col>
    </Row>
  </Container>
</section>

      {/* Highlights Section */}
      <section className="highlights-section">
        <Container>
          <Row className="g-4">
            {highlights.map((item, index) => (
              <Col lg={3} md={6} key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                <Card className="highlight-card text-center">
                  <Card.Body>
                    <div className="highlight-icon mb-3" style={{ color: item.color }}>
                      {item.icon}
                    </div>
                    <h3 className="fw-bold mb-2" style={{ color: item.color }}>{item.title}</h3>
                    <p className="text-muted mb-0">{item.subtitle}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Featured Classes Section */}
      <section className="featured-classes section-padding">
        <Container>
          <div className="text-center mb-5" data-aos="fade-up">
            <h2 className="section-title">
              Featured <span className="gradient-text">Classes</span>
            </h2>
            <p className="section-subtitle">
              Discover our most popular programs
            </p>
          </div>
          <Row className="g-4">
            {featuredClasses.map((classItem, index) => (
              <Col lg={3} md={6} key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                <Card className="class-card h-100">
                  <div className="class-image-wrapper">
                    <Card.Img 
                      variant="top" 
                      src={classItem.image} 
                      alt={classItem.title}
                    />
                    <div className="class-overlay">
                      <Button className="btn-gradient btn-sm">Book Now</Button>
                    </div>
                  </div>
                  <Card.Body>
                    <Card.Title className="fw-bold">{classItem.title}</Card.Title>
                    <Card.Text className="text-muted">{classItem.description}</Card.Text>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <span className="badge badge-gradient">{classItem.level}</span>
                      <span className="text-muted small">{classItem.duration}</span>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
          <div className="text-center mt-5" data-aos="fade-up">
            <Button as={Link} to="/classes" variant="outline-primary" size="lg" className="btn-outline-gradient">
              View All Classes <FiArrowRight className="ms-2" />
            </Button>
          </div>
        </Container>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section section-padding bg-light">
        <Container>
          <div className="text-center mb-5" data-aos="fade-up">
            <h2 className="section-title">
              What Our <span className="gradient-text">Members Say</span>
            </h2>
            <p className="section-subtitle">
              Real stories from our amazing community
            </p>
          </div>
          <TestimonialsCarousel />
        </Container>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={8} data-aos="fade-right">
              <h2 className="text-white fw-bold mb-3">Ready to Start Your Journey?</h2>
              <p className="text-white mb-0">
                Join thousands of members who have transformed their lives through dance and fitness.
              </p>
            </Col>
            <Col lg={4} className="text-lg-end" data-aos="fade-left">
              <Button as={Link} to="/signup" variant="light" size="lg" className="btn-gradient">
                Get Started Today
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Home;