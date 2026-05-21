import React from 'react';
import NavBar from './compoents/NavBar.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Update from './pages/Update.jsx';
import Delete from './pages/Delete.jsx';

function App() {

  return (
    <>
        <BrowserRouter>
          <NavBar/>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/update" element={<Update />} />
            <Route path="/delete" element={<Delete />} />
          </Routes>
        </BrowserRouter>
    </>
  );

}

export default App;
