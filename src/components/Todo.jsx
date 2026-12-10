import React, { useState, useEffect } from "react";
import { Container, Card, Button, Form, InputGroup, Table } from "react-bootstrap";

const Todo = () => {
  const [todo, setTodo] = useState("");
  const [todolist, setTodolist] = useState([]);
  const [currentTab, setCurrentTab] = useState("All");

  useEffect(() => {
    const data = localStorage.getItem("todolist");
    if (data) {
      setTodolist(JSON.parse(data));
    }
  }, []);

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (todo.trim().length === 0) return;

    const newTask = { id: Date.now(), task: todo.trim(), status: "Pending" };
    const updatedList = [...todolist, newTask];
    setTodolist(updatedList);
    localStorage.setItem("todolist", JSON.stringify(updatedList));
    setTodo("");
  };

  const handleStatusChange = (taskId, newStatus) => {
    const updatedList = todolist.map((item) =>
      item.id === taskId ? { ...item, status: newStatus } : item
    );
    setTodolist(updatedList);
    localStorage.setItem("todolist", JSON.stringify(updatedList));
  };

  const handleRemove = (taskId) => {
    const updatedList = todolist.filter((item) => item.id !== taskId);
    setTodolist(updatedList);
    localStorage.setItem("todolist", JSON.stringify(updatedList));
  };

  const filteredList =
    currentTab === "All"
      ? todolist
      : todolist.filter((task) => task.status === currentTab);

  return (
    <Container
      fluid
      style={{ minHeight: "calc(100vh - 56px)" }}
      className="d-flex justify-content-center align-items-center bg-secondary bg-gradient p-4"
    >
      <Card
        style={{ width: "100%", maxWidth: "700px" }}
        className="bg-dark text-white shadow-lg border-0 rounded-4"
      >
        <Card.Body className="p-4">
          <Card.Title className="fs-3 fw-bold text-center mb-1">
            Todo App
          </Card.Title>
          <Card.Subtitle className="mb-4 text-primary small text-center">
            Manage and track your daily tasks
          </Card.Subtitle>

          {/* Separated Dark Filter Buttons (No White Borders) */}
          <div className="d-flex justify-content-between gap-2 mb-4">
            {["All", "Pending", "In Progress", "Completed"].map((tab) => {
              const isActive = currentTab === tab;
              return (
                <Button
                  key={tab}
                  onClick={() => setCurrentTab(tab)}
                  style={{
                    backgroundColor: isActive ? "#0d6efd" : "#16191c",
                    color: isActive ? "#ffffff" : "#adb5bd",
                  }}
                  className="flex-fill border-0 rounded-3 py-2 fw-medium shadow-none"
                >
                  {tab}
                </Button>
              );
            })}
          </div>

          {/* Input and Add Todo button (Matches Counter's outline-success) */}
          <Form onSubmit={handleAddTodo} className="mb-4">
            <InputGroup className="gap-2">
              <Form.Control
                type="text"
                style={{ backgroundColor: "#16191c" }}
                className="text-white border-0 rounded-3 shadow-none py-2 px-3"
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
                placeholder="Enter a new task..."
              />
              <Button
                type="submit"
                variant="outline-success"
                disabled={todo.trim().length === 0}
                className="px-4 fw-semibold rounded-3"
              >
                Add Todo
              </Button>
            </InputGroup>
          </Form>


          <div className="table-responsive" style={{ maxHeight: "340px" }}>
            <Table
              variant="dark"
              hover
              borderless
              className="align-middle mb-0"
              style={{ "--bs-table-bg": "transparent" }}
            >
              <thead className="border-bottom border-secondary text-primary">
                <tr>
                  <th>#</th>
                  <th>Task</th>
                  <th>Status</th>
                  <th className="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredList.length > 0 ? (
                  filteredList.map((item, ind) => (
                    <tr
                      key={item.id || ind}
                      className="border-bottom border-secondary"
                    >
                      <td className="text-secondary">{ind + 1}</td>
                      <td className="text-white">{item.task}</td>
                      <td>
                        <Form.Select
                          size="sm"
                          value={item.status}
                          onChange={(e) =>
                            handleStatusChange(item.id, e.target.value)
                          }
                          style={{
                            backgroundColor: "#16191c",
                            width: "135px",
                            cursor: "pointer",
                          }}
                          className={`border-0 shadow-none fw-medium ${
                            item.status === "Pending"
                              ? "text-warning"
                              : item.status === "In Progress"
                              ? "text-info"
                              : "text-success"
                          }`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                        </Form.Select>
                      </td>
                      <td className="text-center">
                        <Button
                          variant="outline-danger"
                          size="sm"
                          className="px-3"
                          onClick={() => handleRemove(item.id)}
                        >
                          Remove
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center py-4 text-primary">
                      No tasks found for "{currentTab}".
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Todo;
