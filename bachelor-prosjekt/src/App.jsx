//import { useState } from 'react'
import { Routes, Route } from 'react-router';
import './App.css'
import LoginPage from './pages/LoginPage';
import HomePage from './pages/home/HomePage';
import JulaboChiller from './pages/chiller/JulaboChiller';

function App() {
  //const [count, setCount] = useState(0)

  return (
    <Routes>
      <Route index element={<HomePage />} />  
      <Route path="/login" element={<LoginPage />} /> 
      <Route path="/chiller-control" element={<JulaboChiller />} />
    </Routes>
  );
}

export default App
