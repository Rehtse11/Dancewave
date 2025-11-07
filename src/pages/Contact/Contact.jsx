import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';
import AOS from 'aos';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>
        <Container className="contact-hero-content">
          <h1 className="display-3 fw-bold text-white mb-3" data-aos="fade-up">Contact Us</h1>
          <p className="lead text-white" data-aos="fade-up" data-aos-delay="100">
            We'd love to hear from you
          </p>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <Row className="g-4">
            <Col lg={4}>
              <Card className="contact-info-card mb-4" data-aos="fade-right">
                <Card.Body className="p-4">
                  <div className="contact-info-item mb-4">
                    <div className="contact-icon">
                      <FiMapPin />
                    </div>
                    <div>
                      <h5 className="fw-bold mb-2">Address</h5>
                      <p className="text-muted mb-0">123 Dance Street, Fitness City, FC 12345</p>
                    </div>
                  </div>

                  <div className="contact-info-item mb-4">
                    <div className="contact-icon">
                      <FiPhone />
                    </div>
                    <div>
                      <h5 className="fw-bold mb-2">Phone</h5>
                      <p className="text-muted mb-0">+1 (555) 123-4567</p>
                    </div>
                  </div>

                  <div className="contact-info-item mb-4">
                    <div className="contact-icon">
                      <FiMail />
                    </div>
                    <div>
                      <h5 className="fw-bold mb-2">Email</h5>
                      <p className="text-muted mb-0">info@dancegym.com</p>
                    </div>
                  </div>

                  <div className="contact-info-item">
                    <div className="contact-icon">
                      <FiClock />
                    </div>
                    <div>
                      <h5 className="fw-bold mb-2">Business Hours</h5>
                      <p className="text-muted mb-1">Mon - Fri: 6:00 AM - 10:00 PM</p>
                      <p className="text-muted mb-0">Sat - Sun: 8:00 AM - 8:00 PM</p>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={8}>
              <Card className="contact-form-card" data-aos="fade-left">
                <Card.Body className="p-4">
                  <h3 className="fw-bold mb-4">Send Us a Message</h3>
                  <Form onSubmit={handleSubmit}>
                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Your Name</Form.Label>
                          <Form.Control
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Email Address</Form.Label>
                          <Form.Control
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Phone Number</Form.Label>
                          <Form.Control
                            type="tel"
                            name="phone"
                            placeholder="Enter your phone"
                            value={formData.phone}
                            onChange={handleChange}
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Subject</Form.Label>
                          <Form.Control
                            type="text"
                            name="subject"
                            placeholder="Enter subject"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mb-4">
                      <Form.Label>Message</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={5}
                        name="message"
                        placeholder="Enter your message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>

                    <Button type="submit" className="btn-gradient" size="lg">
                      Send Message
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row className="mt-5">
            <Col>
              <Card className="map-card" data-aos="fade-up">
                <Card.Body className="p-0">
                  <iframe
                    src="https://maps.google.com/maps?width=100%25&height=400&hl=en&q=40.7128,-74.0060&t=&z=14&ie=UTF8&iwloc=B&output=embed"
                    width="100%"
                    height="400"
                    style={{ border: 0, borderRadius: '20px' }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="DanceGym Location"
                  ></iframe>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Contact;