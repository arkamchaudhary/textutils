import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
// import About from './components/About';
import Alert from './components/Alert';
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route
// } from "react-router-dom";

function App() {
  const [mode, setMode] = useState('light');
  const [btnColor, setBtnColor] = useState('primary');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({ msg: message, type: type });
    setTimeout(() => { setAlert(null); }, 1500);
  }

  const changeTheme = (color) => {
    const bgColors = {
      // primary: '#042743',
      // danger: '#58151c',
      // success: '#0f3819',
      // warning: '#664d03'
    };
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
      <Navbar title="TextUtils" mode={mode} toggleMode={toggleMode} changeTheme={changeTheme} />
      <Alert alert={alert} />
      
      <div className="container my-3">
        {/* Router aur About section yahan commented hai:
        <Router>
          <Routes>
            <Route exact path="/about" element={<About />} />
            <Route exact path="/" element={<Textform showAlert={showAlert} heading="Enter the text to analyze" mode={mode} btnColor={btnColor} />} />
          </Routes>
        </Router>
        */}

        {/* Direct Textform (Bina router ke) */}
        <Textform showAlert={showAlert} heading="Enter the text to analyze" mode={mode} btnColor={btnColor} />
      </div>
    </>
  );
}

export default App;