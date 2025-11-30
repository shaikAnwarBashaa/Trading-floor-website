// src/components/TestimonialsSection.jsx
import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const testimonials = [
  {
    text:
      "Finally, a platform that teaches practical price action instead of relying on complicated indicators. Highly recommended for anyone serious about trading.",
    name: "Priya M.",
    role: "Equity Trader",
  },
  {
    text:
      "The mentorship and live workshops gave me clarity on market structures. I now have a trading plan I can stick to with confidence.",
    name: "Anil S.",
    role: "Bank Nifty Trader",
  },
  {
    text:
      "Trading Floor changed the way I see the markets. The focus on risk management and discipline helped me control my emotions and trade smarter.",
    name: "Ramesh K.",
    role: "Independent Trader",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="testimonials-section py-5" id="testimonials">
      <Container>
        <div className="text-center mb-4">
          <h6 className="text-uppercase text-orange fw-semibold">Testimonials</h6>
          <h2 className="fw-bold">Our Clients Reviews</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: 700 }}>
            Hear from traders who’ve grown their skills and confidence with Trading Floor.
          </p>
        </div>

        <Row className="g-4">
          {testimonials.map((t, i) => (
            <Col key={i} md={4} sm={6} xs={12}>
              <div className="testimonial-bubble h-100">
                <p className="testimonial-text">“{t.text}”</p>

                <div className="testimonial-pointer" />

                <div className="testimonial-author mt-3">
                  <strong className="d-block">{t.name}</strong>
                  <small className="text-orange">{t.role}</small>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
