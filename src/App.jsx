import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Faq from "./pages/Faq";
import About from "./Pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/faq" element={<Faq />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

      </Routes>

    </BrowserRouter>
    </>
  );
}

export default App;