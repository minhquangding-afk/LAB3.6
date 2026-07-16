import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './pages/Home';
import CreateEmployee from './pages/CreateEmployee';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/employee/create" element={<CreateEmployee />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;