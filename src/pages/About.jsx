// src/pages/About.jsx
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import aboutImge from '/assets/about-illustration.png'
import visionImage from "/src/assets/vision-icon.png"
import missionImage  from '/src/assets/mission-icon.png'
import valueImage from '/src/assets/values-icon.png'
export default function About() {
  return (
    <main>
      {/* Hero / banner */}
      <section className="page-hero">
        <div className="hero-inner" style={{ background: "linear-gradient(#0b2433, #0a1c2b)" }}>
          <Container>
            <Row className="py-5">
              <Col>
                <h1 className="display-5 text-white">Our Company</h1>
                <p className="text-light">Home | About Us</p>
              </Col>
            </Row>
          </Container>
        </div>
      </section>

      {/* About content */}
      <section className="about-content py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <h6 className="text-orange">Who we are</h6>
              <h2 className="fw-bold">About Trading Floor</h2>
              <p>
                Welcome to Trading Floor — a learning and community platform created to simplify the world of stock markets.
                We focus on price action, trading discipline, and risk management to help individuals improve their understanding of financial markets.
              </p>
              <p>
                Our aim is to educate traders so they can make independent, informed decisions. We strongly believe trading success comes from
                knowledge, practice, and consistency.
              </p>
            </Col>

            <Col lg={6} className="text-center">
              <img
                // src="/src/assets/about-illustration.png"
                src={aboutImge}
                alt="about illustration"
                className="img-fluid"
                style={{ maxWidth: 420 }}
              />
            </Col>
          </Row>
        </Container>
      </section>



    {/* Vision – Mission – Values */}
<section className="vmv-section py-5">
  <Container>
    <Row className="gy-4">

      {/* Vision */}
      <Col lg={4} md={6}>
        <div className="vmv-card shadow-lg p-4 text-center">
          <img 
            // src="/src/assets/vision-icon.png" 
            src={visionImage}
            alt="Vision" 
            className="vmv-icon mb-3"
            width="80"
          />
          <h3 className="fw-bold mb-2">Vision</h3>
          <h6 className="text-muted fw-semibold mb-3">
            Simplifying Trading with Knowledge, Practice & Discipline
          </h6>
          <p className="text-muted">
            Our mission is to provide structured learning, practical tools, 
            and live mentorship to help traders master market concepts, 
            manage risk effectively, and grow sustainably in financial markets.
          </p>
        </div>
      </Col>

      {/* Mission */}
      <Col lg={4} md={6}>
        <div className="vmv-card shadow-lg p-4 text-center">
          <img 
            // src="/src/assets/mission-icon.png" 
            src={missionImage}
            alt="Mission" 
            className="vmv-icon mb-3"
            width="80"
          />
          <h3 className="fw-bold mb-2">Mission</h3>
          <h6 className="text-muted fw-semibold mb-3">
            Empowering Traders to Achieve Consistent Success
          </h6>
          <p className="text-muted">
            We envision a world where every trader has access to knowledge, 
            strategies, and mentorship that enable informed, disciplined, 
            and confident trading decisions.
          </p>
        </div>
      </Col>

      {/* Values */}
      <Col lg={4} md={6}>
        <div className="vmv-card shadow-lg p-4 text-center">
          <img 
            // src="/src/assets/values-icon.png" 
            src={valueImage}
            alt="Values" 
            className="vmv-icon mb-3"
            width="80"
          />
          <h3 className="fw-bold mb-2">Values</h3>
          <h6 className="text-muted fw-semibold mb-3">
            Innovation & Adaptability
          </h6>
          <p className="text-muted">
            We believe in Integrity, Transparency & Ethics.  
            Education empowers traders to make informed decisions, 
            while Discipline & Consistency ensure long-term growth.  
            We encourage community, collaboration, and staying ahead of 
            markets with innovation and adaptability.
          </p>
        </div>
      </Col>

    </Row>
  </Container>
</section>


{/* Our Journey (dark banner with left highlight + right content) */}
<section className="journey-section py-5">
  <div className="journey-banner">
    <Container>
      <Row className="align-items-start gy-4">
        {/* Left highlighted quote */}
        <Col lg={5} md={12}>
          <div className="journey-left">
            <h2 className="journey-title">Our Journey</h2>
            <p className="journey-sub">Empowering Traders to Succeed</p>

            <div className="journey-quote mt-4">
              <div className="quote-line" />
              <p>
                From Simplifying Trading to Empowering Every Trader with Knowledge, Discipline, and Real-Time Strategies for Long-Term Market Success
              </p>
            </div>
          </div>
        </Col>

        {/* Right long paragraphs + CTA */}
        <Col lg={7} md={12}>
          <div className="journey-right">
            <p>
              <strong className="text-orange">Trading Floor</strong> was founded with a vision to <strong>simplify the world of trading</strong> and empower individuals with the knowledge and tools to make informed financial decisions. From our early days, we've focused on providing <strong>practical education, disciplined trading strategies,</strong> and a supportive community that helps traders grow confidently.
            </p>

            <p>
              Over the years, we've helped thousands of traders navigate complex markets—from <strong>Bank Nifty and Nifty 50</strong> to <strong>Equity, Options, and Commodities</strong>—with structured learning, mentorship, and real-time market insights. Our goal is not just to teach techniques, but to instill <strong>discipline, risk management,</strong> and the mindset required for long-term success.
            </p>

            <p>
              At Trading Floor, we believe every trader deserves access to <strong>high-quality education, actionable strategies,</strong> and a collaborative learning environment. By combining knowledge, practice, and support, we strive to make trading more transparent, consistent, and profitable for everyone.
            </p>

            <div className="mt-4">
              {/* <a href="/contact" className="btn-journey">Contact Now</a> */}
              <Link to="/contact" className="btn-journey">Contact Now</Link>

            </div>
          </div>
        </Col>
      </Row>
    </Container>
  </div>
</section>


{/* Trusted by Thousands Section */}
<section className="trusted-section py-5">
  <Container>
    <Row className="justify-content-center text-center">
      <Col lg={10}>
        <h2 className="trusted-title fw-bold mb-3">
          <span className="text-orange">Trading Floor</span>{" "}
          is Trusted by Thousands of Traders Across India
        </h2>

        <p className="trusted-desc">
          We have empowered <strong>thousands of traders</strong> to learn, practice, and grow confidently 
          in financial markets. From beginners to experienced traders, our structured programs, live mentorship, 
          and community support help individuals <strong>master trading strategies, manage risk,</strong> 
          and <strong>trade with discipline.</strong>
        </p>
      </Col>
    </Row>
  </Container>
</section>





    </main>
  );
}
