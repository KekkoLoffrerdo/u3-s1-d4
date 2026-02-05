import { Component } from "react";
import CommentArea from "./CommentArea";
import Card from "react-bootstrap/Card";

class SingleBook extends Component {
  state = {
    selected: false,
  };

  toggleSelected = () => {
    this.setState({ selected: !this.state.selected });
  };

  render() {
    const { book } = this.props;

    return (
      <div style={{ width: "100%" }}>
        <Card className="h-100" onClick={this.toggleSelected} style={{ cursor: "pointer" }}>
          <Card.Img variant="top" src={book.img} alt={book.title} style={{ height: "300px", objectFit: "cover" }} />

          <Card.Body>
            <Card.Title style={{ fontSize: "0.9rem" }}>{book.title}</Card.Title>
            <Card.Text>€ {book.price}</Card.Text>
          </Card.Body>
        </Card>

        {this.state.selected && <CommentArea asin={book.asin} />}
      </div>
    );
  }
}

export default SingleBook;
