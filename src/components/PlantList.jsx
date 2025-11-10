import PlantCard from "./PlantCard";

export default function PlantList({ plants, onAdd }) {
  return (
    <div className="plant-grid">
      {plants.map((plant) => (
        <PlantCard key={plant.id} plant={plant} onAdd={onAdd} />
      ))}
    </div>
  );
}
