// src/components/FeaturesSection.jsx
import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

import featurepriceactionImage from '../assets/feature-price-action.png'
import riskmangementImage from '../assets/feature-risk-management.png'
import featurePsychology  from '../assets/feature-psychology.png'
import featureBeginnerPath from '../assets/feature-beginner-path.png'
import featureCommunity  from  "../assets/feature-community.png"
import featureWorkshop  from   "../assets/feature-workshop.png"
const features = [
  {
    title: "Price Action Trading",
    desc:
      "Learn to read candlestick patterns, support & resistance, and chart movements without relying on complicated indicators.",
    // img: "/src/assets/feature-price-action.png",
     img :featurepriceactionImage
  },
  {
    title: "Risk Management",
    desc:
      "Protect your capital, manage position sizing, and build strategies that ensure long-term growth.",
    // img: "/src/assets/feature-risk-management.png",
    img:riskmangementImage
  },
  {
    title: "Trading psychology",
    desc:
      "Master discipline, patience, and emotional control to trade with clarity and confidence.",
    img: featurePsychology
  },
  {
    title: "Beginner to Pro Learning Path",
    desc:
      "Step-by-step training tailored for both new and experienced traders.",
    img: featureBeginnerPath
    
  },
  {
    title: "Community Learning",
    desc:
      "Engage with a like-minded trader community to share ideas, strategies, and market insights.",
    img: featureCommunity,
  },
  {
    title: "Workshop & mentorship",
    desc:
      "Interactive sessions and one-on-one guidance to sharpen your trading edge.",
    img: featureWorkshop,
  },
];

export default function FeaturesSection() {
  return (
    <section className="features-section py-5" id="features">
      <Container>
        <div className="text-center mb-5">
          <h6 className="text-uppercase text-orange fw-semibold">Community Features</h6>
          <h2 className="fw-bold">The Best Learning We Offer</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: 820 }}>
            At <strong className="text-orange">Trading Floor</strong>, we provide structured learning programs and guidance designed to help you master the markets with confidence.
          </p>
        </div>

        <Row className="g-4 justify-content-center">
          {features.map((f, idx) => (
            <Col key={idx} md={4} sm={6} xs={12}>
              <Card className="feature-card h-100 text-center p-3">
                <div className="feature-img-wrap">
                  <Card.Img
                    src={f.img}
                    alt={f.title}
                    className="img-fluid mx-auto d-block"
                    style={{ width: 140, height: "auto" }}
                  />
                </div>

                <Card.Body className="pt-3">
                  <Card.Title className="fw-bold feature-title">{f.title}</Card.Title>
                  <Card.Text className="text-muted feature-desc">{f.desc}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
