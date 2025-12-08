// src/pages/Policies.jsx
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./Policies.css"; // same folder - create Policies.css
import policiesImage from  "/public/assets/policies-illustration.png"
export default function Policies() {
  return (
    <main className="policies-page">
      {/* HERO */}
     


     

      {/* MAIN CONTENT */}
      <section className="py-5 policies-content">
        <Container>
          {/* top illustration (optional) */}
          <Row className="justify-content-center mb-4">
            <Col md={10} lg={8} className="text-center">
              <img
                // src="/src/assets/policies-illustration.png"

                src={policiesImage}

                alt="Policies illustration"
                className="img-fluid policies-illustration"
              />
            </Col>
          </Row>

          <Row className="justify-content-center">
            <Col lg={10}>
              <h2>POLICIES</h2>
              <p>
                TradingFloor is an educational platform only. We are not
                SEBI-registered investment advisors or research analysts. The
                content, strategies, and discussions shared on our website,
                WhatsApp, live sessions, or training programs are for
                educational and informational purposes only.
              </p>

              <ul className="mt-3">
                <li>We do not provide stock tips, buy/sell calls, or portfolio management services.</li>
                <li>Trading and investing in financial markets involve high risk. Past performance does not guarantee future success.</li>
                <li>Users must exercise caution, conduct due diligence, and consult a SEBI-registered financial advisor before making investment decisions.</li>
                <li>TradingFloor and its team are not responsible for any direct, indirect, or incidental losses incurred from applying concepts taught in our programs.</li>
              </ul>

              {/* Investor Charter */}
              <h3 className="mt-4">Investor Charter</h3>
              <ul>
                <li>Our Commitment to Learners & Traders</li>
                <li>We believe in empowering individuals with the right skills, mindset, and knowledge to trade responsibly.</li>
              </ul>

              {/* Our Role */}
              <h3 className="mt-4">Our Role</h3>
              <ul>
                <li>Provide structured educational programs on price action, risk management, and trading psychology.</li>
                <li>Offer mentorship and community learning for long-term consistency.</li>
                <li>Share industry insights to help traders stay updated.</li>
              </ul>

              {/* What We Do Not Do */}
              <h3 className="mt-4">What We Do Not Do</h3>
              <ul>
                <li>We do not provide investment recommendations or guaranteed returns.</li>
                <li>We do not execute trades or handle client funds.</li>
              </ul>

              {/* Standard Disclosure & Privacy */}
              <h3 className="mt-4">Standard Disclosure</h3>
              <p>
                TradingFloor is not a SEBI-registered investment advisor or research analyst. Educational content is based on price action techniques and market psychology.
              </p>

              <h3 className="mt-4">Privacy Policy</h3>
              <p>We respect your privacy and are committed to protecting it.</p>
              <ul>
                <li>Data we collect: name, contact details, payment details (if any), usage data.</li>
                <li>We use data to provide services, improve experience, and send updates (only if opted-in).</li>
                <li>We do not sell user data to third parties.</li>
              </ul>

              <h3 className="mt-4">Terms & Conditions</h3>
              <ul>
                <li>Access to programs is non-transferable and time-bound.</li>
                <li>Sharing, recording, or redistribution of our content is prohibited.</li>
                <li>Payments once made are governed by our refund policy.</li>
              </ul>

              <h3 className="mt-4">Legal Disclaimer</h3>
              <p>
                TradingFloor is an independent education provider. We are not responsible for any financial losses resulting from the use of our content.
              </p>

              <h3 className="mt-4">Refund Policy</h3>
              <ul>
                <li>No refunds will be provided once services/content are accessed (except in specific exceptional cases).</li>
                <li>Refund requests (if applicable) must be raised within 7 working days of payment with proof.</li>
              </ul>

            </Col>
          </Row>
        </Container>
      </section>
    </main>
  );
}
