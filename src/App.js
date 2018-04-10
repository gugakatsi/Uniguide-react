import React, { Component } from 'react';
import './App.css';
import Navbar from "./components/Navbar/Navbar";
import BackGroundLayer from "./components/Layer/BackgroundLayer";
import Router from "./config/Router";
import DownloadAppModal from "./components/modal/DownloadAppModal/DownloadAppModal";

class App extends Component {
    render() {
        return (
          <div className="App">
              <Navbar currentPath={window.location.pathname} />
              <BackGroundLayer />
              <Router />
              <DownloadAppModal />
          </div>
        );
    }
}

export default App;
