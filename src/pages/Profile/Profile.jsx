import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, ListGroup, Badge, Tab, Tabs } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiPhone, FiCalendar, FiAward, FiX } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user, isAuthenticated, updateProfile, cancelBooking } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        phone: user.phone
      });
    }
    window.scrollTo(0, 0);
  }, [isAuthenticated, user, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      cancelBooking(bookingId);
      alert('Booking cancelled successfully!');
    }
  };

  if (!user) return null;

  return (
    <div className="profile-page">
      <section className="profile-hero">
        <div className="profile-hero-overlay"></div>
        <Container className="profile-hero-content">
          <h1 className="display-4 fw-bold text-white mb-2">My Profile</h1>
          <p className="lead text-white">Manage your account and bookings</p>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <Row className="g-4">
            <Col lg={4}>
              <Card className="profile-sidebar">
                <Card.Body className="text-center p-4">
                  <div className="profile-avatar mb-3">
                    <img 
                      src={`https://i.pravatar.cc/200?u=${user.email}`}
                      alt={user.name}
                      className="rounded-circle"
                    />
                  </div>
                  <h4 className="fw-bold mb-1">{user.name}</h4>
                  <p className="text-muted mb-3">{user.email}</p>
                  <Badge bg="primary" className="badge-gradient mb-3">
                    {user.membershipType} Member
                  </Badge>
                  <div className="membership-info">
                    <p className="small mb-1"><strong>Member Since:</strong></p>
                    <p className="text-muted">{new Date(user.joinDate).toLocaleDateString()}</p>
                    <p className="small mb-1"><strong>Membership Expires:</strong></p>
                    <p className="text-muted">{new Date(user.membershipExpiry).toLocaleDateString()}</p>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={8}>
              <Tabs defaultActiveKey="info" className="mb-4 profile-tabs">
                <Tab eventKey="info" title="Personal Info">
                  <Card className="profile-content-card">
                    <Card.Body className="p-4">
                      <div className="d-flex justify-content-between align-items-center mb-4">
                        <h5 className="fw-bold mb-0">Personal Information</h5>
                        {!isEditing && (
                          <Button 
                            variant="outline-primary" 
                            size="sm"
                            className="btn-outline-gradient"
                            onClick={() => setIsEditing(true)}
                          >
                            Edit Profile
                          </Button>
                        )}
                      </div>

                      {isEditing ? (
                        <Form onSubmit={handleSubmit}>
                          <Form.Group className="mb-3">
                            <Form.Label><FiUser className="me-2" />Full Name</Form.Label>
                            <Form.Control
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              required
                            />
                          </Form.Group>

                          <Form.Group className="mb-3">
                            <Form.Label><FiMail className="me-2" />Email</Form.Label>
                            <Form.Control
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                            />
                          </Form.Group>

                          <Form.Group className="mb-4">
                            <Form.Label><FiPhone className="me-2" />Phone</Form.Label>
                            <Form.Control
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                            />
                          </Form.Group>

                          <div className="d-flex gap-2">
                            <Button type="submit" className="btn-gradient">
                              Save Changes
                            </Button>
                            <Button 
                              variant="secondary" 
                              onClick={() => setIsEditing(false)}
                            >
                              Cancel
                            </Button>
                          </div>
                        </Form>
                      ) : (
                        <div className="info-display">
                          <div className="info-item mb-3">
                            <FiUser className="me-2 text-primary" />
                            <strong>Name:</strong> {user.name}
                          </div>
                          <div className="info-item mb-3">
                            <FiMail className="me-2 text-primary" />
                            <strong>Email:</strong> {user.email}
                          </div>
                          <div className="info-item mb-3">
                            <FiPhone className="me-2 text-primary" />
                            <strong>Phone:</strong> {user.phone}
                          </div>
                          <div className="info-item">
                            <FiAward className="me-2 text-primary" />
                            <strong>Membership:</strong> {user.membershipType}
                          </div>
                        </div>
                      )}
                    </Card.Body>
                  </Card>
                </Tab>

                <Tab eventKey="bookings" title="My Bookings">
                  <Card className="profile-content-card">
                    <Card.Body className="p-4">
                      <h5 className="fw-bold mb-4">Booked Classes</h5>
                      {user.bookedClasses && user.bookedClasses.length > 0 ? (
                        <ListGroup variant="flush">
                          {user.bookedClasses.map((booking) => (
                            <ListGroup.Item key={booking.bookingId} className="px-0">
                              <div className="d-flex justify-content-between align-items-start">
                                <div>
                                  <h6 className="fw-bold mb-1">{booking.className}</h6>
                                  <p className="text-muted small mb-1">
                                    <FiUser className="me-1" />
                                    Instructor: {booking.instructor}
                                  </p>
                                  <p className="text-muted small mb-0">
                                    <FiCalendar className="me-1" />
                                    {booking.schedule}
                                  </p>
                                </div>
                                <Button
                                  variant="outline-danger"
                                  size="sm"
                                  onClick={() => handleCancelBooking(booking.bookingId)}
                                >
                                  <FiX /> Cancel
                                </Button>
                              </div>
                            </ListGroup.Item>
                          ))}
                        </ListGroup>
                      ) : (
                        <div className="text-center py-5">
                          <p className="text-muted">No bookings yet</p>
                          <Button href="/classes" className="btn-gradient mt-3">
                            Browse Classes
                          </Button>
                        </div>
                      )}
                    </Card.Body>
                  </Card>
                </Tab>
              </Tabs>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Profile;