// src/components/ServicesSection.jsx
import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

export default function ServicesSection() {
  const services = [
    {
      title: "Equity Trading",
      description:
        "Access structured guidance to trade stock futures efficiently, identifying high-probability setups and trends.",
      image: "/src/assets/equity.png",
    },
    {
      title: "Commodity Trading",
      description:
        "Commodity trading involves purchasing and selling raw materials and their derivatives for profit opportunities.",
      image: "/src/assets/commodity.png",
    },
    {
      title: "Derivative Trading",
      description:
        "Derivative trading involves contracts that derive their value from underlying assets like stocks, indices, and commodities.",
      image: "/src/assets/derivative.png",
    },
  ];

  return (
    <section className="services-section py-5" id="services">
      <Container>
        {/* Section heading */}
        <div className="text-center mb-5">
          <h6 className="text-uppercase text-orange fw-semibold">
            Our Popular Services
          </h6>
          <h3 className="fw-bold text-dark mt-2">
            Trading Floor <span className="text-orange">Learn, Earn, and Grow!</span>
          </h3>
          <p className="text-muted mt-3">
            Trade smarter with Trading Floor! Get expert guidance and structured learning on{" "}
            <strong>Options, Futures, Equity, Commodities,</strong> and{" "}
            <strong>Price Action Trading</strong> to build consistent profits and long-term success.
          </p>
        </div>

        {/* Cards */}
        <Row className="g-4 justify-content-center">
          {services.map((service, index) => (
            <Col md={4} sm={6} xs={12} key={index}>
              <Card className="service-card shadow-sm border-0 h-100 text-center p-3">
                <Card.Img
                  variant="top"
                  src={service.image}
                  alt={service.title}
                  className="img-fluid mx-auto my-3"
                  style={{ width: "120px", height: "auto" }}
                />
                <Card.Body>
                  <Card.Title className="fw-bold text-dark mb-3">
                    {service.title}
                  </Card.Title>
                  <Card.Text className="text-muted mb-4">
                    {service.description}
                  </Card.Text>
                  <Button className="btn-dark-blue px-4 py-2">Read More</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
