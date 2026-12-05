import { useState } from "react";

import Header from "./components/header";
import Footer from "./components/footer";
import Card from "./components/card";
import Button from "./components/button";
import Form from "./components/form";

function App() {
  const [count, setCount] = useState(0);

  const cards = [
    {
      title: "HTML",
      description: "HTML is used to structure web pages.",
    },
    {
      title: "CSS",
      description: "CSS is used to style web pages.",
    },
    {
      title: "React",
      description: "React is used to build user interfaces.",
    },
  ];

  return (
    <div>
      <Header />

      <main className="container">
        <h2>Reusable React Components</h2>

        {/* Dynamic rendering using props */}
        <div className="card-container">
          {cards.map((card, index) => (
            <Card
              key={index}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>

        {/* Dynamic rendering using state */}
        <div className="counter">
          <h2>Counter: {count}</h2>

          <Button
            text="Increase Count"
            onClick={() => setCount(count + 1)}
          />

          <Button
            text="Decrease Count"
            onClick={() => setCount(count - 1)}
          />
        </div>

        <Form />
      </main>

      <Footer />
    </div>
  );
}

export default App;