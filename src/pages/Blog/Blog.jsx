import { useEffect } from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { FiCalendar, FiUser, FiArrowRight } from 'react-icons/fi';
import AOS from 'aos';
import './Blog.css';

const Blog = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    window.scrollTo(0, 0);
  }, []);

  const posts = [
    {
      title: '10 Benefits of Regular Dance Practice',
      excerpt: 'Discover how dancing regularly can transform your physical and mental health...',
      image: 'https://images.unsplash.com/photo-1578619627285-e3a1d382f2bf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw2fHxkYW5jZXJzJTIwc3R1ZGlvJTIwbW90aW9uJTIwZW5lcmd5fGVufDB8MHx8fDE3NjI1MTc5OTJ8MA&ixlib=rb-4.1.0&q=85',
      author: 'Sarah Williams',
      date: 'Jan 15, 2025',
      category: 'Wellness'
    },
    {
      title: 'Getting Started with Hip Hop Dance',
      excerpt: 'A beginner\'s guide to mastering the fundamentals of hip hop dance...',
      image: 'https://images.unsplash.com/photo-1547637964-f049a7f317bc?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxoaXAlMjBob3AlMjBkYW5jZSUyMHVyYmFuJTIwZW5lcmd5fGVufDB8MHx8fDE3NjI1MTc5OTJ8MA&ixlib=rb-4.1.0&q=85',
      author: 'Marcus Johnson',
      date: 'Jan 12, 2025',
      category: 'Dance'
    },
    {
      title: 'Nutrition Tips for Dancers and Athletes',
      excerpt: 'Learn what to eat before and after your workouts for optimal performance...',
      image: 'https://images.unsplash.com/photo-1662549905044-e3f71c293989?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHx6dW1iYSUyMGZpdG5lc3MlMjBncm91cCUyMHdvcmtvdXR8ZW58MHwwfHx8MTc2MjUxNzk5Mnww&ixlib=rb-4.1.0&q=85',
      author: 'Maria Garcia',
      date: 'Jan 10, 2025',
      category: 'Nutrition'
    },
    {
      title: 'The Art of Ballet: Grace and Discipline',
      excerpt: 'Exploring the timeless beauty and rigorous training of classical ballet...',
      image: 'https://images.unsplash.com/photo-1685339009948-d807094b1457?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw0fHxiYWxsZXQlMjBkYW5jZXJzJTIwZWxlZ2FudCUyMHN0dWRpb3xlbnwwfDB8fHwxNzYyNTE3OTkyfDA&ixlib=rb-4.1.0&q=85',
      author: 'Elena Petrov',
      date: 'Jan 8, 2025',
      category: 'Dance'
    },
    {
      title: 'HIIT Training: Maximize Your Workout',
      excerpt: 'High-intensity interval training techniques for burning fat and building muscle...',
      image: 'https://images.unsplash.com/photo-1674834726923-3ba828d37846?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw1fHxneW0lMjB0cmFpbmluZyUyMGZpdG5lc3MlMjBlcXVpcG1lbnR8ZW58MHwwfHx8MTc2MjUxNzk5Mnww&ixlib=rb-4.1.0&q=85',
      author: 'Jake Thompson',
      date: 'Jan 5, 2025',
      category: 'Fitness'
    },
    {
      title: 'Mindfulness Through Movement',
      excerpt: 'How contemporary dance can be a form of meditation and self-discovery...',
      image: 'https://images.unsplash.com/photo-1758599879906-91085de59ccd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw0fHx5b2dhJTIwY2xhc3MlMjBpbnN0cnVjdG9yJTIwcGVhY2VmdWx8ZW58MHwwfHx8MTc2MjUxNzk5Mnww&ixlib=rb-4.1.0&q=85',
      author: 'Olivia Chen',
      date: 'Jan 3, 2025',
      category: 'Wellness'
    }
  ];

  return (
    <div className="blog-page">
      <section className="blog-hero">
        <div className="blog-hero-overlay"></div>
        <Container className="blog-hero-content">
          <h1 className="display-3 fw-bold text-white mb-3" data-aos="fade-up">Blog & News</h1>
          <p className="lead text-white" data-aos="fade-up" data-aos-delay="100">
            Tips, stories, and insights from our community
          </p>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <Row className="g-4">
            {posts.map((post, index) => (
              <Col lg={4} md={6} key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                <Card className="blog-card h-100">
                  <div className="blog-image-wrapper">
                    <img src={post.image} alt={post.title} />
                    <Badge bg="primary" className="blog-category">{post.category}</Badge>
                  </div>
                  <Card.Body className="p-4">
                    <div className="blog-meta mb-3">
                      <span className="me-3">
                        <FiUser className="me-1" size={14} />
                        {post.author}
                      </span>
                      <span>
                        <FiCalendar className="me-1" size={14} />
                        {post.date}
                      </span>
                    </div>
                    <Card.Title className="fw-bold mb-3">{post.title}</Card.Title>
                    <Card.Text className="text-muted mb-3">{post.excerpt}</Card.Text>
                    <a href="#" className="read-more">
                      Read More <FiArrowRight className="ms-1" />
                    </a>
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

export default Blog;