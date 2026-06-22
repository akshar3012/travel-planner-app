import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import "./Planner.css";
import Footer from "../../components/Footer/Footer";


function Planner() {
  const location = useLocation();

  const [tripData, setTripData] = useState({
    destination: "",
    date: "",
    budget: "",
    travelers: "",
  });

  const [savedTrips, setSavedTrips] = useState([]);

  useEffect(() => {
    if (location.state?.selectedDestination) {
      setTripData((prev) => ({
        ...prev,
        destination: location.state.selectedDestination,
      }));
    }
  }, [location.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setTripData({
      ...tripData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !tripData.destination ||
      !tripData.date ||
      !tripData.budget ||
      !tripData.travelers
    ) {
      alert("Please fill in all trip details before saving.");
      return;
    }

    setSavedTrips([...savedTrips, tripData]);

    setTripData({
      destination: "",
      date: "",
      budget: "",
      travelers: "",
    });
  };

    const handleDeleteTrip = (indexToDelete) => {
  const updatedTrips = savedTrips.filter((_, index) => index !== indexToDelete);
  setSavedTrips(updatedTrips);
};

{savedTrips.map((trip, index) => (
  <div key={index} className="trip-item">
    <p><strong>Destination:</strong> {trip.destination}</p>
    <p><strong>Date:</strong> {trip.date}</p>
    <p><strong>Budget:</strong> ₹{trip.budget}</p>
    <p><strong>Travelers:</strong> {trip.travelers}</p>

    <button
      className="delete-btn"
      onClick={() => handleDeleteTrip(index)}
    >
      Delete
    </button>

    <hr />
  </div>
))}

  return (
    <>
      <Navbar />

      <section className="planner-page">
        <div className="planner-container">
          <h1>Create Your Travel Plan</h1>
          <p>Fill in your trip details and start planning your next adventure.</p>

          <form className="planner-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Destination</label>
              <input
                type="text"
                name="destination"
                placeholder="Enter destination name"
                value={tripData.destination}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Travel Date</label>
              <input
                type="date"
                name="date"
                value={tripData.date}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Budget</label>
              <input
                type="number"
                name="budget"
                placeholder="Enter your budget"
                value={tripData.budget}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Number of Travelers</label>
              <input
                type="number"
                name="travelers"
                placeholder="Enter number of travelers"
                value={tripData.travelers}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="planner-btn">
              Save Plan
            </button>
          </form>

          {savedTrips.length > 0 && (
            <div className="saved-trip">
              <h2>Saved Trip Plans</h2>

              {savedTrips.map((trip, index) => (
                <div key={index} className="trip-item">
                  <p><strong>Destination:</strong> {trip.destination}</p>
                  <p><strong>Date:</strong> {trip.date}</p>
                  <p><strong>Budget:</strong> ₹{trip.budget}</p>
                  <p><strong>Travelers:</strong> {trip.travelers}</p>
                  <hr />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Planner;