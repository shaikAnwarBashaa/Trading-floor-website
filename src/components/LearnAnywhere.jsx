// src/components/LearnAnywhere.jsx
import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";

export default function LearnAnywhere() {
  return (
    <section className="learn-anywhere-section">
      <Container>
        <Row className="align-items-center">
          {/* Left text + CTA */}
          <Col lg={6} md={12} className="pe-lg-5" data-aos="fade-right">
            <h2 className="learn-title">
              Learn Anytime, <span className="text-gradient">Anywhere</span>
            </h2>

            <p className="text-muted mb-4">
              Access <strong>Trading Floor's learning resources, workshops, and community support</strong> from any device. Stay connected to market insights, improve your skills, and grow as a trader—whether you're at home or on the go.
            </p>

            <div>
              <Button className="btn-join me-3">
                Join Now <span aria-hidden="true">➜</span>
              </Button>
            </div>
          </Col>

          {/* Right image */}
          <Col lg={6} md={12} className="text-end" data-aos="fade-left">
            <div className="learn-image-wrap">
              <img
                src="/src/assets/learn-charts.png"
                alt="Multiple trading charts"
                className="img-fluid learn-image"
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
