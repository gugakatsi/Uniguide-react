import React, { Component } from 'react';
import './App.css';
import Navbar from "./components/Navbar/Navbar";
import BackGroundLayer from "./components/Layer/BackgroundLayer";
import ChooseSubjects from "./ChooseSubjects/ChooseSubjects";
import Router from "./config/Router";

class App extends Component {
  render() {
    return (
      <div className="App">
          <Navbar currentPath={'/'} />
          <BackGroundLayer />
          <Router />
      </div>
    );
  }
}

export default App;
