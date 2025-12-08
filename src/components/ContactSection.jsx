// src/components/ContactSection.jsx
import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import contactillustrationImage  from  '/src/assets/contact-illustration.png'

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Simple client-side validation
    if (!form.name || !form.email || !form.message) {
      setStatus({ type: "error", text: "Please fill name, email and message." });
      return;
    }
    setStatus({ type: "loading", text: "Sending..." });

    try {
      // Example: send form to your API endpoint
      // Replace the URL below with your backend endpoint or third-party form service
      const resp = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!resp.ok) throw new Error("Network response not ok");

      setStatus({ type: "success", text: "Message sent. We will contact you soon." });
      setForm({ name: "", phone: "", email: "", message: "" });
    } catch (err) {
      console.error("contact for error",err)
      setStatus({ type: "error", text: "Failed to send. Please try again later." });
    }
  };

  return (
    <section className="contact-section py-5" id="contact">
      <Container>
        <Row className="align-items-center gy-4">
          {/* Left illustration */}
          <Col lg={5} md={12} className="text-center" data-aos="fade-right">
            <img
            src={contactillustrationImage}
              //  src="/src/assets/contact-illustration.png"
              alt="Contact illustration"
               className="img-fluid contact-illustration" 
                // src="/public/assets/contact-illustration.png"

            />
          </Col>

          {/* Right form */}
          <Col lg={7} md={12} data-aos="fade-left">
            <div className="small-tag text-orange mb-2">~CONTACT WITH US</div>
            <h2 className="contact-title fw-bold mb-3">Have any Question?</h2>

            <Form onSubmit={handleSubmit}>
              <Row className="g-3">
                <Col md={4}>
                  <Form.Group controlId="name">
                    <Form.Label className="small text-muted">Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Name"
                    />
                  </Form.Group>
                </Col>

                <Col md={4}>
                  <Form.Group controlId="phone">
                    <Form.Label className="small text-muted">Phone</Form.Label>
                    <Form.Control
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Phone"
                    />
                  </Form.Group>
                </Col>

                <Col md={4}>
                  <Form.Group controlId="email">
                    <Form.Label className="small text-muted">Email</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Email"
                    />
                  </Form.Group>
                </Col>

                <Col xs={12}>
                  <Form.Group controlId="message">
                    <Form.Label className="small text-muted">Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={5}
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Message"
                    />
                  </Form.Group>
                </Col>

                <Col xs={12} className="text-start">
                  <Button type="submit" className="btn-send">
                    {status?.type === "loading" ? "Sending..." : "Send My Message"}
                  </Button>
                </Col>

                {status && (
                  <Col xs={12}>
                    <div
                      className={
                        status.type === "success"
                          ? "form-status form-status-success"
                          : status.type === "error"
                          ? "form-status form-status-error"
                          : "form-status"
                      }
                    >
                      {status.text}
                    </div>
                  </Col>
                )}
              </Row>
            </Form>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
