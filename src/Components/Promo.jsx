import React, { useState,useEffect } from 'react'

const Promo = () => {
  const [days,setDays] = useState(0);
  const [hours,setHours] = useState(0);
  const [minutes,setMinutes] = useState(0);
  const [seconds,setSeconds] = useState(0);
  const [time,setTime] = useState(0);
  const [isRunning,setIsRunning] = useState(false);

  useEffect(()=>{
    if(!isRunning || time<=0) return;

    const timer = setInterval(()=>{
      setTime((prevTime)=>{
        if(prevTime <= 1){
          clearInterval(timer);
          setIsRunning(false);
          alert("Time is up!");
          return 0;
        }
        console.timeLog(prevTime);
        return prevTime -1;
      });
    },1000)

    return () => clearInterval(timer);

  },[isRunning,time]);

  const handleStart =() =>{
    const totalSeconds = days * 86400 + hours*3600 + minutes*60 + seconds;
    setTime(totalSeconds);
    setIsRunning(true);
    console.log(totalSeconds);
  }

  const handlePause =() =>{
    setIsRunning(false);
  }
  
  const handleReset =() =>{
    setIsRunning(false);
    setTime(0);
  }

  const handleResume =()=>{
    setTime(totalSeconds);
    setIsRunning(true);
  }


  const formatTime = (t) => (t<10?`0${t}`:t);

  return (
    <>
    <h1>Promo Dromo Timer</h1>
      <h1>Countdown : {formatTime(Math.floor(time/86400))}:
        {formatTime(Math.floor((time % 86400)/3600))}:
         {formatTime(Math.floor((time%3600)/60))}:
          {formatTime(time%60)}
         </h1>

        {!isRunning && (
          <div>
            <input
             type ="number"
             placeholder = "Days"
             value={days}
             onChange = {(e)=>setDays(parseInt(e.target.value) || 0 )}
            />
            
            <input
             type ="number"
             placeholder = "Hours"
             value={hours}
             onChange = {(e)=>setHours(parseInt(e.target.value) || 0 )}
            />

            <input
            type ="number"
            placeholder = "Minutes"
            value={minutes}
            onChange = {(e)=>setMinutes(parseInt(e.target.value) || 0 )}
            />

            <input
            type ="number"
            placeholder = "Seconds"
            value={seconds}
            onChange = {(e)=>setSeconds(parseInt(e.target.value) || 0 )}
            />

          </div>
        )}

        <button onClick={handleStart} disabled ={isRunning || time > 0}>
          Start
        </button >
      
        <button onClick={handlePause} disabled = {!isRunning }>
          Pause
        </button>

        <button onClick={handleReset} >
          Reset
        </button>

        <button onClick={handleResume}>
          Resume
        </button>
    </>
  );
}

export default Promo