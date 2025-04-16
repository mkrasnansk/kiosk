"use client";

import { Card, Container } from "react-bootstrap";

export const MainLayout = ({ children }) => {
  return (
    <Container  className="d-flex justify-content-center">
      <Card style={{ width: "50vw" }}>
        <Card.Body>
          <Card.Title>KIOSK</Card.Title>
          <Card.Text>Niekoľko rýchlych vzorov.</Card.Text>
        </Card.Body>
   
        <Card.Body>{children}</Card.Body>
      </Card>
    </Container>
  );
};
