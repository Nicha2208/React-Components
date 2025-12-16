// import components

// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'

// import styles
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/css/bootstrap.min.css";

import "./App.css";
import Counter from "./counter/Counter";
import Timer from "./timer/Timer";
import Variable from "./variable/Variable";
import Add from "./add/Add";
import Temperatures from "./temperatures/Temperatures";

function App() {
  return (
    <div >
      <div className="main-container">
        <h1>React Components</h1>
        <div className="container">
          <div className="div1">
            <Counter name="" value="" />
            <Timer />
          </div>
          <div className="div2">
            <Add />
          </div>
          <div className="div3">
            <Temperatures />
          </div>
        </div>
        <h2 className="name-cotainer">นางสาว ณัฏฐณิชา ปรือปรัง </h2>
      </div>
    </div>
  );
}

export default App;
