import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home.jsx";
import Destinations from "./pages/Destinations/Destinations.jsx";
import Planner from "./pages/Planner/Planner.jsx";
import About from "./pages/About/About.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/destinations" element={<Destinations />} />
      <Route path="/planner" element={<Planner />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}

export default App;