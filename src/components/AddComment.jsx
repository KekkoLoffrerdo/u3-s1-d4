import { Component } from "react";

class AddComment extends Component {
  state = {
    comment: "",
    rate: "1",
  };

  submitComment = async (e) => {
    e.preventDefault();

    const newComment = {
      comment: this.state.comment,
      rate: this.state.rate,
      elementId: this.props.asin,
    };

    try {
      const response = await fetch("https://striveschool-api.herokuapp.com/api/comments/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer TUO_TOKEN_QUI",
        },
        body: JSON.stringify(newComment),
      });

      if (response.ok) {
        this.setState({ comment: "", rate: "1" });
        this.props.refreshComments();
      }
    } catch (error) {
      console.log(error);
    }
  };

  render() {
    return (
      <form onSubmit={this.submitComment}>
        <textarea value={this.state.comment} onChange={(e) => this.setState({ comment: e.target.value })} required />

        <select value={this.state.rate} onChange={(e) => this.setState({ rate: e.target.value })}>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>

        <button type="submit">Invia</button>
      </form>
    );
  }
}

export default AddComment;
