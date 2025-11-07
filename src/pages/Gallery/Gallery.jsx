import { useState, useEffect } from 'react';
import { Container, Row, Col, Modal, Button } from 'react-bootstrap';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import AOS from 'aos';
import './Gallery.css';

const Gallery = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    window.scrollTo(0, 0);
  }, []);

  const images = [
    { url: 'https://images.unsplash.com/photo-1689838845941-0a1321e51112?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw3fHxkYW5jZSUyMHBlcmZvcm1hbmNlJTIwc3RhZ2UlMjBkcmFtYXRpY3xlbnwwfDB8fHwxNzYyNTE3OTk2fDA&ixlib=rb-4.1.0&q=85', category: 'Performance', alt: 'Kazuo ota on Unsplash - Dance performance' },
    { url: 'https://images.unsplash.com/photo-1760568174045-0e89a671ed97?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw1fHxncm91cCUyMGZpdG5lc3MlMjBjbGFzcyUyMGV4ZXJjaXNlfGVufDB8MXx8fDE3NjI1MTc5OTZ8MA&ixlib=rb-4.1.0&q=85', category: 'Classes', alt: 'Dasha Melnik on Unsplash - Group fitness' },
    { url: 'https://images.unsplash.com/photo-1639485529326-a12df10446c4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw0fHxzdHVkaW8lMjBpbnRlcmlvciUyMG1pcnJvcnMlMjBtb2Rlcm58ZW58MHwwfHx8MTc2MjUxNzk5Nnww&ixlib=rb-4.1.0&q=85', category: 'Studio', alt: 'Ewan Buck on Unsplash - Studio interior' },
    { url: 'https://images.unsplash.com/photo-1552286450-4a669f880062?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxzdHJldGNoaW5nJTIwZmxleGliaWxpdHklMjB3ZWxsbmVzcyUyMHRyYWluaW5nfGVufDB8Mnx8fDE3NjI1MTc5OTd8MA&ixlib=rb-4.1.0&q=85', category: 'Wellness', alt: 'madison lavern on Unsplash - Stretching' },
    { url: 'https://images.unsplash.com/photo-1697637270631-c2a0d6b0dd7a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxkYW5jZXJzJTIwc3R1ZGlvJTIwbW90aW9uJTIwZW5lcmd5fGVufDB8MHx8fDE3NjI1MTc5OTJ8MA&ixlib=rb-4.1.0&q=85', category: 'Dance', alt: 'Donna Elliot on Unsplash - Dancers' },
    { url: 'https://images.unsplash.com/photo-1687350119840-3e2cc5977e92?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwzfHxneW0lMjB0cmFpbmluZyUyMGZpdG5lc3MlMjBlcXVpcG1lbnR8ZW58MHwwfHx8MTc2MjUxNzk5Mnww&ixlib=rb-4.1.0&q=85', category: 'Gym', alt: 'Moment PTP on Unsplash - Gym' },
    { url: 'https://images.unsplash.com/photo-1685339009948-d807094b1457?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw0fHxiYWxsZXQlMjBkYW5jZXJzJTIwZWxlZ2FudCUyMHN0dWRpb3xlbnwwfDB8fHwxNzYyNTE3OTkyfDA&ixlib=rb-4.1.0&q=85', category: 'Ballet', alt: 'Ken S on Unsplash - Ballet' },
    { url: 'https://images.unsplash.com/photo-1662549905044-e3f71c293989?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHx6dW1iYSUyMGZpdG5lc3MlMjBncm91cCUyMHdvcmtvdXR8ZW58MHwwfHx8MTc2MjUxNzk5Mnww&ixlib=rb-4.1.0&q=85', category: 'Zumba', alt: 'Rendy Novantino on Unsplash - Zumba' },
    { url: 'https://images.unsplash.com/photo-1547637964-f049a7f317bc?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxoaXAlMjBob3AlMjBkYW5jZSUyMHVyYmFuJTIwZW5lcmd5fGVufDB8MHx8fDE3NjI1MTc5OTJ8MA&ixlib=rb-4.1.0&q=85', category: 'Hip Hop', alt: 'Hangula lucas on Unsplash - Hip hop' }
  ];

  const handleImageClick = (image, index) => {
    setSelectedImage(image);
    setSelectedIndex(index);
    setShowModal(true);
  };

  const handlePrevious = () => {
    const newIndex = selectedIndex === 0 ? images.length - 1 : selectedIndex - 1;
    setSelectedIndex(newIndex);
    setSelectedImage(images[newIndex]);
  };

  const handleNext = () => {
    const newIndex = selectedIndex === images.length - 1 ? 0 : selectedIndex + 1;
    setSelectedIndex(newIndex);
    setSelectedImage(images[newIndex]);
  };

  return (
    <div className="gallery-page">
      <section className="gallery-hero">
        <div className="gallery-hero-overlay"></div>
        <Container className="gallery-hero-content">
          <h1 className="display-3 fw-bold text-white mb-3" data-aos="fade-up">Gallery</h1>
          <p className="lead text-white" data-aos="fade-up" data-aos-delay="100">
            Moments captured from our vibrant community
          </p>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <Row className="g-3 gallery-grid">
            {images.map((image, index) => (
              <Col lg={4} md={6} key={index} data-aos="fade-up" data-aos-delay={index * 50}>
                <div 
                  className="gallery-item"
                  onClick={() => handleImageClick(image, index)}
                >
                  <img src={image.url} alt={image.alt} />
                  <div className="gallery-overlay">
                    <span className="gallery-category">{image.category}</span>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="xl" centered className="gallery-modal">
        <Modal.Body className="p-0">
          <Button 
            variant="link" 
            className="modal-close"
            onClick={() => setShowModal(false)}
          >
            <FiX size={30} />
          </Button>
          <Button 
            variant="link" 
            className="modal-nav modal-prev"
            onClick={handlePrevious}
          >
            <FiChevronLeft size={40} />
          </Button>
          <Button 
            variant="link" 
            className="modal-nav modal-next"
            onClick={handleNext}
          >
            <FiChevronRight size={40} />
          </Button>
          {selectedImage && (
            <img src={selectedImage.url} alt={selectedImage.alt} className="modal-image" />
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Gallery;