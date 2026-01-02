import React, { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa6";

const BottomToUp = ({ scrollvalue, scrollToTop }) => {
  const [visible, setVisible] = useState(false);
  const [arrowhover, setArrowHover] = useState(false);

  useEffect(() => {
    if (scrollvalue > 600) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [scrollvalue]); // Runs only when scrollvalue changes

  return (
    visible && (
      // <div className="fixed bg-[rgba(0,0,0,0.5)] p-10 top-0 right-0 h-screen w-full ">
      <div
        className={`arrowdiv fixed border overflow-hidden border-black rounded-full pt-6 pb-4 pl-5 
           pr-5 h-fit bottom-10 right-10
           hover:text-white transition-all duration-400 hover:scale-115`}
        onClick={scrollToTop}
        onMouseEnter={() => setArrowHover(true)}
      >
        <FaArrowUp className="arrow size-6 animate-bounce" />
        {/* <h1>Scroll Position: {scrollvalue}px</h1> */}
      </div>
      // </div>
    )
  );
};

export default BottomToUp;
