import React from "react";
import "./Timebar.css";
import { useEffect, useState } from "react";
const Timebar = () => {
  const [time, setTime] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => {
      const dateObject = new Date();
      const day = dateObject.getDay();
      const hour = dateObject.getHours();
      const minute = dateObject.getMinutes();
      const second = dateObject.getSeconds();

      const currentTime = [`${day}`, `${hour}`, `${minute}`, `${second}`];
      setTime(currentTime);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="timebar bg-black py-6 px-6 flex items-center">
      <div className="timebarstart w-[25%] text-white flex flex-col items-start justify-start px-3">
        <p className="text-sm tracking-[0.3em]">BLACK FRIDAY SALE</p>
        <p className="text-2xl tracking-[.2em] text-nowrap">
          CRISS CROSS YOKE DRESS
        </p>
        <p className="tracking-widest mt-4 text-xl font-sans">Rs. 18,300</p>
      </div>

      <div className="timebarmiddle w-fit bg-white full flex items-center justify-center gap-10 m-auto p-4">
        <p className="flex flex-col items-center">
          <span className="text-4xl">{time[0]}</span>
          <span className="tracking-widest text-md pt-1">Days</span>
        </p>
        <h1 className="text-2xl opacity-60">:</h1>

        <p className="flex flex-col items-center">
          <span className="text-4xl">{time[1]}</span>
          <span className="tracking-widest  text-md pt-1">Hours</span>
        </p>
        <h1 className="text-2xl opacity-60">:</h1>

        <p className="flex flex-col items-center">
          <span className="text-4xl">{time[2]}</span>
          <span className=" tracking-widest  text-md pt-1">Minuts</span>
        </p>
        <h1 className="text-2xl opacity-60">:</h1>

        <p className="flex flex-col items-center">
          <span className="text-4xl">{time[3]}</span>
          <span className="tracking-widest text-md pt-1">Seconds</span>
        </p>
      </div>

      <div className="timebarend w-[25%] flex justify-end">
        <button className="w-2/3 px-9 py-4 bg-transparent text-white font-semibold border border-white mt-3 m-3 tracking-[0.4em] text-xs hover:bg-white hover:text-black transition-all">
          SHOP NOW
        </button>
      </div>
    </div>
  );
};

export default Timebar;
