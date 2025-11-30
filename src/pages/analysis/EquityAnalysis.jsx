// src/pages/analysis/EquityAnalysis.jsx
import React from "react";
import { Container, Row, Col } from "react-bootstrap";

export default function EquityAnalysis() {
  return (
    <section className="py-5">
      <Container>
        <Row>
          <Col>
            <h2 className="mb-3">Equity Performance</h2>
            <p>
              Equity performance content goes here — charts, tables, or components you use for
              equity analysis.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
