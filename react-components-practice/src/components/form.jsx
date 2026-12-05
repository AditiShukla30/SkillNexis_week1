import { useState } from "react";

function Form() {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim()) {
      alert(`Welcome, ${name}!`);
      setName("");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Enter Your Name</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default Form;