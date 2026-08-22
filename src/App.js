import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import About from './components/About';
import Alert from './components/Alert';
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

function App() {
  const [mode, setMode] = useState('light');
  const [btnColor, setBtnColor] = useState('primary');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({ msg: message, type: type });
    setTimeout(() => { setAlert(null); }, 1500);
  }

  const changeTheme = (color) => {
    const bgColors = {};
    document.body.style.backgroundColor = bgColors[color] || 'white';
    showAlert(`${color.charAt(0).toUpperCase() + color.slice(1)} theme enabled`, "success");
    document.title = `TextUtils - ${color === 'primary' ? 'Dark Mode' : 'Custom Theme'}`;
  }

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      setBtnColor('primary');
      document.body.style.backgroundColor = '#042743';
      document.title = 'TextUtils - Dark Mode'; 
      showAlert("Dark mode has been enabled", "success");
    } else {
      setMode('light');
      setBtnColor('primary');
      document.body.style.backgroundColor = 'white';
      document.title = 'TextUtils - Home';
      showAlert("Light mode has been enabled", "success");
    }
  };

  return (
    <>
      <Router>
        <Navbar title="TextUtils" mode={mode} toggleMode={toggleMode} changeTheme={changeTheme} />
        <Alert alert={alert} />
        
        <div className="container my-3">
          <Routes>
            <Route exact path="/about" element={<About mode={mode} />} />
            <Route exact path="/" element={<Textform showAlert={showAlert} heading="Enter the text to analyze" mode={mode} btnColor={btnColor} />} />
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;