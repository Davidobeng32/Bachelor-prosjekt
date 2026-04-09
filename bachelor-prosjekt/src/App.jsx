//import { useState } from 'react'
import { Routes, Route } from 'react-router';
import './App.css'
import LoginPage from './pages/LoginPage';
import HomePage from './pages/home/HomePage';

function App() {
  //const [count, setCount] = useState(0)

  return (
    <Routes>
      <Route index element={<HomePage />} />  
      <Route path="/login" element={<LoginPage />} /> 
    </Routes>
  );
}

export default App
