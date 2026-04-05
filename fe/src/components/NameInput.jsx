import { useState } from "react";

function NameInput({ onSubmit }) {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit(name);
  };

  return (
    <form className="name-input" onSubmit={handleSubmit}>
      <label htmlFor="username">Enter your name</label>
      <input
        id="username"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
      />
      <button type="submit">Join</button>
    </form>
  );
}

export default NameInput;
