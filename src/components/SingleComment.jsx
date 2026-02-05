const SingleComment = ({ comment }) => (
  <li>
    <strong>{comment.rate}/5</strong> – {comment.comment}
  </li>
);

export default SingleComment;
