import { useState } from "react";
import PLANTS from "./data";
import PlantList from "./components/PlantList";
import Cart from "./components/Cart";
import "./index.css";

export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(plant) {
    setCart((prev) => {
      const found = prev.find((p) => p.id === plant.id);
      if (found) {
        return prev.map((p) =>
          p.id === plant.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      }
      return [...prev, { ...plant, quantity: 1 }];
    });
  }

  function updateQuantity(id, delta) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  return (
    <>
      <header>
        <h1>Proper Plants</h1>
      </header>

      <main className="layout">
        <section className="plants">
          <h2>Plants</h2>
          <PlantList plants={PLANTS} onAdd={addToCart} />
        </section>

        <section className="cart">
          <h2>Cart</h2>
          <Cart cart={cart} onUpdate={updateQuantity} />
        </section>
      </main>
    </>
  );
}
