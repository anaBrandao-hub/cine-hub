// src/components/Navbar.tsx
import React from 'react';
import { Navbar, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import 'font-awesome/css/font-awesome.min.css'; 

const NavBar: React.FC = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      {/* Logo CineHub com ícone */}
      <Navbar.Brand href="/" className="d-flex align-items-center">
        <i className="fa fa-film" style={{ marginRight: '10px', fontSize: '1.8rem' }}></i> 
        CineHub
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="ml-auto">
          <Nav.Link as={Link} to="/" className="nav-link">Home</Nav.Link>
          <Nav.Link as={Link} to="/about" className="nav-link">Sobre</Nav.Link>
          <Nav.Link as={Link} to="/login" className="nav-link">Login</Nav.Link>
          <Nav.Link as={Link} to="/dashboard" className="nav-link">Dashboard</Nav.Link>
          <Nav.Link as={Link} to="/contact" className="nav-link">Contato</Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
};

export default NavBar;
