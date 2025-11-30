// src/components/Navbar.jsx
import React from "react";
import { Navbar, Nav, Container, Button, NavDropdown } from "react-bootstrap";
import { NavLink } from "react-router-dom";

export default function TopNavbar() {
  return (
    <Navbar bg="light" expand="lg" sticky="top" className="shadow-sm py-2">
      <Container>
        {/* Logo */}
        <Navbar.Brand as={NavLink} to="/">
          <img
            src="/src/assets/logo.png"
            alt="Trading Floor"
            height="45"
            className="d-inline-block align-top"
          />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto align-items-center">
            {/* Home */}
            <Nav.Link as={NavLink} to="/" end>
              Home
            </Nav.Link>

            {/* About */}
            <Nav.Link as={NavLink} to="/about">
              About
            </Nav.Link>

            {/* Services Dropdown */}
            <NavDropdown title="Services" id="services-dropdown">
              <NavDropdown.Item as={NavLink} to="/services/equity">
                Equity Trading
              </NavDropdown.Item>

              <NavDropdown.Item as={NavLink} to="/services/commodity">
                Commodity Trading
              </NavDropdown.Item>

              <NavDropdown.Item as={NavLink} to="/services/derivative">
                Derivative Trading
              </NavDropdown.Item>
            </NavDropdown>

            <Nav.Link as={NavLink} to="/pricing">
              Pricing
            </Nav.Link>

            <Nav.Link as={NavLink} to="/performance">
              performance
            </Nav.Link>

            <Nav.Link as={NavLink} to="/Analysis">
              Anaylsis
            </Nav.Link>

            <Nav.Link as={NavLink} to="/policies">
              Policies
            </Nav.Link>

            {/* Contact */}
            <Nav.Link as={NavLink} to="/contact">
              Contact
            </Nav.Link>

            {/* Free Trial Button */}
            {/* <Button
              as={NavLink}
              to="/trial"
              className="ms-3 btn-primary-custom"
            >
              7-Days Free Trialgg
            </Button> */}

            <a
              href="https://telegram.me/tradingfloor1700"
              target="_blank"
              rel="noopener noreferrer"
              className="trial-btn"
            >
              7-Days Free Trial
            </a>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
