// src/components/Footer.jsx
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaFacebookF, FaYoutube, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Container>
          <Row className="gy-4">
            {/* Left: logo + contact */}
            <Col md={4}>
              <div className="footer-brand">
                <img src="/src/assets/logo.png" alt="Trading Floor logo" height="56" />
              </div>

              <ul className="footer-contact list-unstyled mt-3">
                <li><span className="contact-icon">📍</span> Hyderabad</li>
                <li><span className="contact-icon">✉️</span> tradingfloor.tf@gmail.com</li>
                <li><span className="contact-icon">📞</span> +91 9949271700</li>
              </ul>
            </Col>

            {/* Middle: quick links */}
            <Col md={4}>
              <h6 className="footer-heading">| Quick Links</h6>
              <Row>
                <Col xs={6}>
                  <ul className="footer-links list-unstyled">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#services">Services</a></li>
                    <li><a href="#pricing">Pricing</a></li>
                  </ul>
                </Col>
                <Col xs={6}>
                  <ul className="footer-links list-unstyled">
                    <li><a href="#performance">Performance</a></li>
                    <li><a href="#analysis">Analysis</a></li>
                    <li><a href="#policies">Policies</a></li>
                    <li><a href="#contact">Contact Us</a></li>
                  </ul>
                </Col>
              </Row>
            </Col>

            {/* Right: policies */}
            <Col md={4}>
              <h6 className="footer-heading">| Policies</h6>
              <ul className="footer-links list-unstyled">
                <li><a href="#escalation">Escalation Matrix</a></li>
                <li><a href="#privacy">Privacy Policy</a></li>
                <li><a href="#legal">Legal Disclaimer</a></li>
                <li><a href="#refund">Refund Policy</a></li>
              </ul>
            </Col>
          </Row>
        </Container>
      </div>

      <div className="footer-bottom">
        <Container>
          <Row className="align-items-center">
            <Col md={8}>
              <p className="mb-0 copyright">Copyright © {new Date().getFullYear()} Trading Floor | All rights reserved.</p>
            </Col>

            <Col md={4} className="text-md-end">
              <div className="social-icons">
                <a href="https://www.facebook.com" aria-label="Facebook"><FaFacebookF /></a>
                <a href="https://www.youtube.com/@TRADINGFLOORTELUGU" aria-label="YouTube"><FaYoutube /></a>
                <a href="https://www.instagram.com" aria-label="Instagram"><FaInstagram /></a>
                <a href="https://wa.me/919949271700" aria-label="WhatsApp"><FaWhatsapp /></a>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </footer>
  );
}
