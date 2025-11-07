import { Carousel, Card } from 'react-bootstrap';
import { FiStar } from 'react-icons/fi';
import './TestimonialsCarousel.css';

const TestimonialsCarousel = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Yoga Enthusiast',
      image: 'https://i.pravatar.cc/150?img=1',
      rating: 5,
      text: 'DanceGym has completely transformed my life! The yoga classes are incredible, and the instructors are so knowledgeable and supportive. I\'ve never felt better!'
    },
    {
      name: 'Michael Chen',
      role: 'Hip Hop Dancer',
      image: 'https://i.pravatar.cc/150?img=12',
      rating: 5,
      text: 'The hip hop classes here are next level! The energy is amazing, and I\'ve learned so much. The community is like a second family to me.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Fitness Member',
      image: 'https://i.pravatar.cc/150?img=5',
      rating: 5,
      text: 'Best gym I\'ve ever joined! The variety of classes keeps things interesting, and the trainers really care about your progress. Highly recommend!'
    },
    {
      name: 'David Thompson',
      role: 'Zumba Fan',
      image: 'https://i.pravatar.cc/150?img=8',
      rating: 5,
      text: 'Zumba classes at DanceGym are so much fun! I\'ve lost weight, made great friends, and actually look forward to working out now.'
    },
    {
      name: 'Lisa Anderson',
      role: 'Ballet Student',
      image: 'https://i.pravatar.cc/150?img=9',
      rating: 5,
      text: 'The ballet program is exceptional. The instructors are professional dancers who really know their craft. I\'ve improved so much in just a few months!'
    }
  ];

  return (
    <Carousel className="testimonials-carousel" indicators={true} controls={true}>
      {testimonials.map((testimonial, index) => (
        <Carousel.Item key={index}>
          <Card className="testimonial-card mx-auto">
            <Card.Body className="text-center p-5">
              <div className="testimonial-image-wrapper mb-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="testimonial-image"
                />
              </div>
              <div className="rating mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar key={i} className="star-icon filled" />
                ))}
              </div>
              <p className="testimonial-text mb-4">"{testimonial.text}"</p>
              <h5 className="testimonial-name fw-bold mb-1">{testimonial.name}</h5>
              <p className="testimonial-role text-muted mb-0">{testimonial.role}</p>
            </Card.Body>
          </Card>
        </Carousel.Item>
      ))}
    </Carousel>
  );
};

export default TestimonialsCarousel;