export default function CartItem({ item, onUpdate }) {
  return (
    <div className="cart-item">
      <span className="cart-label">
        {item.image} {item.name}
      </span>
      <div className="cart-controls">
        <button onClick={() => onUpdate(item.id, -1)}>-</button>
        <span className="qty">{item.quantity}</span>
        <button onClick={() => onUpdate(item.id, +1)}>+</button>
      </div>
    </div>
  );
}
