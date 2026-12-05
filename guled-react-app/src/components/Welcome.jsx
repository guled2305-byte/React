function Welcome() {
  const name = "Guled";
  const age = 22;

  const hobbies = ["Gaming", "Coding", "Fitness"];

  return (
    <section>
      <h2>Welcome, {name}!</h2>

      <p>Age: {age}</p>

      <h3>My hobbies:</h3>

      <ul>
        {hobbies.map((hobby) => (
          <li key={hobby}>{hobby}</li>
        ))}
      </ul>
    </section>
  );
}

export default Welcome;
