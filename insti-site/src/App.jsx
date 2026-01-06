import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';

// Import des composants
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './components/Pages/Home';
import Info from './components/Pages/Labo GC/Info-generale';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Home />
       { /*<Info />*/ }
      <Footer />
    </div>
  );
}

export default App;
