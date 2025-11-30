// src/pages/services/ServicesIndex.jsx
import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const services = [
  { key: "equity", title: "Equity Trading", desc: "Access structured guidance to trade stock futures efficiently.", link: "/services/equity" },
  { key: "commodity", title: "Commodity Trading", desc: "Purchase & sell raw materials and derivatives for profit opportunities.", link: "/services/commodity" },
  { key: "derivative", title: "Derivative Trading", desc: "Contracts that derive their value from underlying assets such as stocks and commodities.", link: "/services/derivative" },
];

export default function ServicesIndex() {
  return (
    <main>
      <Container className="py-5">
        <h2 className="text-center mb-4">Our Popular Services</h2>

        <Row className="g-4">
          {services.map((s) => (
            <Col key={s.key} md={4}>
              <Card className="h-100 shadow-sm">
                <Card.Body className="d-flex flex-column">
                  <div className="mb-3">
                    {/* Add icons/images if you want: src/assets/... */}
                  </div>
                  <Card.Title>{s.title}</Card.Title>
                  <Card.Text className="flex-grow-1">{s.desc}</Card.Text>

                  <div className="mt-3">
                    <Button as={Link} to={s.link} variant="primary">
                      Read More
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </main>
  );
}
