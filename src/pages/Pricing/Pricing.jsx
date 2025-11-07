import { useEffect } from 'react';
import { Container, Row, Col, Card, Button, ListGroup, Accordion } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiCheck, FiX } from 'react-icons/fi';
import AOS from 'aos';
import './Pricing.css';

const Pricing = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    window.scrollTo(0, 0);
  }, []);

  const plans = [
    {
      name: 'Basic',
      price: 29,
      period: 'month',
      popular: false,
      features: [
        { text: '5 Classes per month', included: true },
        { text: 'Access to gym facilities', included: true },
        { text: 'Locker room access', included: true },
        { text: 'Free WiFi', included: true },
        { text: 'Personal trainer sessions', included: false },
        { text: 'Nutrition consultation', included: false },
        { text: 'Priority booking', included: false }
      ]
    },
    {
      name: 'Premium',
      price: 59,
      period: 'month',
      popular: true,
      features: [
        { text: 'Unlimited classes', included: true },
        { text: 'Access to gym facilities', included: true },
        { text: 'Locker room access', included: true },
        { text: 'Free WiFi', included: true },
        { text: '2 Personal trainer sessions', included: true },
        { text: 'Nutrition consultation', included: true },
        { text: 'Priority booking', included: false }
      ]
    },
    {
      name: 'Elite',
      price: 99,
      period: 'month',
      popular: false,
      features: [
        { text: 'Unlimited classes', included: true },
        { text: 'Access to gym facilities', included: true },
        { text: 'Locker room access', included: true },
        { text: 'Free WiFi', included: true },
        { text: 'Unlimited personal trainer sessions', included: true },
        { text: 'Nutrition consultation', included: true },
        { text: 'Priority booking', included: true }
      ]
    }
  ];

  const faqs = [
    {
      question: 'Can I cancel my membership anytime?',
      answer: 'Yes, you can cancel your membership at any time. There are no long-term contracts or cancellation fees.'
    },
    {
      question: 'Do you offer student discounts?',
      answer: 'Yes! We offer a 20% discount for students with a valid student ID. Contact us for more details.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, debit cards, and mobile payment options including Paystack.'
    },
    {
      question: 'Can I freeze my membership?',
      answer: 'Yes, you can freeze your membership for up to 3 months per year for medical or travel reasons.'
    },
    {
      question: 'Do you offer family plans?',
      answer: 'Yes! We offer special family packages with discounted rates. Contact us for more information.'
    }
  ];

  return (
    <div className="pricing-page">
      <section className="pricing-hero">
        <div className="pricing-hero-overlay"></div>
        <Container className="pricing-hero-content">
          <h1 className="display-3 fw-bold text-white mb-3" data-aos="fade-up">Membership Plans</h1>
          <p className="lead text-white" data-aos="fade-up" data-aos-delay="100">
            Choose the perfect plan for your fitness journey
          </p>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <Row className="g-4">
            {plans.map((plan, index) => (
              <Col lg={4} md={6} key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                <Card className={`pricing-card h-100 ${plan.popular ? 'popular' : ''}`}>
                  {plan.popular && (
                    <div className="popular-badge">Most Popular</div>
                  )}
                  <Card.Body className="text-center p-4">
                    <h3 className="fw-bold mb-3">{plan.name}</h3>
                    <div className="price-wrapper mb-4">
                      <span className="currency">$</span>
                      <span className="price">{plan.price}</span>
                      <span className="period">/{plan.period}</span>
                    </div>
                    <ListGroup variant="flush" className="mb-4">
                      {plan.features.map((feature, idx) => (
                        <ListGroup.Item key={idx} className="border-0 px-0">
                          {feature.included ? (
                            <FiCheck className="text-success me-2" size={20} />
                          ) : (
                            <FiX className="text-muted me-2" size={20} />
                          )}
                          <span className={!feature.included ? 'text-muted' : ''}>
                            {feature.text}
                          </span>
                        </ListGroup.Item>
                      ))}
                    </ListGroup>
                    <Button 
                      as={Link} 
                      to="/signup" 
                      className={plan.popular ? 'btn-gradient w-100' : 'btn-outline-gradient w-100'}
                      size="lg"
                    >
                      Get Started
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="section-padding bg-light">
        <Container>
          <div className="text-center mb-5" data-aos="fade-up">
            <h2 className="section-title">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p className="section-subtitle">
              Everything you need to know about our memberships
            </p>
          </div>
          <Row className="justify-content-center">
            <Col lg={8}>
              <Accordion data-aos="fade-up" data-aos-delay="200">
                {faqs.map((faq, index) => (
                  <Accordion.Item eventKey={index.toString()} key={index} className="mb-3">
                    <Accordion.Header>{faq.question}</Accordion.Header>
                    <Accordion.Body>{faq.answer}</Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Pricing;