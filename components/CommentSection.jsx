// components/CommentSection.jsx
import { useState } from "react";

// Helper function to detect special characters
const hasSpecialChars = (text) => /[!@#$%^&*(),.?":{}|<>]/.test(text);

export default function CommentSection({ userCity }) {
  const [comments, setComments] = useState([]);
  const [input, setInput] = useState("");

  const handleAddComment = () => {
    if (!input.trim()) return alert("Comment cannot be empty!");
    if (hasSpecialChars(input)) return alert("Special characters not allowed!");

    setComments([
      ...comments,
      { text: input, likes: 0, dislikes: 0, city: userCity },
    ]);
    setInput("");
  };

  const handleLike = (index) => {
    const newComments = [...comments];
    newComments[index].likes += 1;
    setComments(newComments);
  };

  const handleDislike = (index) => {
    const newComments = [...comments];
    newComments[index].dislikes += 1;
    // Remove comment if dislikes >= 2
    if (newComments[index].dislikes >= 2) {
      newComments.splice(index, 1);
    }
    setComments(newComments);
  };

  return (
    <div style={{ border: "1px solid gray", padding: "10px", marginTop: "20px" }}>
      <h3>Comments</h3>
      <input
        type="text"
        placeholder="Write a comment..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleAddComment}>Post</button>
      <ul>
        {comments.map((c, i) => (
          <li key={i}>
            {c.text} — <i>{c.city}</i>
            <button onClick={() => handleLike(i)}>👍 {c.likes}</button>
            <button onClick={() => handleDislike(i)}>👎 {c.dislikes}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}