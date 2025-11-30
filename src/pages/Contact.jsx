// src/pages/Contact.jsx
import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import "./Contact.css"; // Create this file for styling

export default function Contact() {
  return (
    <main className="contact-page">

      {/* ================= HERO SECTION ================= */}
      <section className="contact-hero">
        <div className="contact-hero-overlay">
          <Container>
            <Row style={{ minHeight: "260px" }} className="align-items-center">
              <Col>
                <h1 className="contact-title">Get In Touch</h1>
                <p className="contact-breadcrumb">
                  HOME <span>|</span> <span className="active">CONTACT</span>
                </p>
              </Col>
            </Row>
          </Container>
        </div>
      </section>

      {/* ================= ABOUT CONTACT TEXT + MAP ================= */}
      <section className="py-5">
        <Container>
          <Row className="align-items-center">

            {/* LEFT TEXT */}
            <Col md={6}>
              <h2 className="fw-bold mb-3">
                Feel free to keep in touch with us
              </h2>
              <p style={{ maxWidth: "550px" }}>
                Whether you’re interested in <strong>our packages, mentorship, or general inquiries</strong>,
                reach out via phone, email, or the contact form below.
                Our team is committed to providing <strong>prompt and helpful support.</strong>
              </p>
            </Col>

            {/* RIGHT MAP */}
            <Col md={6}>
              <iframe
                title="Google Map"
                src="https://maps.google.com/maps?q=Hyderabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= CONTACT DETAILS ================= */}
      <section className="py-4 contact-details-section">
        <Container>
          <Row className="g-4">

            <Col md={4}>
              <div className="contact-box">
                <div className="icon-box bg-orange">
                  <i className="bi bi-geo-alt-fill"></i>
                </div>
                <h5>Our Office</h5>
                <p>Hyderabad, India</p>
              </div>
            </Col>

            <Col md={4}>
              <div className="contact-box">
                <div className="icon-box bg-orange">
                  <i className="bi bi-envelope-fill"></i>
                </div>
                <h5>Email</h5>
                <p>tradingfloor.tf@gmail.com</p>
              </div>
            </Col>

            <Col md={4}>
              <div className="contact-box">
                <div className="icon-box bg-orange">
                  <i className="bi bi-telephone-fill"></i>
                </div>
                <h5>Phone</h5>
                <p>+91 9949271700</p>
              </div>
            </Col>

          </Row>
        </Container>
      </section>

      {/* ================= CONTACT FORM ================= */}
      <section className="py-5">
        <Container>
          <div className="contact-form-card">
            <h2 className="text-center fw-bold mb-3">Let's Talk</h2>
            <p className="text-center mb-4">
              Our team is committed to providing <strong>prompt and helpful support.</strong>
            </p>

            <Form>
              <Row className="g-3">
                <Col md={4}>
                  <Form.Control type="text" placeholder="Name" />
                </Col>
                <Col md={4}>
                  <Form.Control type="text" placeholder="Phone" />
                </Col>
                <Col md={4}>
                  <Form.Control type="email" placeholder="Email" />
                </Col>

                <Col md={12}>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    placeholder="Message"
                  />
                </Col>

                <Col md={12} className="text-center">
                  <Button className="submit-btn">Send My Message</Button>
                </Col>
              </Row>
            </Form>
          </div>
        </Container>
      </section>

      {/* ================= SOCIAL LINKS ================= */}
      <section className="social-section py-5 text-center">
        <h3 className="fw-bold mb-3">Follow our social media</h3>

        <div className="social-icons">
          <i className="bi bi-facebook"></i>
          <i className="bi bi-youtube"></i>
          <i className="bi bi-instagram"></i>
          <i className="bi bi-whatsapp"></i>
        </div>
      </section>

    </main>
  );
}
