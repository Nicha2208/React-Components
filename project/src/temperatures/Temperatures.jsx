import Variable from "../variable/Variable";
import { useState } from "react";

import "./Temperatures.css";

function Temperatures() {

    const [celsius, setCelsius] = useState(0);
    const [fahrenheit, setFahrenheit] = useState(0);
    const [kelvin, setKelvin] = useState(0);

    // functions to convert between celsius, fahrenheit and kelvin
    function convertCelsiusToFahrenheit(celsius) {
      return (celsius * 9) / 5 + 32;
    }

    function convertCelsiusToKelvin(celsius) {
      return celsius + 273.15;
    }

    function convertFahrenheitToCelsius(fahrenheit) {
      return (fahrenheit - 32) * 5 / 9;
    }

    function convertFahrenheitToKelvin(fahrenheit) {
      return (fahrenheit + 459.67) * 5 / 9;
    }  

    function convertKelvinToCelsius(kelvin) {    
      return kelvin - 273.15;
    }

    function convertKelvinToFahrenheit(kelvin) {
      return (kelvin * 9) / 5 - 459.67;
    }

  return (
    <div className="temperatures-container">
      <h3 className="title">Temperatures</h3>
      <h3 className="temps-display">
        <span className="badge bg-primary">{celsius}°C</span>
        <span className="badge bg-primary">{fahrenheit}°F</span>
        <span className="badge bg-primary">{kelvin}°K</span>
      </h3>
      <div className="temperatures-variables">
        <Variable name={"Celsius"} value={celsius} setCelsius={setCelsius} />
        <Variable name={"Fahrenheit"} value={fahrenheit} setFahrenheit={setFahrenheit} />
        <Variable name={"Kelvin"} value={kelvin} setKelvin={setKelvin} />
      </div>
    </div>
  );
}

export default Temperatures;
