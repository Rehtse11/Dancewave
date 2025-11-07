import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Badge, Modal } from 'react-bootstrap';
import { FiClock, FiUsers, FiTrendingUp, FiCalendar } from 'react-icons/fi';
import AOS from 'aos';
import { useAuth } from '../../context/AuthContext';
import './Classes.css';

const Classes = () => {
  const [selectedType, setSelectedType] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const { isAuthenticated, bookClass } = useAuth();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    window.scrollTo(0, 0);
  }, []);

  const classTypes = ['All', 'Dance', 'Fitness', 'Yoga', 'Martial Arts'];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const classes = [
    {
      id: 1,
      title: 'Yoga & Meditation',
      type: 'Yoga',
      level: 'All Levels',
      duration: '60 min',
      instructor: 'Sarah Williams',
      capacity: 20,
      enrolled: 15,
      image: 'https://images.unsplash.com/photo-1758599879906-91085de59ccd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw0fHx5b2dhJTIwY2xhc3MlMjBpbnN0cnVjdG9yJTIwcGVhY2VmdWx8ZW58MHwwfHx8MTc2MjUxNzk5Mnww&ixlib=rb-4.1.0&q=85',
      description: 'Find inner peace and improve flexibility through guided yoga and meditation practices.',
      schedule: 'Mon, Wed, Fri - 7:00 AM'
    },
    {
      id: 2,
      title: 'Hip Hop Dance',
      type: 'Dance',
      level: 'Intermediate',
      duration: '45 min',
      instructor: 'Marcus Johnson',
      capacity: 25,
      enrolled: 20,
      image: 'https://images.unsplash.com/photo-1547637964-f049a7f317bc?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxoaXAlMjBob3AlMjBkYW5jZSUyMHVyYmFuJTIwZW5lcmd5fGVufDB8MHx8fDE3NjI1MTc5OTJ8MA&ixlib=rb-4.1.0&q=85',
      description: 'Learn urban dance moves and express yourself through high-energy hip hop choreography.',
      schedule: 'Tue, Thu - 6:00 PM'
    },
    {
      id: 3,
      title: 'Zumba Fitness',
      type: 'Fitness',
      level: 'Beginner',
      duration: '50 min',
      instructor: 'Maria Garcia',
      capacity: 30,
      enrolled: 25,
      image: 'https://images.unsplash.com/photo-1662549905044-e3f71c293989?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHx6dW1iYSUyMGZpdG5lc3MlMjBncm91cCUyMHdvcmtvdXR8ZW58MHwwfHx8MTc2MjUxNzk5Mnww&ixlib=rb-4.1.0&q=85',
      description: 'Dance your way to fitness with this fun, high-energy Latin-inspired workout.',
      schedule: 'Mon, Wed, Fri - 5:30 PM'
    },
    {
      id: 4,
      title: 'Ballet Training',
      type: 'Dance',
      level: 'Advanced',
      duration: '90 min',
      instructor: 'Elena Petrov',
      capacity: 15,
      enrolled: 12,
      image: 'https://images.unsplash.com/photo-1685339009948-d807094b1457?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw0fHxiYWxsZXQlMjBkYW5jZXJzJTIwZWxlZ2FudCUyMHN0dWRpb3xlbnwwfDB8fHwxNzYyNTE3OTkyfDA&ixlib=rb-4.1.0&q=85',
      description: 'Master classical ballet techniques with professional instruction and dedicated practice.',
      schedule: 'Tue, Thu, Sat - 10:00 AM'
    },
    {
      id: 5,
      title: 'HIIT Training',
      type: 'Fitness',
      level: 'Intermediate',
      duration: '45 min',
      instructor: 'Jake Thompson',
      capacity: 20,
      enrolled: 18,
      image: 'https://images.unsplash.com/photo-1674834726923-3ba828d37846?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw1fHxneW0lMjB0cmFpbmluZyUyMGZpdG5lc3MlMjBlcXVpcG1lbnR8ZW58MHwwfHx8MTc2MjUxNzk5Mnww&ixlib=rb-4.1.0&q=85',
      description: 'High-intensity interval training to boost metabolism and build strength.',
      schedule: 'Mon, Wed, Fri - 6:00 AM'
    },
    {
      id: 6,
      title: 'Contemporary Dance',
      type: 'Dance',
      level: 'Intermediate',
      duration: '60 min',
      instructor: 'Olivia Chen',
      capacity: 20,
      enrolled: 14,
      image: 'https://images.unsplash.com/photo-1578619627285-e3a1d382f2bf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw2fHxkYW5jZXJzJTIwc3R1ZGlvJTIwbW90aW9uJTIwZW5lcmd5fGVufDB8MHx8fDE3NjI1MTc5OTJ8MA&ixlib=rb-4.1.0&q=85',
      description: 'Explore creative movement and emotional expression through contemporary dance.',
      schedule: 'Tue, Thu - 7:00 PM'
    }
  ];

  const filteredClasses = classes.filter(classItem => {
    const typeMatch = selectedType === 'All' || classItem.type === selectedType;
    const levelMatch = selectedLevel === 'All' || classItem.level.includes(selectedLevel);
    return typeMatch && levelMatch;
  });

  const handleBookClass = (classItem) => {
    if (!isAuthenticated) {
      alert('Please login to book a class');
      return;
    }
    setSelectedClass(classItem);
    setShowBookingModal(true);
  };

  const confirmBooking = () => {
    bookClass({
      classId: selectedClass.id,
      className: selectedClass.title,
      instructor: selectedClass.instructor,
      schedule: selectedClass.schedule,
      bookingDate: new Date().toISOString()
    });
    setShowBookingModal(false);
    alert('Class booked successfully!');
  };

  return (
    <div className="classes-page">
      <section className="classes-hero">
        <div className="classes-hero-overlay"></div>
        <Container className="classes-hero-content">
          <h1 className="display-3 fw-bold text-white mb-3" data-aos="fade-up">Our Classes</h1>
          <p className="lead text-white" data-aos="fade-up" data-aos-delay="100">
            Discover the perfect class for your fitness journey
          </p>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <Row>
            <Col lg={3} className="mb-4">
              <Card className="filter-card">
                <Card.Body>
                  <h5 className="fw-bold mb-3">Filter Classes</h5>
                  
                  <Form.Group className="mb-4">
                    <Form.Label className="fw-semibold">Class Type</Form.Label>
                    {classTypes.map(type => (
                      <Form.Check
                        key={type}
                        type="radio"
                        id={`type-${type}`}
                        label={type}
                        name="classType"
                        checked={selectedType === type}
                        onChange={() => setSelectedType(type)}
                        className="mb-2"
                      />
                    ))}
                  </Form.Group>

                  <Form.Group>
                    <Form.Label className="fw-semibold">Difficulty Level</Form.Label>
                    {levels.map(level => (
                      <Form.Check
                        key={level}
                        type="radio"
                        id={`level-${level}`}
                        label={level}
                        name="level"
                        checked={selectedLevel === level}
                        onChange={() => setSelectedLevel(level)}
                        className="mb-2"
                      />
                    ))}
                  </Form.Group>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={9}>
              <div className="mb-4">
                <h4 className="fw-bold">
                  Showing {filteredClasses.length} {filteredClasses.length === 1 ? 'Class' : 'Classes'}
                </h4>
              </div>
              <Row className="g-4">
                {filteredClasses.map((classItem, index) => (
                  <Col md={6} key={classItem.id} data-aos="fade-up" data-aos-delay={index * 100}>
                    <Card className="class-detail-card h-100">
                      <div className="class-detail-image-wrapper">
                        <Card.Img variant="top" src={classItem.image} alt={classItem.title} />
                        <Badge bg="primary" className="class-type-badge">{classItem.type}</Badge>
                      </div>
                      <Card.Body>
                        <Card.Title className="fw-bold mb-2">{classItem.title}</Card.Title>
                        <p className="text-muted small mb-3">with {classItem.instructor}</p>
                        <Card.Text className="mb-3">{classItem.description}</Card.Text>
                        
                        <div className="class-info mb-3">
                          <div className="info-item">
                            <FiClock className="me-2 text-primary" />
                            <span>{classItem.duration}</span>
                          </div>
                          <div className="info-item">
                            <FiTrendingUp className="me-2 text-primary" />
                            <span>{classItem.level}</span>
                          </div>
                          <div className="info-item">
                            <FiUsers className="me-2 text-primary" />
                            <span>{classItem.enrolled}/{classItem.capacity} enrolled</span>
                          </div>
                          <div className="info-item">
                            <FiCalendar className="me-2 text-primary" />
                            <span className="small">{classItem.schedule}</span>
                          </div>
                        </div>

                        <Button 
                          className="btn-gradient w-100"
                          onClick={() => handleBookClass(classItem)}
                          disabled={classItem.enrolled >= classItem.capacity}
                        >
                          {classItem.enrolled >= classItem.capacity ? 'Class Full' : 'Book This Class'}
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Booking Modal */}
      <Modal show={showBookingModal} onHide={() => setShowBookingModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Booking</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedClass && (
            <>
              <h5 className="fw-bold mb-3">{selectedClass.title}</h5>
              <p><strong>Instructor:</strong> {selectedClass.instructor}</p>
              <p><strong>Schedule:</strong> {selectedClass.schedule}</p>
              <p><strong>Duration:</strong> {selectedClass.duration}</p>
              <p><strong>Level:</strong> {selectedClass.level}</p>
              <p className="text-muted">Are you sure you want to book this class?</p>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowBookingModal(false)}>
            Cancel
          </Button>
          <Button className="btn-gradient" onClick={confirmBooking}>
            Confirm Booking
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Classes;