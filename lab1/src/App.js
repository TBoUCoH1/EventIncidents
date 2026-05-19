import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { IncidentsProvider } from './context/IncidentsContext';
import './App.css';
import Home from './pages/Home';
import Detail from './pages/Detail';
import Form from './pages/Form';

const App = () => {
  return (
    <IncidentsProvider>
      <Router>
        <div className="App">
          <div className="container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/incident/:id" element={<Detail />} />
              <Route path="/add" element={<Form />} />
              <Route path="/edit/:id" element={<Form />} />
            </Routes>
          </div>
        </div>
      </Router>
    </IncidentsProvider>
  );
};

export default App;
