import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";


const Counter = () => {
  const [count, setCount] = useState(0);
  const [darkTheme, setDarkTheme] = useState(true);

  const handleIncrement = () => setCount((prev) => prev + 1);
  const handleDecrement = () => setCount((prev) => prev - 1);

  return (
    <Container
      fluid
      style={{ minHeight: "calc(100vh - 56px)" }}
      className="d-flex justify-content-center align-items-center bg-secondary bg-gradient p-4"
    >
      <Card
        style={{ width: "22rem" }}
        className={`shadow-lg border-0 rounded-4 ${
          darkTheme ? "bg-dark text-white" : "bg-white text-dark"
        }`}
      >
        <Card.Body className="p-4 text-center">
          <Card.Title className="fs-3 fw-bold mb-1">Counter App</Card.Title>
          <Card.Subtitle className="mb-4 text-primary small">
            Increments and decrements value by 1
          </Card.Subtitle>

          <h1 className="display-2 fw-bold my-4">{count}</h1>

          <div className="d-flex justify-content-center gap-3 mb-3">
            <Button
              variant={darkTheme ? "outline-success" : "success"}
              className="px-4"
              onClick={handleIncrement}
            >
              Increment
            </Button>
            <Button
              variant={darkTheme ? "outline-danger" : "danger"}
              className="px-4"
              onClick={handleDecrement}
            >
              Decrement
            </Button>
          </div>

          <div className="text-primary fw-medium mb-4">
            {count === 0
              ? "Count value is zero"
              : count > 0
              ? "Count value is positive"
              : "Count value is negative"}
          </div>

          <div className="d-grid">
            <Button
              variant={darkTheme ? "light" : "dark"}
              onClick={() => setDarkTheme(!darkTheme)}
            >
              Switch to {darkTheme ? "Light" : "Dark"} Theme
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Counter;
