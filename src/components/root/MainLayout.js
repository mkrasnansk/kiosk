"use client";

import Link from "next/link";
import { Button, Card, Container } from "react-bootstrap";

export const MainLayout = ({ children }) => {
  return (
    <Container className="d-flex justify-content-center">
      <Card style={{ width: "50vw" }}>
        <Card.Body>
          <Card.Title>KIOSK</Card.Title>
        </Card.Body>

        <Card.Body>{children}</Card.Body>
        <Card.Footer>
          <Button variant="link">
            <Link href="/" className="link-opacity-75-hover">
              Home
            </Link>
          </Button>
          <Button variant="link">
            <Link href="/readme" className="link-opacity-75-hover">
              Readme
            </Link>
          </Button>
        </Card.Footer>
      </Card>
    </Container>
  );
};
