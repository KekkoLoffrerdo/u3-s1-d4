import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import SingleBook from "./SingleBook";

import books from "../json/fantasy.json";

const AllTheBooks = function () {
  return (
    <Container className="my-4">
      <h3 className="mb-4">Tutti i libri</h3>

      <Row className="g-4">
        {books.map((book) => (
          <Col key={book.asin} xs={6} md={4} lg={3}>
            <Row className="g-4">
              {books.map((book) => (
                <Col key={book.asin} xs={6} md={4} lg={3}>
                  <SingleBook book={book} />
                </Col>
              ))}
            </Row>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default AllTheBooks;
