// src/pages/analysis/CommodityAnalysis.jsx
import React from "react";
import { Container, Row, Col } from "react-bootstrap";

export default function CommodityAnalysis() {
  return (
    <section className="py-5">
      <Container>
        <Row>
          <Col>
            <h2 className="mb-3">Commodity Performance</h2>
            <p>
              Commodity performance content — place charts / content specific to commodities here.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
