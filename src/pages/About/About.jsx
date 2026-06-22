import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./About.css";

function About() {
  return (
    <>
      <Navbar />

      <section className="about-page">
        <div className="about-container">
          <h1>About Travel Planner</h1>
          <p className="about-intro">
            Travel Planner is a simple and user-friendly web application designed
            to help users explore destinations, organize trip details, and plan
            their journeys in one place. It makes travel planning easier, faster,
            and more enjoyable.
          </p>

          <div className="about-section">
            <h2>Our Features</h2>
            <ul>
              <li>Browse popular travel destinations with images and budgets</li>
              <li>Create and save your personal travel plans</li>
              <li>Plan destination, travel date, budget, and number of travelers</li>
              <li>Simple and attractive user interface for easy use</li>
            </ul>
          </div>

          <div className="about-section">
            <h2>Project Information</h2>
            <p>
              This Travel Planner App is built as a React.js internship project.
              It demonstrates routing, reusable components, form handling,
              state management with useState, and responsive UI design.
            </p>
          </div>

          <div className="about-section">
            <h2>Developer</h2>
            <p>
              Developed by <strong>Akshar Baraiya</strong> as part of a summer internship project using React.js.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default About;