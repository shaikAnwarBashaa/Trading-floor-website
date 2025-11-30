// src/components/WelcomeSection.jsx
import React from "react";
import { Container, Row, Col } from "react-bootstrap";

export default function WelcomeSection() {
  return (
    <section className="welcome-section py-5" id="welcome">
      <Container>
        <Row className="align-items-center g-4">
          {/* Left side illustration */}
          <Col md={6} data-aos="fade-right">

          <h6 className="text-uppercase fw-bold text-orange mb-3">
             || Welcome to  <span className="text-dark">Trading Floor</span>
            </h6>

            <img
              src="/src/assets/welcome-illustration.png"
              alt="Team discussing trading strategies"
              className="img-fluid"
            />
          </Col>

          {/* Right side text */}
          <Col md={6} data-aos="fade-left">
            {/* <h6 className="text-uppercase fw-bold text-orange mb-3">
              Welcome to <span className="text-dark">Trading Floor</span>
            </h6> */}

            <h2 className="fw-bold mb-3 text-dark">
              Your gateway to mastering the stock market
            </h2>

            <p className="text-muted mb-3">
              We provide a simple and structured approach to learning price
              action, risk management, and disciplined trading. Our mission is
              to help traders build confidence, sharpen their strategies, and
              achieve consistency in their financial journey.
            </p>

            <p className="text-muted">
              <span className="fw-semibold text-orange">At Trading Floor,</span>{" "}
              we believe every trader has the potential to succeed. That’s why
              we simplify stock market concepts and focus on the foundations –
              price action, discipline, and risk control. With the right
              knowledge, consistent practice, and support, you can turn trading
              into a skill that lasts a lifetime.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
