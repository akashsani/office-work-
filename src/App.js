import logo from './logo.svg';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import Dashboard from './Dashboard/DasBoard';
import CompanyCertificateViewer from './CompanyCertificateViewer';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/Certificate" element={<CompanyCertificateViewer />} />
      </Routes>
    </Router>
  );
}

export default App;
