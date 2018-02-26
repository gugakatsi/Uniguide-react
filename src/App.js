import React, { Component } from 'react';
import './App.css';
import Navbar from "./components/Navbar/Navbar";
import BackGroundLayer from "./components/Layer/BackgroundLayer";
import ChooseSubjects from "./ChooseSubjects/ChooseSubjects";

class App extends Component {
  render() {
    return (
      <div className="App">
          <Navbar currentPath={'/'} />
          <BackGroundLayer />
          <ChooseSubjects />
      </div>
    );
  }
}

export default App;
