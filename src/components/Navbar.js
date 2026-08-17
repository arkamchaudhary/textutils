import React from 'react';
import PropTypes from 'prop-types';
// import { Link } from 'react-router-dom';

export default function Navbar(props) {
  return (
    <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
      <div className="container-fluid">
        
        <a className="navbar-brand" href="/">{props.title}</a>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="/">Home</a>
            </li>
            
            {/* About Link Section Commented */}
            {/* <li className="nav-item">
              <a className="nav-link" href="/about">About</a>
            </li> */}
          </ul>

          <div className="d-flex align-items-center">
            
            {/* Color Palette Circles Commented */}
            {/* <div className="bg-primary rounded-circle mx-1" onClick={() => props.changeTheme('primary')} style={{height: '20px', width: '20px', cursor: 'pointer'}}></div> */}
            {/* <div className="bg-danger rounded-circle mx-1" onClick={() => props.changeTheme('danger')} style={{height: '20px', width: '20px', cursor: 'pointer'}}></div> */}
            {/* <div className="bg-success rounded-circle mx-1" onClick={() => props.changeTheme('success')} style={{height: '20px', width: '20px', cursor: 'pointer'}}></div>
            <div className="bg-warning rounded-circle mx-1" onClick={() => props.changeTheme('warning')} style={{height: '20px', width: '20px', cursor: 'pointer'}}></div> */}

            {/* Dark/Light Mode Switch */}
            <div className={`form-check form-switch text-${props.mode === 'light' ? 'dark' : 'light'} ms-3 mb-0`}>
              <input className="form-check-input" onClick={props.toggleMode} type="checkbox" role="switch" id="flexSwitchCheckDefault" />
              <label className="form-check-label" htmlFor="flexSwitchCheckDefault">Enable Dark Mode</label>
            </div>

          </div>

        </div>
      </div>
    </nav>
  );
}

Navbar.propTypes = {
  title: PropTypes.string.isRequired,
};

Navbar.defaultProps = {
  title: 'Set title here',
};