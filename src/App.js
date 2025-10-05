import Navbar from './components/Navbar';
import Home from './pages/Home';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import './App.css';
import Submitted from './pages/Submitted';

function App() {
   return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/submitted" element={<Submitted />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
