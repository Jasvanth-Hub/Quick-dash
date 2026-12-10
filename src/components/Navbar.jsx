import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link } from 'react-router-dom';

function NavbarComponent() {
  return (
    <Navbar bg="primary" data-bs-theme="dark">
      <Container>
        <Navbar.Brand as={Link} to="/">QuickDash</Navbar.Brand>
        
        <Nav className="mx-auto">
          <Nav.Link style={{ color: "white" }} as={Link} to="/todo">To Do List</Nav.Link>
          <Nav.Link style={{ color: "white" }} as={Link} to="/counter">Counter</Nav.Link>
          <Nav.Link style={{ color: "white" }} as={Link} to="/cards">Cards</Nav.Link>
          <Nav.Link style={{ color: "white" }} as={Link} to="/users">Users</Nav.Link>
          <Nav.Link style={{ color: "white" }} as={Link} to="/toggletheme">Toggle theme</Nav.Link>
        </Nav>

        <Nav>
          <Nav.Link style={{ color: "white" }} as={Link} to="/">Home</Nav.Link>
          <Nav.Link style={{ color: "white" }} as={Link} to="/about">About</Nav.Link>
          <Nav.Link style={{ color: "white" }} as={Link} to="/contact">Contact Us</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}


export default NavbarComponent;
