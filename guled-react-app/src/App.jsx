import Header from "./components/Header";
import Welcome from "./components/Welcome";
import Counter from "./components/Counter";
import Product from "./components/Product";
import NameList from "./components/NameList";
import GreetingForm from "./components/GreetingForm";
import Users from "./components/Users";

import "./App.css";

function App() {
  return (
    <>
      <Header />

      <main>
        <Welcome />

        <hr />

        <Counter />

        <hr />

        <section>
          <h2>Our Products</h2>

          <Product name="Keyboard" price={25} />
          <Product name="Mouse" price={15} />
          <Product name="Headphones" price={40} />
        </section>

        <hr />

        <NameList />

        <hr />

        <GreetingForm />

        <hr />

        <Users />
      </main>
    </>
  );
}

export default App;
