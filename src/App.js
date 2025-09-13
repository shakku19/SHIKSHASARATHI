import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage/LoginPage';
import SignupPage from './pages/SignupPage/SignupPage';
import CareerLanding from './pages/CareerGuideLanding/CareerGuideLanding';
import 'primereact/resources/themes/lara-light-cyan/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Default route loads Login Page */}
          <Route path="/" element={<LoginPage />} />

          {/* Signup Page */}
          <Route path="/signup" element={<SignupPage />} />

          {/*  CareerGuideLanding cofig page */}
          <Route path="/CareerLanding" element={<CareerLanding/>} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;
