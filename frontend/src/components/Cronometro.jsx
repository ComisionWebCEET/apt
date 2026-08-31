{/* Créditos del código a Mediumtutorial: https://github.com/Mediumtutorial/stopwatch.git*/}

import React, { useState, useEffect } from "react";

const Cronometro = ({isRunning}) => {
  // state to store time
    const [timeSt, setTimeSt] = useState(0);

    useEffect(() => {
        let intervalId;
        if (isRunning) {
      // setting time from 0 to 1 every 10 milisecond using javascript setInterval method
        intervalId = setInterval(() => setTimeSt((prevTime) => prevTime + 1), 10);
    }

    return () => clearInterval(intervalId);

    }, [isRunning]);

    // Minutes calculation
    const minutes = Math.floor((timeSt % 360000) / 6000);

    // Seconds calculation
    const seconds = Math.floor((timeSt % 6000) / 100);

    // Method to start and stop timer
    const startAndStop = () => {
        setIsRunning(!isRunning);
    };

    // Method to reset timer back to 0
    const reset = () => {
        setTimeSt(0);
    };

    return (
        <div className="w-full overflow-hidden mt-1 @container gap-2 col-span-2">
            <h3 className="text-4xl font-bold text-ceet font-ceet whitespace-nowrap inline-block w-max pl-4 pr-4" onClick={reset}>
                {minutes.toString().padStart(2, "0")}:{seconds.toString().padStart(2, "0")}
            </h3>
        </div>
    );
};

export default Cronometro;
