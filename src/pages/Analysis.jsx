// src/pages/Analysis.jsx
import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./Analysis.css"; // same folder: src/pages/Analysis.css

export default function Analysis() {
  const navigate = useNavigate();

  return (
    <main className="analysis-page">
      {/* HERO */}
      <section className="analysis-hero">
        <div className="analysis-hero-overlay">
          <Container>
            <Row className="align-items-center" style={{ minHeight: "260px" }}>
              <Col>
                <h1 className="analysis-hero-title">ANALYSIS</h1>
                <p className="analysis-hero-breadcrumb">
                  HOME <span>|</span> <span className="active">ANALYSIS</span>
                </p>
              </Col>
            </Row>
          </Container>
        </div>
      </section>

      {/* ACTION BUTTONS */}
      <section className="py-4 analysis-tabs-section">
        <Container>
          <Row className="g-3 justify-content-center">
            <Col md={4} sm={12}>
              <Button
                className="analysis-tab-btn w-100"
                onClick={() => navigate("/analysis/index-option")}
              >
                Index Option Performance
              </Button>
            </Col>

            <Col md={4} sm={12}>
              <Button
                className="analysis-tab-btn w-100"
                onClick={() => navigate("/analysis/equity")}
              >
                Equity Performance
              </Button>
            </Col>

            <Col md={4} sm={12}>
              <Button
                className="analysis-tab-btn w-100"
                onClick={() => navigate("/analysis/commodity")}
              >
                Commodity Performance
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      {/* You can render an <Outlet /> here if Analysis has nested children shown on same page.
          We keep this page simple — routes below will load separate pages. */}
    </main>
  );
}
