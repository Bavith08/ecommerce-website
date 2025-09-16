import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import "./Navigation.css"

function Navigation() {
  return (
    <div class='navbar-position'>
        <Navbar expand="lg" className="bg-body-tertiary">
    <Container >
      <Navbar.Brand href="/">SHOP_NOW</Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="me-auto">
          <Nav.Link href="/">Home</Nav.Link>
          <Nav.Link href="#link">Link</Nav.Link>
          <NavDropdown title="Category" id="basic-nav-dropdown">
            <NavDropdown.Item href="/categoriesProduct/electronics">Electronics</NavDropdown.Item>
            <NavDropdown.Item href="/categoriesProduct/jewelery">Jewellery</NavDropdown.Item>
            <NavDropdown.Item href="/categoriesProduct/men's%20clothing">Men's Clothing</NavDropdown.Item>
            <NavDropdown.Item href="/categoriesProduct/women's%20clothing">Women's Clothing</NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item href="/allProducts">
             All Products
            </NavDropdown.Item>
          </NavDropdown>
          <Nav.Link href="/shopNow">Shop</Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
  </div>
  )
}

export default Navigation