// src/pages/Pricing.jsx  (or src/pages/services/Pricing.jsx)
import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import "./Pricing.css"; // adjust path if your CSS is elsewhere

export default function Pricing() {
  const benefits = [
    "Advanced Price Action Training",
    "Exclusive Market Insights",
    "Risk Management Strategies",
    "Trading Psychology Mastery",
  ];

  return (
    <main className="pricing-page">
      {/* ================= HERO BANNER (PRICING) ================= */}
      <section className="pricing-hero">
        <div className="pricing-hero-overlay">
          <Container>
            <Row className="align-items-center" style={{ minHeight: "260px" }}>
              <Col>
                <h1 className="pricing-hero-title">PRICING</h1>
                <p className="pricing-hero-breadcrumb">
                  HOME <span>|</span> <span className="active">PRICING</span>
                </p>
              </Col>
            </Row>
          </Container>
        </div>
      </section>

      {/* ================= INTRO TEXT ================= */}
      <section className="py-5 text-center">
        <Container style={{ maxWidth: "900px" }}>
          <p className="text-uppercase text-orange mb-2 fw-semibold">
            Pricing Package
          </p>
          <h2 className="fw-bold mb-3">
            Choose the best plan that fit for you
          </h2>
          <p className="text-muted">
            At <strong>Trading Floor</strong>, we believe every trader’s journey
            is unique. That’s why we offer flexible learning plans designed to
            suit beginners, intermediate traders, and advanced learners.
          </p>
        </Container>
      </section>

      {/* ================= PRICING CARDS ================= */}
      <section className="pb-5">
        <Container>
          <Row className="g-4 justify-content-center">
            {/* -------- TF Elite (Monthly) -------- */}
            <Col md={4}>
              <Card className="pricing-card h-100 text-center">
                <Card.Body>
                  <h4 className="fw-bold mb-3">TF Elite</h4>

                  <p className="price-old">₹4999</p>
                  <p className="price-new mb-0">₹4499</p>
                  <p className="duration">/ Monthly</p>

                  <div className="pricing-features mb-4">
                    <p>BANK-NIFTY</p>
                    <p>SENSEX NIFTY</p>
                    <p>50 EQUITY</p>
                    <p>NIFTY 50</p>
                    <p>COMMODITY</p>
                  </div>

                  <Button className="btn-plan w-100">Choose Plan</Button>
                </Card.Body>
              </Card>
            </Col>

            {/* -------- TF Elite Pro (Yearly - Best Choice) -------- */}
            <Col md={4}>
              <div className="position-relative h-100">
                <span className="best-choice-ribbon">BEST CHOICE</span>
                <Card className="pricing-card featured h-100 text-center">
                  <Card.Body>
                    <h4 className="fw-bold mb-3">TF Elite Pro</h4>

                    <p className="price-old">₹15999</p>
                    <p className="price-new mb-0">₹12999</p>
                    <p className="duration">/ Yearly</p>

                    <div className="pricing-features mb-4">
                      <p>BANK-NIFTY</p>
                      <p>SENSEX</p>
                      <p>NIFTY 50</p>
                      <p>EQUITY</p>
                      <p>COMMODITY</p>
                    </div>

                    <Button className="btn-plan btn-featured w-100">
                      Choose Plan
                    </Button>
                  </Card.Body>
                </Card>
              </div>
            </Col>

            {/* -------- TF Elite (Half-Yearly) -------- */}
            <Col md={4}>
              <Card className="pricing-card h-100 text-center">
                <Card.Body>
                  <h4 className="fw-bold mb-3">TF Elite</h4>

                  <p className="price-old">₹12999</p>
                  <p className="price-new mb-0">₹8999</p>
                  <p className="duration">/ Half-Yearly</p>

                  <div className="pricing-features mb-4">
                    <p>BANK-NIFTY</p>
                    <p>SENSEX NIFTY</p>
                    <p>50 EQUITY</p>
                    <p>NIFTY 50</p>
                    <p>COMMODITY</p>
                  </div>

                  <Button className="btn-plan w-100">Choose Plan</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= BENEFITS (3 COLUMNS) ================= */}
      <section className="pb-5">
        <Container>
          <Row className="g-4">
            {[0, 1, 2].map((col) => (
              <Col md={4} key={col}>
                <Card className="benefit-card h-100 shadow-sm border-0">
                  <Card.Body>
                    <h6 className="fw-bold mb-3">Benefit :</h6>
                    <ul className="list-unstyled mb-0 small">
                      {benefits.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </main>
  );
}
