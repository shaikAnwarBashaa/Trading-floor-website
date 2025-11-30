// src/pages/NotFound.jsx
import React from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function NotFound(){
  return (
    <Container className="py-5 text-center">
      <h1>404 — Page not found AAAAAAAAAA</h1>
      <p>The page you were looking for doesn't exist.</p>
      <Link to="/">Go back to Home</Link>
    </Container>
  );
}
