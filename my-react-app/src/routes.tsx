import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import SearchPage from './pages/SearchPage.tsx';
import AboutPage from './pages/AboutPage.tsx';

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Search</Link> | <Link to="/about">About Us</Link>
      </nav>
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </Router>
  );
}

export default App;
