// src/pages/Performance.jsx
import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "./Performance.css"; // make sure this file exists in the same folder

export default function Performance() {
  return (
    <main className="performance-page">
      {/* ============== HERO BANNER ============== */}
      <section className="performance-hero">
        <div className="performance-hero-overlay">
          <Container>
            <Row className="align-items-center" style={{ minHeight: "260px" }}>
              <Col>
                <h1 className="performance-hero-title">PERFORMANCE</h1>
                <p className="performance-hero-breadcrumb">
                  HOME <span>|</span> <span className="active">PERFORMANCE</span>
                </p>
              </Col>
            </Row>
          </Container>
        </div>
      </section>

      {/* ============== THREE PERFORMANCE BUTTONS ============== */}
      <section className="py-4 performance-tabs-section">
        <Container>
          <Row className="g-3 justify-content-center">
            <Col md={4} sm={12}>
              <Button className="perf-tab-btn w-100">
                Index Option Performance
              </Button>
            </Col>
            <Col md={4} sm={12}>
              <Button className="perf-tab-btn w-100">
                Equity Performance
              </Button>
            </Col>
            <Col md={4} sm={12}>
              <Button className="perf-tab-btn w-100">
                Commodity Performance
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </main>
  );
}
