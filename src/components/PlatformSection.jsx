// src/components/PlatformSection.jsx
import React from "react";
import { Container, Row, Col } from "react-bootstrap";

export default function PlatformSection() {
  const stats = [
    { value: "500,000+", label: "Traders & Learners Engaged" },
    { value: "10+", label: "Training Programs & Workshops" },
    { value: "7+yrs", label: "Experience" },
    { value: "100%", label: "Focus On Knowledge" },
  ];

  return (
    <section className="platform-section position-relative">
      {/* Dark banner */}
      <div className="platform-banner">
        <Container>
          <Row className="align-items-center gy-4">
            <Col md={6} className="text-left" data-aos="fade-right">
              <div className="small-tag text-orange mb-2">Reliable Learning</div>
              <h2 className="platform-title">Platform for Traders</h2>
            </Col>

            <Col md={6} data-aos="fade-left">
              <p className="text-light mb-3">
                <strong className="text-orange">At Trading Floor,</strong> we believe that real growth in trading comes from{" "}
                <strong>knowledge, discipline, and consistent practice</strong> — not shortcuts or guesswork.
              </p>

              <p className="text-light mb-2">
                We provide structured learning on <strong>price action strategies, trading psychology,</strong> and <strong>risk management,</strong> helping you trade with confidence in any market condition.
              </p>

              <p className="text-light mb-0">
                Whether you're starting out or sharpening your skills, Trading Floor is the trusted partner on your trading journey. Learn, share, and grow alongside like-minded traders.
              </p>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Overlay stats card */}
      <div className="stats-overlay">
        <Container>
          <Row className="g-0">
            {stats.map((s, i) => (
              <Col key={i} md={3} sm={6} xs={12} className="px-3 py-4">
                <div className="stat-card text-center h-100">
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label text-muted">{s.label}</div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </section>
  );
}
