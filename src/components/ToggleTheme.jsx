import React, { useState } from "react";
import { Container, Card, Button } from "react-bootstrap";

const ToggleTheme = () => {
  const [lightTheme, setLightTheme] = useState(false);

  return (
    <Container
      fluid
      style={{
        minHeight: "calc(100vh - 56px)",
        backgroundColor: lightTheme ? "#f0f2f5" : "#121212",
        transition: "background-color 0.4s ease",
      }}
      className="d-flex justify-content-center align-items-center p-4"
    >
      <style>
        {`
          @keyframes heartbeat {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.15); }
          }
          .heart-pulse {
            display: inline-block;
            animation: heartbeat 1.6s infinite ease-in-out;
            transition: all 0.4s ease;
          }
        `}
      </style>

      <Card
        style={{
          width: "22rem",
          backgroundColor: lightTheme ? "#ffffff" : "#1e1e1e",
          transition: "all 0.4s ease",
        }}
        className={`shadow-lg border-0 rounded-4 text-center ${
          lightTheme ? "text-dark" : "text-white"
        }`}
      >
        <Card.Body className="p-5 d-flex flex-column align-items-center">
          <Card.Title className="fs-4 fw-bold mb-1">Theme Switcher</Card.Title>
          <Card.Subtitle className="mb-4 text-primary small">
            {lightTheme ? "Bright & Clean Mode" : "Midnight Glow Mode"}
          </Card.Subtitle>

          <div
            onClick={() => setLightTheme(!lightTheme)}
            title="Click heart to toggle theme"
            style={{
              width: "130px",
              height: "130px",
              borderRadius: "50%",
              backgroundColor: lightTheme ? "#fff0f3" : "#2b161b",
              boxShadow: lightTheme
                ? "0 0 25px rgba(220, 53, 69, 0.25)"
                : "0 0 35px rgba(255, 77, 109, 0.45)",
              cursor: "pointer",
              transition: "all 0.4s ease",
            }}
            className="d-flex justify-content-center align-items-center my-3"
          >
            <span
              className="heart-pulse"
              style={{
                fontSize: "4.2rem",
                lineHeight: 1,
                color: lightTheme ? "#dc3545" : "#ff4d6d",
                textShadow: lightTheme
                  ? "0 4px 12px rgba(220, 53, 69, 0.3)"
                  : "0 0 20px rgba(255, 77, 109, 0.8)",
                userSelect: "none",
              }}
            >
              {lightTheme ? "♡" : "♥"}
            </span>
          </div>

          <p className="small opacity-75 mt-2 mb-4">
            Tap the heart or button below to switch mood
          </p>

          <div className="d-grid w-100">
            <Button
              variant={lightTheme ? "dark" : "light"}
              onClick={() => setLightTheme(!lightTheme)}
              className="py-2 fw-semibold rounded-3 shadow-sm"
            >
              Switch to {lightTheme ? "Dark" : "Light"} Theme
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ToggleTheme;
