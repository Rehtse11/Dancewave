import { useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FiFacebook, FiInstagram, FiTwitter } from 'react-icons/fi';
import AOS from 'aos';
import './Trainers.css';

const Trainers = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    window.scrollTo(0, 0);
  }, []);

  const trainers = [
    {
      name: 'Sarah Williams',
      specialty: 'Yoga & Meditation',
      experience: '10 years',
      image: 'https://i.pravatar.cc/400?img=1',
      bio: 'Certified yoga instructor specializing in Hatha and Vinyasa yoga.',
      certifications: ['RYT-500', 'Meditation Teacher']
    },
    {
      name: 'Marcus Johnson',
      specialty: 'Hip Hop Dance',
      experience: '8 years',
      image: 'https://i.pravatar.cc/400?img=12',
      bio: 'Professional dancer and choreographer with international experience.',
      certifications: ['Dance Instructor', 'Choreographer']
    },
    {
      name: 'Maria Garcia',
      specialty: 'Zumba & Fitness',
      experience: '7 years',
      image: 'https://i.pravatar.cc/400?img=5',
      bio: 'Energetic fitness instructor passionate about making workouts fun.',
      certifications: ['Zumba Certified', 'Personal Trainer']
    },
    {
      name: 'Elena Petrov',
      specialty: 'Ballet',
      experience: '15 years',
      image: 'https://i.pravatar.cc/400?img=9',
      bio: 'Former professional ballet dancer with extensive teaching experience.',
      certifications: ['Ballet Master', 'RAD Certified']
    },
    {
      name: 'Jake Thompson',
      specialty: 'HIIT & Strength',
      experience: '6 years',
      image: 'https://i.pravatar.cc/400?img=8',
      bio: 'Fitness enthusiast dedicated to helping clients achieve their goals.',
      certifications: ['NASM-CPT', 'Nutrition Coach']
    },
    {
      name: 'Olivia Chen',
      specialty: 'Contemporary Dance',
      experience: '9 years',
      image: 'https://i.pravatar.cc/400?img=10',
      bio: 'Creative dancer exploring the boundaries of movement and expression.',
      certifications: ['Contemporary Dance', 'Improvisation']
    }
  ];

  return (
    <div className="trainers-page">
      <section className="trainers-hero">
        <div className="trainers-hero-overlay"></div>
        <Container className="trainers-hero-content">
          <h1 className="display-3 fw-bold text-white mb-3" data-aos="fade-up">Our Trainers</h1>
          <p className="lead text-white" data-aos="fade-up" data-aos-delay="100">
            Meet the experts who will guide your journey
          </p>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <Row className="g-4">
            {trainers.map((trainer, index) => (
              <Col lg={4} md={6} key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                <Card className="trainer-card h-100">
                  <div className="trainer-image-wrapper">
                    <img src={trainer.image} alt={trainer.name} className="trainer-image" />
                    <div className="trainer-social">
                      <a href="#" aria-label="Facebook"><FiFacebook /></a>
                      <a href="#" aria-label="Instagram"><FiInstagram /></a>
                      <a href="#" aria-label="Twitter"><FiTwitter /></a>
                    </div>
                  </div>
                  <Card.Body className="p-4">
                    <h4 className="fw-bold mb-1">{trainer.name}</h4>
                    <p className="text-primary fw-semibold mb-2">{trainer.specialty}</p>
                    <p className="text-muted small mb-3">{trainer.experience} of experience</p>
                    <p className="mb-3">{trainer.bio}</p>
                    <div className="certifications">
                      {trainer.certifications.map((cert, idx) => (
                        <span key={idx} className="cert-badge">{cert}</span>
                      ))}
                    </div>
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

export default Trainers;