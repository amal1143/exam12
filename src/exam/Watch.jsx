import React, { useState, useEffect } from "react";

function Stopwatch() {
  
  const [time, setTime] = useState(0);
  const [run, setRun] = useState(false); 

 
  useEffect(() => {
        let time;
    if (run) {
      time = setInterval(() => {
        setTime((prevTime) => prevTime + 1);  
      },1000);
    } else {
      clearInterval(time); 
    }
    return () => clearInterval(time); 
  }, [run]);


  function Start() {
    setRun(true);
  }

  function Pause() {
    setRun(false);
  }

  function Reset() {
    setRun(false);
    setTime(0);
  }


  return (
    <div>
      <h2>Simple Stopwatch</h2>
      <h1>{time}</h1>

      <button onClick={Start}>
        Start
      </button>

      <button
        onClick={Pause}
      >
        Pause
      </button>

      <button
        onClick={Reset}
      >
        Reset
      </button>
    </div>
  );
}

export default Stopwatch;

