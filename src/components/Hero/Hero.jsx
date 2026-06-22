import "./Hero.css";
import heroImage from "../../assets/hero.png";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Plan Your Dream Trip With Ease</h1>
        <p>
          Discover amazing destinations, organize your travel plans,
          and make every journey unforgettable with our Travel Planner App.
        </p>

        <button
          className="hero-btn"
          onClick={() => navigate("/destinations")}
        >
          Explore Destinations
        </button>
      </div>

      <div className="hero-image">
        <img src={heroImage} alt="Travel" />
      </div>
    </section>
  );
}

export default Hero;