{/*import React from 'react';
import './App.css';
//import { BrowserRouter as Router, Link, Switch, Route } from 'react-router-dom';
import { BrowserRouter as Router, Link, Route } from 'react-router-dom';
import Upload from './pages/Upload.js';
import Home from './pages/Home.js';
function App() {
    return (
        <div className="container">
            <Router>
                <nav className="nav">
                    <div className="nav-brand">Cloudinary Demo</div>
                    <ul className="nav-items">
                        <li className="nav-item">
                            <Link to="/">Gallery</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/upload">Upload</Link>
                        </li>
                    </ul>
                </nav>
                <Router>
                    <Route component={Upload} path="/upload" />
                    <Route component={Home} path="/" />
                </Router>
            </Router>
        </div>
    );
}

export default App;*/}
import React from 'react';
import './App.css';
import { BrowserRouter as Router, Link, Routes, Route } from 'react-router-dom';
import Upload from './pages/Upload.js';
import Home from './pages/Home.js';

function App() {
    return (
        <div className="container">

            <Router>

                {/* NAVBAR */}
                <nav className="nav">
                    <div className="nav-brand">Cloudinary Demo</div>

                    <ul className="nav-items">
                        <li className="nav-item">
                            <Link to="/">Gallery</Link>
                        </li>

                        <li className="nav-item">
                            <Link to="/upload">Upload</Link>
                        </li>
                    </ul>
                </nav>

                {/* ROUTES */}
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/upload" element={<Upload />} />
                </Routes>

            </Router>

        </div>
    );
}

export default App;