import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SignUp from './pages/SignUp';
import Login from './pages/Login';
//import Home from './pages/Home';
//import './App.css';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/Signup" element={<SignUp />} />
        {<Route path="/Login" element={<Login />} /> }
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;