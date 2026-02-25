import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

import Weather from "./pages/api/Weather";
import Movies from "./pages/api/Movies";
import Food from "./pages/api/Food";
import Shopping from "./pages/api/Shopping";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="pb-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/food" element={<Food />} />
          <Route path="/shopping" element={<Shopping />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
