// src/pages/services/DerivativeTrading.jsx
import React from "react";
import { Container } from "react-bootstrap";

export default function DerivativeTrading() {
  return (
    <main className="derivative-trading-page">

      {/* ================= HERO (image + title) ================= */}
      <section className="text-center py-5">
        <Container>
          <img
            src="/src/assets/derivative-hero.png"
            alt="Derivative Trading"
            className="img-fluid mb-4"
            style={{ maxHeight: "380px" }}
          />

    
        </Container>
      </section>

      {/* ================= TEXT CONTENT ================= */}
      <section className="py-5">
        <Container style={{ maxWidth: "900px" }}>
          <h2
            className="fw-bold text-center mb-4"
            style={{ fontSize: "32px", letterSpacing: "0.5px" }}
          >
                      DERIVATIVE TRADING
          </h2>

          <p className="text-muted mb-3">
            Derivative trading involves buying and selling financial contracts
            whose value is derived from underlying assets such as stocks,
            indices, commodities, or currencies. These instruments allow
            traders to speculate on future price movements or hedge against
            potential risks in the market.
          </p>

          <p className="text-muted mb-3">
            In derivative trading, participants agree to buy or sell an asset
            at a predetermined price on a specified future date. The
            difference between the buying and selling price determines the
            profit or loss. Derivatives are widely used by investors to
            manage risk, diversify portfolios, and take advantage of market
            opportunities without directly owning the underlying asset.
          </p>

          <p className="text-muted">
            A clear understanding of how derivative markets work helps traders
            make informed decisions and use them effectively as part of a
            well-planned investment strategy.
          </p>
        </Container>
      </section>
    </main>
  );
}
