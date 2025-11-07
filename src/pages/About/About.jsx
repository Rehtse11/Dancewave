import { useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FiHeart, FiTarget, FiUsers, FiAward } from 'react-icons/fi';
import AOS from 'aos';
import './About.css';
import danceImage from '../../components/Hero/image/gym.jpg'; // ✅ Import image

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });
    window.scrollTo(0, 0);
  }, []);

  const values = [
    {
      icon: <FiHeart size={40} />,
      title: 'Passion',
      description: 'We are passionate about dance, fitness, and helping our members achieve their goals.'
    },
    {
      icon: <FiTarget size={40} />,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, from our classes to our facilities.'
    },
    {
      icon: <FiUsers size={40} />,
      title: 'Community',
      description: 'We believe in building a supportive and inclusive community for all members.'
    },
    {
      icon: <FiAward size={40} />,
      title: 'Growth',
      description: 'We are committed to continuous improvement and helping our members grow.'
    }
  ];

  const timeline = [
    { year: '2015', event: 'DanceGym was founded with a vision to create a unique fitness experience' },
    { year: '2017', event: 'Expanded to include 20+ different class types and 25 instructors' },
    { year: '2019', event: 'Opened our second location and reached 2,000 members' },
    { year: '2021', event: 'Launched online classes and virtual training programs' },
    { year: '2023', event: 'Celebrated 5,000+ members and 50+ expert trainers' },
    { year: '2025', event: 'Continuing to grow and inspire our community every day' }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>
        <Container className="about-hero-content">
          <h1 className="display-3 fw-bold text-white mb-3" data-aos="fade-up">About DanceGym</h1>
          <p className="lead text-white" data-aos="fade-up" data-aos-delay="100">
            Where passion meets performance, and dreams become reality
          </p>
        </Container>
      </section>

      {/* Mission Section */}
      <section className="section-padding">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} data-aos="fade-right">
              <h2 className="section-title">
                Our <span className="gradient-text">Mission</span>
              </h2>
              <p className="lead mb-4">
                To inspire and empower individuals to achieve their fitness and dance goals through exceptional instruction, state-of-the-art facilities, and a vibrant community.
              </p>
              <p className="mb-4">
                At DanceGym, we believe that movement is more than just exercise—it's a form of self-expression, a path to wellness, and a way to connect with others. Our mission is to create an environment where everyone, regardless of age or skill level, can discover the joy of dance and the benefits of fitness.
              </p>
              <p>
                We are committed to providing world-class instruction, fostering a supportive community, and helping our members transform their lives through the power of movement.
              </p>
            </Col>
            <Col lg={6} data-aos="fade-left">
              <img 
                src="https://images.unsplash.com/photo-1687350119840-3e2cc5977e92?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwzfHxneW0lMjB0cmFpbmluZyUyMGZpdG5lc3MlMjBlcXVpcG1lbnR8ZW58MHwwfHx8MTc2MjUxNzk5Mnww&ixlib=rb-4.1.0&q=85"
                alt="Moment PTP on Unsplash - Modern gym"
                className="img-fluid rounded-4 shadow-custom"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-light">
        <Container>
          <div className="text-center mb-5" data-aos="fade-up">
            <h2 className="section-title">
              Our <span className="gradient-text">Values</span>
            </h2>
            <p className="section-subtitle">
              The principles that guide everything we do
            </p>
          </div>
          <Row className="g-4">
            {values.map((value, index) => (
              <Col lg={3} md={6} key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                <Card className="value-card h-100 text-center">
                  <Card.Body className="p-4">
                    <div className="value-icon mb-3">
                      {value.icon}
                    </div>
                    <h4 className="fw-bold mb-3">{value.title}</h4>
                    <p className="text-muted mb-0">{value.description}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Timeline Section */}
      <section className="section-padding">
        <Container>
          <div className="text-center mb-5" data-aos="fade-up">
            <h2 className="section-title">
              Our <span className="gradient-text">Journey</span>
            </h2>
            <p className="section-subtitle">
              A decade of growth, passion, and community
            </p>
          </div>
          <div className="timeline">
            {timeline.map((item, index) => (
              <div 
                className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`} 
                key={index}
                data-aos={index % 2 === 0 ? 'fade-right' : 'fade-left'}
              >
                <div className="timeline-content">
                  <div className="timeline-year">{item.year}</div>
                  <p className="timeline-event">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Team Preview Section */}
      <section className="section-padding bg-light">
        <Container>
          <div className="text-center mb-5" data-aos="fade-up">
            <h2 className="section-title">
              Meet Our <span className="gradient-text">Team</span>
            </h2>
            <p className="section-subtitle">
              Expert instructors dedicated to your success
            </p>
          </div>
          <Row className="g-4">
            {[1, 2, 3, 4].map((num, index) => (
              <Col lg={3} md={6} key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                <Card className="trainer-preview-card">
                  <div className="trainer-image-wrapper">
                    <img 
                      src={`https://i.pravatar.cc/300?img=${num + 10}`}
                      alt={`Trainer ${num}`}
                      className="trainer-image"
                    />
                  </div>
                  <Card.Body className="text-center">
                    <h5 className="fw-bold mb-1">Instructor {num}</h5>
                    <p className="text-muted small mb-0">Specialty: Dance & Fitness</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default About;