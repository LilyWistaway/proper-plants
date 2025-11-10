export default function PlantCard({ plant, onAdd }) {
  return (
    <div className="plant-card">
      <div className="plant-image">{plant.image}</div>
      <div className="plant-name">{plant.name}</div>
      <button onClick={() => onAdd(plant)}>Add to cart</button>
    </div>
  );
}
