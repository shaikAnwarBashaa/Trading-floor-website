// src/components/TrustedBySection.jsx
import React from "react";
import { Container, Row, Col } from "react-bootstrap";

export default function TrustedBySection() {
  return (
    <section className="trustedby-section py-5" aria-label="Trusted by traders">
      <Container>
        <Row>
          <Col>
            <div className="trusted-inner text-center">
              <h2 className="trusted-heading">
                <span className="text-orange">Trading Floor</span>{" "}
                <span className="trusted-em">Trusted by Traders</span>
                <br />
                <span className="trusted-sub">Across India &amp; Beyond</span>
              </h2>

              <p className="trusted-lead mx-auto mt-3">
                Trading Floor is helping <strong>thousands of learners and traders</strong> build strong market knowledge.
                With a focus on <strong>price action, discipline, and risk management</strong>, our community is growing every day with traders who want to trade smarter, not riskier.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
