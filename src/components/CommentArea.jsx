import { Component } from "react";
import CommentsList from "./CommentList";
import AddComment from "./AddComment";

class CommentArea extends Component {
  state = {
    comments: [],
  };

  fetchComments = async () => {
    try {
      const response = await fetch(`https://striveschool-api.herokuapp.com/api/comments/${this.props.asin}`, {
        headers: {
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTczNDFkZDg1ZTNiMTAwMTViNWVkYmEiLCJpYXQiOjE3NzAzMDA4OTksImV4cCI6MTc3MTUxMDQ5OX0.kOJ4boJJxDzwYWoMBtyvcBD376BMN0QxAdfPYLCBjWU",
        },
      });

      if (response.ok) {
        const data = await response.json();
        this.setState({ comments: data });
      }
    } catch (error) {
      console.log(error);
    }
  };

  componentDidMount() {
    this.fetchComments();
  }

  render() {
    console.log("ASIN:", this.props.asin);

    return (
      <>
        <CommentsList comments={this.state.comments} />
        <AddComment asin={this.props.asin} refreshComments={this.fetchComments} />
      </>
    );
  }
}

export default CommentArea;
