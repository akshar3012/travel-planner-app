import "./DestinationCard.css";

function DestinationCard({ image, name, description, budget, onViewDetails }) {
  return (
    <div className="destination-card">
      <img src={image} alt={name} className="destination-image" />

      <div className="destination-content">
        <h3>{name}</h3>
        <p>{description}</p>
        <h4>{budget}</h4>
        <button onClick={() => onViewDetails(name)}>View Details</button>
      </div>
    </div>
  );
}

export default DestinationCard;