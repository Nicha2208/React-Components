import { useEffect, useState } from "react";

import "./Timer.css";

function Timer() {
  const [running, setRuning] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval = null;
    if (running) {
      interval = setInterval(() => {
          setSeconds(seconds + 1)
      },1000)
    }
    return () => clearInterval(interval)
  }, [running, seconds]);

  function runClick() {
    setRuning(!running);
  }

  function secondsToString(seconds) {
    const MINUTE_SECONDS = 60
    const HOUR_SECONDS = 60 * MINUTE_SECONDS
    const DAY_SECONDS = 24 * HOUR_SECONDS
   
    const days = Math.floor(seconds / DAY_SECONDS)
    const hours = Math.floor((seconds % DAY_SECONDS) / HOUR_SECONDS)
    const minutes = Math.floor((seconds % HOUR_SECONDS) / MINUTE_SECONDS)
    const secs = seconds % MINUTE_SECONDS

    if (days > 0) {
        return `${days}d ${hours}h ${minutes}m ${secs}s`
    } else if (hours > 0) {
        return `${hours}h ${minutes}m ${secs}s`
    } else if (minutes > 0) {
        return `${minutes}m ${secs}s`
    } else {
        return `${secs}s`
    }
}

function resetClick(){
    setRuning(false);
    setSeconds(0);
}

  return (
    <div className="Timer-container">
      <h3 className="title">Timer</h3>
      <p>
        <input
          className="Timer-display"
          type="text"
          readOnly={true}
          value= {secondsToString(seconds)}
        />
      </p>
      <div className="Timer-button">
        <button className="btn btn-danger" onClick={resetClick}>Reset</button>
        <button
          className={"btn" + (running ? " btn-warning" : " btn-success")}
          onClick={runClick}
        >
          {running ? "Stop" : "Start"}
        </button>
      </div>
    </div>
  );
}

export default Timer;
