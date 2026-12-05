import { useState } from "react";

function GreetingForm() {
  const [name, setName] = useState("");
  const [greeting, setGreeting] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim()) {
      setGreeting("Please enter your name.");
      return;
    }

    setGreeting(`Hello, ${name}!`);
  }

  return (
    <section>
      <h2>Greeting Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <button type="submit">Submit</button>
      </form>

      <p>{greeting}</p>
    </section>
  );
}

export default GreetingForm;
