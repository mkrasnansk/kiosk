"use client";
import { fetcher } from "@/utils/methods";
import Link from "next/link";
import { Col, Container, ListGroup, Row } from "react-bootstrap";
import useSWR from "swr";

export const TestRSCAPI = ({ data }) => {
  console.log(data);

  return (
    <Row>
      <Row className="columns-1">
        <Col className="text-center text-danger" xs={12}>
          TEST API // RSC (react server component)
        </Col>
      </Row>
      <Row>
        {data.map((item, idx) => (
          <Col key={idx}>
            {item.summary} - {item.temperatureC}°C
          </Col>
        ))}
      </Row>
    </Row>
  );
};
export const TestClientAPI = () => {
  const { data, error, isLoading } = useSWR("/api/test", fetcher);

  if (isLoading) return <div>loading...</div>;
  if (error) return <div>failed to load</div>;

  return (
    <Row>
      <Row className="columns-1">
        <Col className="text-center text-danger" xs={12}>
          TEST API // Client (react client component)
        </Col>
      </Row>
      <Row>
        {data.map((item, idx) => (
          <Col key={idx}>
            {item.summary} - {item.temperatureC}°C
          </Col>
        ))}
      </Row>
    </Row>
  );
};

export const InfoProject = () => {
  return (
    <Container className="">
      <Row className="d-flex justify-content-center ">
        <Col>
          <Row className="columns-1">
            <Col className="text-center text-danger " xs={12}>
              DEPENDECIES
            </Col>
          </Row>
          <ListGroup>
            <ListGroup.Item>
              <Row>
                <Col>next.js 15.3.0</Col>
                <Col>
                  <Link href="https://nextjs.org/blog/next-15">
                    https://nextjs.org/blog/next-15
                  </Link>
                </Col>
              </Row>
            </ListGroup.Item>

            <ListGroup.Item>
              <Row>
                <Col>Bootstrap (Bootstrap 5)</Col>
                <Col>
                  <Link href="https://react-bootstrap.netlify.app/docs/layout/grid">
                    https://react-bootstrap.netlify.app/docs/layout/grid
                  </Link>
                </Col>
              </Row>
            </ListGroup.Item>
            <ListGroup.Item>
              <Row>
                <Col>State management (REDUX)</Col>
                <Col>
                  <Link href="https://redux.js.org/usage/nextjs">
                    https://redux.js.org/usage/nextjs
                  </Link>
                </Col>
              </Row>
            </ListGroup.Item>
            <ListGroup.Item>
              <Row>
                <Col>Lokalizacia (cz/sk/en)</Col>
                <Col>
                  <Link href="https://next-international.vercel.app/docs/app-setup">
                    https://next-international.vercel.app/docs/app-setup
                  </Link>
                </Col>
              </Row>
            </ListGroup.Item>
            <ListGroup.Item>
              <Row>
                <Col>Tema (dark/light)</Col>
                <Col>
                  <Link href="https://www.npmjs.com/package/next-themes">
                    https://www.npmjs.com/package/next-themes
                  </Link>
                  <Link href="https://medium.com/@saranimendisb/elevate-your-next-js-site-with-dark-light-mode-and-react-bootstrap-d93b8f93c8a9">
                    https://medium.com/@saranimendisb/elevate-your-next-js-site-with-dark-light-mode-and-react-bootstrap-d93b8f93c8a9
                  </Link>
                </Col>
              </Row>
            </ListGroup.Item>
            <ListGroup.Item>
              <Row>
                <Col>Client Fetch (swr)</Col>
                <Col>
                  <Link href="https://www.npmjs.com/package/swr">
                    https://www.npmjs.com/package/swr
                  </Link>
                </Col>
              </Row>
            </ListGroup.Item>
            <ListGroup.Item>
              <Row>
                <Col>Toast</Col>
                <Col>
                  <Link href="https://react-hot-toast.com/">
                    https://react-hot-toast.com/
                  </Link>
                </Col>
              </Row>
            </ListGroup.Item>
          </ListGroup>
        </Col>
      </Row>
    </Container>
  );
};
