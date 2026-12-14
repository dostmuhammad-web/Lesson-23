import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import About from "./components/About";
import Cotact from "./components/Contact";
import Home from "./components/Home";


function App() {
  return (
    <BrowserRouter>
    <div className="app">
      <div className="navbar">
        <h1>React-rooter-Dom</h1>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Cotact />} />
      </Routes>

      <footer>
        
      </footer>
    </div>
    </BrowserRouter>

  )
}

export default App