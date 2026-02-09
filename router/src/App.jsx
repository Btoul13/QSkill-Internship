import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">

      <header className="bg-green-200 text-green-700 ">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex gap-6 ">
          <Link to="/" className="hover:text-pink-500 hover:text-xl">
            Home
          </Link>
          <Link to="/about" className="hover:text-pink-500 hover:text-xl">
            About
          </Link>
          <Link to="/contact" className="hover:text-pink-500 hover:text-xl">
            Contact
          </Link>
        </nav>
      </header>


      <main className="flex-1 bg-green-800">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>


      <footer className="bg-green-800 text-center py-4 text-sm text-gray-100">
        © {new Date().getFullYear()} ANB
      </footer>
    </div>
  );
}
