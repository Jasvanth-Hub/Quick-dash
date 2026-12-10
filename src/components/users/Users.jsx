import React, { useState, useEffect } from "react";
import { Container, Card, Table, Spinner } from "react-bootstrap";
import axios from "axios";

const URL = `https://fakerapi.it/api/v2/users?_quantity=10&_gender=male`;

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    axios
      .get(URL)
      .then((res) => {
        setUsers(res?.data?.data || []);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <Container
      fluid
      style={{ minHeight: "calc(100vh - 56px)" }}
      className="d-flex justify-content-center align-items-center bg-secondary bg-gradient p-4"
    >
      <Card
        style={{ width: "100%", maxWidth: "850px" }}
        className="bg-dark text-white shadow-lg border-0 rounded-4"
      >
        <Card.Body className="p-4">
          <Card.Title className="fs-3 fw-bold text-center mb-1">
            Users Directory
          </Card.Title>
          <Card.Subtitle className="mb-4 text-primary small text-center">
            Fetched user records from FakerAPI
          </Card.Subtitle>

          {loading ? (
            <div className="d-flex justify-content-center align-items-center py-5">
              <Spinner animation="border" variant="primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </Spinner>
            </div>
          ) : (
            <div className="table-responsive" style={{ maxHeight: "420px" }}>
              <Table
                variant="dark"
                hover
                borderless
                className="align-middle mb-0"
                style={{ "--bs-table-bg": "transparent" }}
              >
                <thead className="border-bottom border-secondary text-primary">
                  <tr>
                    <th className="py-3">#</th>
                    <th className="py-3">First Name</th>
                    <th className="py-3">Last Name</th>
                    <th className="py-3">Email</th>
                  </tr>
                </thead>
                <tbody>
                  {users?.length > 0 ? (
                    users.map((user, index) => (
                      <tr
                        key={user?.id || index}
                        className="border-bottom border-secondary"
                      >
                        <td className="text-secondary py-3">{index + 1}</td>
                        <td className="text-white py-3">{user?.firstname}</td>
                        <td className="text-white py-3">{user?.lastname}</td>
                        <td className="text-light opacity-75 py-3">
                          {user?.email}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center py-4 text-primary">
                        No users found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </div>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Users;
