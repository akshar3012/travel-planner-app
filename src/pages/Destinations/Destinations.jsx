import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import DestinationCard from "../../components/DestinationCard/DestinationCard";
import SearchBar from "../../components/SearchBar/SearchBar";
import Footer from "../../components/Footer/Footer";
import destinations from "../../assets/data/destinations";
import "./Destinations.css";

function Destinations() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDestinations = destinations.filter((place) =>
    place.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewDetails = (destinationName) => {
    navigate("/planner", {
      state: { selectedDestination: destinationName },
    });
  };

  return (
    <>
      <Navbar />

      <section className="destinations-page">
        <div className="destinations-header">
          <h1>Popular Destinations</h1>
          <p>
            Choose your next unforgettable journey from our best travel destinations.
          </p>
        </div>

        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <div className="destinations-grid">
          {filteredDestinations.length > 0 ? (
            filteredDestinations.map((place, index) => (
              <DestinationCard
                key={index}
                image={place.image}
                name={place.name}
                description={place.description}
                budget={place.budget}
                onViewDetails={handleViewDetails}
              />
            ))
          ) : (
            <p className="no-result">No destination found.</p>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Destinations;