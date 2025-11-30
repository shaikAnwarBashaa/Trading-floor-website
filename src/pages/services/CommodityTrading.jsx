// src/pages/services/CommodityTrading.jsx
import React from "react";
import { Container } from "react-bootstrap";

export default function CommodityTrading() {
  return (
    <main className="commodity-trading-page">

      {/* ================= HERO SECTION ================= */}
      <section className="text-center py-5">
        <Container>

          {/* Hero Illustration */}
          <img
            src="/src/assets/commodity-hero.png"
            alt="Commodity Trading"
            className="img-fluid mb-4"
            style={{ maxHeight: "420px" }}
          />

          {/* Title */}
          <h1 className="fw-bold text-dark mt-4" style={{ fontSize: "38px" }}>
            COMMODITY TRADING
          </h1>

        </Container>
      </section>

      {/* ================= DESCRIPTION SECTION ================= */}
      <section className="py-4">
        <Container>
          <p className="lead text-muted text-center" style={{ maxWidth: "900px", margin: "0 auto" }}>
            Commodity trading involves buying and selling raw materials such as gold, silver,
            crude oil, natural gas, and agricultural products. It allows traders to benefit
            from global demand, supply shifts, and market volatility. With proper learning,
            commodity trading can become a powerful tool for wealth creation.
          </p>
        </Container>
      </section>

      {/* ------------------ Types of Commodity Trading ------------------ */}
<section className="py-5 bg-light">
  <div className="container">
    <h2 className="text-center fw-bold mb-5">
      Types Of Commodity Trading
    </h2>

    <div className="row g-5">

      {/* FUTURES CONTRACTS */}
      <div className="col-md-6">
        <div className="shadow-lg p-4 text-center rounded card-hover">
          <img
            src="/src/assets/futures.png"
            alt="Futures Contracts"
            className="img-fluid mb-4"
            style={{ maxWidth: "260px" }}
          />

          <h4 className="fw-bold">FUTURES CONTRACTS</h4>
          <p className="text-muted mt-3">
            A futures contract is a standardized legal agreement to buy or sell an asset
            (like commodities, financial instruments, currencies) at a predetermined
            price at a specific future date. These contracts are traded on a futures
             exchange and used by hedgers to manage price risk, and speculators to bet
            on price changes. 
            <br /><br />
            {/* Futures contracts detail the quantity, quality, and delivery method of the
            asset. Seller's profit comes from a downturn in the market, while investors */}
            {/* can stand to earn a profit from price inflation. */}
          </p>
        </div>
      </div>

      {/* OPTIONS CONTRACTS */}
      <div className="col-md-6">
        <div className="shadow-lg p-4 text-center rounded card-hover">
          <img
               src="/src/assets/options.png"

            alt="Options Trading"
            className="img-fluid mb-4"
            style={{ maxWidth: "260px" }}
          />

          <h4 className="fw-bold">OPTIONS CONTRACTS</h4>
          <p className="text-muted mt-3">
            An options contract is a type of derivatives contract that gives the buyer
            of the contract the right, but not the obligation, to buy or sell a certain
            asset at a predetermined value, called the strike price, within a specified
            time period.
            <br /><br />
            The asset could be a stock, commodity, currency, or other financial instruments.
            The key elements in an options contract are the underlying asset, strike price,
            and expiration date. The contract also specifies whether it's a call or a put.
          </p>
        </div>
      </div>

    </div>
  </div>
</section>


    </main>
  );
}
