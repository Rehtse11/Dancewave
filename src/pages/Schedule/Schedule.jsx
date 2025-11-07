import { useState, useEffect } from 'react';
import { Container, Table, Badge, Button } from 'react-bootstrap';
import { FiClock, FiUser } from 'react-icons/fi';
import AOS from 'aos';
import { useAuth } from '../../context/AuthContext';
import './Schedule.css';

const Schedule = () => {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const { isAuthenticated, bookClass } = useAuth();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    window.scrollTo(0, 0);
  }, []);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  const schedule = {
    Monday: [
      { time: '6:00 AM', class: 'HIIT Training', instructor: 'Jake Thompson', type: 'Fitness', spots: 5 },
      { time: '7:00 AM', class: 'Yoga & Meditation', instructor: 'Sarah Williams', type: 'Yoga', spots: 8 },
      { time: '5:30 PM', class: 'Zumba Fitness', instructor: 'Maria Garcia', type: 'Fitness', spots: 10 },
      { time: '7:00 PM', class: 'Hip Hop Dance', instructor: 'Marcus Johnson', type: 'Dance', spots: 3 }
    ],
    Tuesday: [
      { time: '10:00 AM', class: 'Ballet Training', instructor: 'Elena Petrov', type: 'Dance', spots: 5 },
      { time: '6:00 PM', class: 'Hip Hop Dance', instructor: 'Marcus Johnson', type: 'Dance', spots: 7 },
      { time: '7:00 PM', class: 'Contemporary Dance', instructor: 'Olivia Chen', type: 'Dance', spots: 6 }
    ],
    Wednesday: [
      { time: '6:00 AM', class: 'HIIT Training', instructor: 'Jake Thompson', type: 'Fitness', spots: 4 },
      { time: '7:00 AM', class: 'Yoga & Meditation', instructor: 'Sarah Williams', type: 'Yoga', spots: 12 },
      { time: '5:30 PM', class: 'Zumba Fitness', instructor: 'Maria Garcia', type: 'Fitness', spots: 8 }
    ],
    Thursday: [
      { time: '10:00 AM', class: 'Ballet Training', instructor: 'Elena Petrov', type: 'Dance', spots: 3 },
      { time: '6:00 PM', class: 'Hip Hop Dance', instructor: 'Marcus Johnson', type: 'Dance', spots: 5 },
      { time: '7:00 PM', class: 'Contemporary Dance', instructor: 'Olivia Chen', type: 'Dance', spots: 9 }
    ],
    Friday: [
      { time: '6:00 AM', class: 'HIIT Training', instructor: 'Jake Thompson', type: 'Fitness', spots: 6 },
      { time: '7:00 AM', class: 'Yoga & Meditation', instructor: 'Sarah Williams', type: 'Yoga', spots: 10 },
      { time: '5:30 PM', class: 'Zumba Fitness', instructor: 'Maria Garcia', type: 'Fitness', spots: 5 }
    ],
    Saturday: [
      { time: '9:00 AM', class: 'Yoga & Meditation', instructor: 'Sarah Williams', type: 'Yoga', spots: 15 },
      { time: '10:00 AM', class: 'Ballet Training', instructor: 'Elena Petrov', type: 'Dance', spots: 4 },
      { time: '11:00 AM', class: 'Zumba Fitness', instructor: 'Maria Garcia', type: 'Fitness', spots: 12 }
    ],
    Sunday: [
      { time: '9:00 AM', class: 'Yoga & Meditation', instructor: 'Sarah Williams', type: 'Yoga', spots: 18 },
      { time: '10:30 AM', class: 'Contemporary Dance', instructor: 'Olivia Chen', type: 'Dance', spots: 8 }
    ]
  };

  const getTypeColor = (type) => {
    const colors = {
      'Dance': 'primary',
      'Fitness': 'success',
      'Yoga': 'info',
      'Martial Arts': 'warning'
    };
    return colors[type] || 'secondary';
  };

  const handleBookClass = (classItem) => {
    if (!isAuthenticated) {
      alert('Please login to book a class');
      return;
    }
    bookClass({
      className: classItem.class,
      instructor: classItem.instructor,
      schedule: `${selectedDay} - ${classItem.time}`,
      bookingDate: new Date().toISOString()
    });
    alert('Class booked successfully!');
  };

  return (
    <div className="schedule-page">
      <section className="schedule-hero">
        <div className="schedule-hero-overlay"></div>
        <Container className="schedule-hero-content">
          <h1 className="display-3 fw-bold text-white mb-3" data-aos="fade-up">Class Schedule</h1>
          <p className="lead text-white" data-aos="fade-up" data-aos-delay="100">
            Plan your week with our comprehensive class timetable
          </p>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <div className="day-selector mb-4" data-aos="fade-up">
            {days.map(day => (
              <Button
                key={day}
                variant={selectedDay === day ? 'primary' : 'outline-primary'}
                className={`day-btn ${selectedDay === day ? 'btn-gradient' : 'btn-outline-gradient'}`}
                onClick={() => setSelectedDay(day)}
              >
                {day}
              </Button>
            ))}
          </div>

          <div className="schedule-table-wrapper" data-aos="fade-up" data-aos-delay="200">
            <Table responsive hover className="schedule-table">
              <thead>
                <tr>
                  <th><FiClock className="me-2" />Time</th>
                  <th>Class</th>
                  <th><FiUser className="me-2" />Instructor</th>
                  <th>Type</th>
                  <th>Available Spots</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {schedule[selectedDay].map((item, index) => (
                  <tr key={index}>
                    <td className="fw-semibold">{item.time}</td>
                    <td className="fw-bold">{item.class}</td>
                    <td>{item.instructor}</td>
                    <td>
                      <Badge bg={getTypeColor(item.type)}>{item.type}</Badge>
                    </td>
                    <td>
                      <span className={item.spots < 5 ? 'text-danger fw-bold' : 'text-success'}>
                        {item.spots} spots
                      </span>
                    </td>
                    <td>
                      <Button 
                        size="sm" 
                        className="btn-gradient"
                        onClick={() => handleBookClass(item)}
                        disabled={item.spots === 0}
                      >
                        {item.spots === 0 ? 'Full' : 'Book'}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Schedule;