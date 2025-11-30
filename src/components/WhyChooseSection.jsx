// src/components/WhyChooseSection.jsx
import React from "react";
import { Container, Row, Col, Accordion, Card } from "react-bootstrap";

const items = [
  {
    title: "Trusted by Traders",
    content:
      "Our programs are designed by experienced traders and trusted by learners who want practical, no-nonsense trading education.",
    openByDefault: true,
  },
  {
    title: "Learn with Confidence",
    content:
      "Practical lessons, clear examples, and real-world setups to help you trade with a repeatable process.",
  },
  {
    title: "Secure & Supportive Community",
    content:
      "A like-minded community where you can ask questions, review trades and learn from others’ experiences.",
  },
  {
    title: "Mentorship & Hands-on Workshops",
    content:
      "Live sessions and feedback to sharpen your edge through real-time mentor guidance.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="why-section py-5" id="why-us">
      <Container>
        <Row className="align-items-center gy-4">
          {/* Left illustration */}
          <Col lg={6} md={12} className="text-center" data-aos="fade-right">
            <img
              src="/src/assets/why-illustration.png"
              alt="Thinking traders illustration"
              className="img-fluid why-illustration"
              style={{ maxHeight: 420 }}
            />
          </Col>

          {/* Right content */}
          <Col lg={6} md={12} data-aos="fade-left">
            <div className="small-tag text-orange mb-2">Why choose us</div>
            <h2 className="why-title fw-bold mb-3">
              Experience that takes your trading to new heights
            </h2>

            <p className="text-muted mb-4">
              At <strong className="text-orange">Trading Floor</strong>, we focus on building traders through knowledge,
              discipline, and consistency. Our approach combines practical learning, mentorship, and a supportive community — helping you trade smarter, not riskier.
            </p>

            {/* Highlight boxed text */}
            <div className="highlight-box mb-3">
              <strong>— Trusted by Traders</strong>
              <div className="mt-2 text-muted">
                Our programs are designed by experienced traders and trusted by learners who want practical, no-nonsense trading education.
              </div>
            </div>

            {/* Accordion */}
            <Accordion defaultActiveKey="0" flush>
              {items.map((it, idx) => (
                <Accordion.Item eventKey={String(idx)} key={idx}>
                  <Accordion.Header>
                    <span className={idx === 0 ? "fw-bold" : ""}>{it.title}</span>
                  </Accordion.Header>
                  <Accordion.Body>{it.content}</Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
