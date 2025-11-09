import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './components/nav';
import Home from './Pages/Home';
import About from './Pages/About';
import Services from './Pages/services';
import Gallery from './Pages/Gallery';
import Clients from './Pages/Clients';
import Blog from './Pages/Blog';
import Contact from './Pages/Contact';
import './index.css';

function App() {
  
  return (
    <Router>
      <div className="App">
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;