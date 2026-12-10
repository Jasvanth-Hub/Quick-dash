import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

function NavbarComponent() {
  return (
    <Navbar bg="primary" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#">QuickDash</Navbar.Brand>
        
        <Nav className="mx-auto">
          <Nav.Link style={{ color: "white" }} href="/todo">To Do List</Nav.Link>
          <Nav.Link style={{ color: "white" }} href="/counter">Counter</Nav.Link>
          <Nav.Link style={{ color: "white" }} href="/cards">Cards</Nav.Link>
          <Nav.Link style={{ color: "white" }} href="/users">Users</Nav.Link>
          <Nav.Link style={{ color: "white" }} href="/toggletheme">Toggle theme</Nav.Link>
        </Nav>

        <Nav>
          <Nav.Link style={{ color: "white" }} href="/">Home</Nav.Link>
          <Nav.Link style={{ color: "white" }} href="/about">About</Nav.Link>
          <Nav.Link style={{ color: "white" }} href="/contact">Contact Us</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}


export default NavbarComponent;
