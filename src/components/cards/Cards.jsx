import Button from "react-bootstrap/Button";
import React, { useState,useEffect } from "react";
import Container from "react-bootstrap/esm/Container";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Modal from "react-bootstrap/Modal";
import Card from "react-bootstrap/Card";
import { v4 as uuidv4 } from "uuid";


const Cards = () => {
  const [cards, setCards] = useState([]);
  const [card, setCard] = useState({
    id: "",
    title: "",
    description: "",
    imageUrl: "",
  });

  const [show, setShow] = useState(false);
  const [edit, setEdit] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const data = localStorage.getItem("cards");
    if (data) {
      setCards(JSON.parse(data));
    }
  }, []);

  const handleClose = () => {
    setShow(false);
    setEdit(false);
  };
  const handleShow = () => setShow(true);

  const handleSaveCard = () => {
    let updatedCards;
    if (card.id) {
      updatedCards = cards.map((c) => (c.id === card.id ? card : c));
    } else {
      const newCard = { ...card, id: uuidv4() };
      updatedCards = [...cards, newCard];
    }

    setCards(updatedCards);
    localStorage.setItem("cards", JSON.stringify(updatedCards));
    setCard({ id: "", title: "", description: "", imageUrl: "" });
    handleClose();
  };

  const handleDeleteCard = (id) => {
    const filteredCards = cards.filter((c) => c.id !== id);
    setCards(filteredCards);
    localStorage.setItem("cards", JSON.stringify(filteredCards));
  };

  const handleEdit = (id) => {
    setEdit(true);
    const editCard = cards.find((c) => c.id === id);
    setCard(editCard);
    handleShow();
  };

  const filteredCards = cards.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        backgroundColor: "#585a5c",
        minHeight: "calc(100vh - 56px)", // Adjusts for standard 56px Navbar so there's no extra scroll
      }}
      className="d-flex flex-column py-4"
    >
      <Container>
        <div className="d-flex justify-content-center mb-4">
          <InputGroup style={{ maxWidth: "600px" }} className="shadow-sm">
            <InputGroup.Text id="basic-addon1">Search</InputGroup.Text>
            <Form.Control
              placeholder="Search by title..."
              aria-label="search-title"
              aria-describedby="basic-addon1"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button
              variant="info"
              className="fw-semibold"
              onClick={() => {
                setEdit(false);
                setCard({ id: "", title: "", description: "", imageUrl: "" });
                handleShow();
              }}
            >
              Add Card
            </Button>
          </InputGroup>
        </div>

        <Modal show={show} onHide={handleClose} centered>
          <Modal.Header closeButton>
            <Modal.Title>{edit ? "Edit Card" : "New Card"}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group className="mb-3" controlId="cardTitle">
                <Form.Label>Title</Form.Label>
                <Form.Control
                  required
                  type="text"
                  onChange={(e) => setCard({ ...card, title: e.target.value })}
                  placeholder="Enter title"
                  value={card.title}
                />
              </Form.Group>
              <Form.Group className="mb-3" controlId="cardDescription">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  onChange={(e) =>
                    setCard({ ...card, description: e.target.value })
                  }
                  required
                  as="textarea"
                  rows={3}
                  placeholder="Enter description (max 70 chars)"
                  value={card.description}
                  maxLength={70}
                />
              </Form.Group>
              <Form.Group className="mb-3" controlId="cardImage">
                <Form.Label>Image URL</Form.Label>
                <Form.Control
                  onChange={(e) =>
                    setCard({ ...card, imageUrl: e.target.value })
                  }
                  required
                  type="text"
                  placeholder="Enter image URL"
                  value={card.imageUrl}
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
            <Button variant="primary" onClick={handleSaveCard}>
              Save Card
            </Button>
          </Modal.Footer>
        </Modal>

        <div className="d-flex justify-content-center flex-wrap gap-4 pt-2">
          {filteredCards.map((item) => (
            <Card
              key={item.id}
              className="bg-dark text-white shadow border-0"
              style={{ width: "18rem", height: "27rem" }}
            >
              <Card.Img
                variant="top"
                src={item.imageUrl || "https://placeholder.com"}
                style={{ height: "12rem", objectFit: "cover" }}
              />
              <Card.Body className="d-flex flex-column justify-content-between">
                <div>
                  <Card.Title className="text-truncate">{item.title}</Card.Title>
                  <Card.Text className="small text-light opacity-75">
                    {item.description}
                  </Card.Text>
                </div>
                <div className="d-flex justify-content-between pt-2">
                  <Button
                    variant="primary"
                    size="sm"
                    className="px-3"
                    onClick={() => handleEdit(item.id)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    className="px-3"
                    onClick={() => {
                      if (
                        window.confirm("Are you sure you want to delete this card?")
                      ) {
                        handleDeleteCard(item.id);
                      }
                    }}
                  >
                    Delete
                  </Button>
                </div>
              </Card.Body>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Cards;
