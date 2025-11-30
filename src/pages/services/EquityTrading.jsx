import React from "react";
import { Container, Row, Col } from "react-bootstrap";

export default function EquityTrading() {
  return (
    <div className="equity-page">

      {/* TOP HERO IMAGE SECTION */}
      <section className="equity-hero text-center py-5">
        <Container>
          <img
            src="/src/assets/equity-hero.png"
            alt="Equity Trading"
            className="img-fluid mb-4"
            style={{ maxHeight: "380px" }}
          />

          <h1 className="fw-bold text-dark">EQUITY TRADING</h1>
        </Container>
      </section>

      {/* EQUITY INTRODUCTION PARAGRAPH */}
      <section className="equity-info py-4">
        <Container>
          <p className="lead text-muted">
            Equity trading involves the buying and selling of shares of companies
            listed on the stock exchange. Most equity markets have their own
            trading hours, and stock prices vary based on market activity,
            company performance, and global economic conditions.
          </p>
        </Container>
      </section>

      {/* TYPES OF EQUITY SECTION */}
      <section className="types-of-equity py-5">
        <Container>
          <h2 className="text-center fw-bold mb-5">Types of equity</h2>

          <Row className="g-4 justify-content-center">

            {/* LARGE CAP */}
            <Col lg={5} md={6}>
              <div className="equity-card shadow-lg p-4 text-center">
                <img
                  src="/src/assets/equity-largecap.png"
                  alt="Large Cap"
                  className="img-fluid mb-3"
                />

                <h3 className="fw-bold">LARGE-CAP</h3>
                <p className="text-muted mt-2">
                  Large-cap, also known as ‘blue chip’ stocks, belong to major
                  companies. They offer steady returns and regular dividends,
                  making them ideal for long-term investors.
                </p>
              </div>
            </Col>

            {/* MID CAP */}
            <Col lg={5} md={6}>
              <div className="equity-card shadow-lg p-4 text-center">
                <img
                  src="/src/assets/equity-midcap.png"
                  alt="Mid Cap"
                  className="img-fluid mb-3"
                />

                <h3 className="fw-bold">MID-CAP</h3>
                <p className="text-muted mt-2">
                  Mid-cap stocks represent medium-sized companies. These offer
                  higher growth potential than large-cap stocks but come with
                  slightly higher risk.
                </p>
              </div>
            </Col>




            <Col lg={5} md={6}>
              <div className="equity-card shadow-lg p-4 text-center">
                <img
                  src="/src/assets/equity-smallcap.png"
                  alt="Mid Cap"
                  className="img-fluid mb-3"
                />

                <h3 className="fw-bold">Small-CAP</h3>
                <p className="text-muted mt-2">
                  small-cap stocks represent medium-sized companies. These offer
                  higher growth potential than large-cap stocks but come with
                  slightly higher risk.
                </p>
              </div>
            </Col>




          </Row>
        </Container>
      </section>
    </div>
  );
}
