function NameList() {
  const names = ["Ali", "Ahmed", "Abdi", "Yusuf", "Jama"];

  return (
    <section>
      <h2>Name List</h2>

      <ul>
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  );
}

export default NameList;
