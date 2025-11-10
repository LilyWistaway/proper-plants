import CartItem from "./CartItem";

export default function Cart({ cart, onUpdate }) {
  if (!cart.length) return <p className="muted">No items yet.</p>;

  return (
    <div className="cart-list">
      {cart.map((item) => (
        <CartItem key={item.id} item={item} onUpdate={onUpdate} />
      ))}
    </div>
  );
}
