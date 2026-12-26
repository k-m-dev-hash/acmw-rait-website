import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Events from "./pages/Events";
import Team from "./pages/Team";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/events"
          element={<Events />}
        />

        <Route
          path="/team"
          element={<Team />}
        />

        <Route
          path="/equinox"
          element={<h1>Equinox</h1>}
        />

        <Route
          path="/sponsors"
          element={<h1>Sponsors</h1>}
        />

        <Route
          path="/contact"
          element={<h1>Contact</h1>}
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;