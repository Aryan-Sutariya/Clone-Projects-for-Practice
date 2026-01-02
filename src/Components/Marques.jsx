import React, { useState } from "react";
import { motion } from "framer-motion";

const Marques = ({ imageurl, direction }) => {
  const [hoverValue, setHoverValue] = useState(false);

  return (
    <div className="w-full h-[7em] flex py-5 overflow-hidden relative">
        
      <motion.div
        initial={{ x: direction === "left" ? "0" : "-100%" }}
        animate={{
          x: hoverValue
            ? direction === "left"
              ? "0"
              : "-100%"
            : direction === "left"
            ? "-100%"
            : "0",
        }}
        transition={{
          ease: "linear",
          duration: 20,
          repeat: hoverValue ? 0 : Infinity,
        }}
        className="flex w-full flex-shrink-0"
        onMouseEnter={() => setHoverValue(true)}
        onMouseLeave={() => setHoverValue(false)}
      >
        {imageurl.map((ele, index) => (
          <img
            key={index}
            src={ele}
            alt=""
            className="p-3 w-full h-full overflow-y-hidden"
          />
        ))}
      </motion.div>

      <motion.div
        initial={{ x: direction === "left" ? "0" : "-100%" }}
        animate={{
          x: hoverValue
            ? direction === "left"
              ? "0"
              : "-100%"
            : direction === "left"
            ? "-100%"
            : "0",
        }}
        transition={{
          ease: "linear",
          duration: 20,
          repeat: hoverValue ? 0 : Infinity,
        }}
        className="flex w-full flex-shrink-0"
        onMouseEnter={() => setHoverValue(true)}
        onMouseLeave={() => setHoverValue(false)}
      >
        {imageurl.map((ele, index) => (
          <img
            key={index}
            src={ele}
            alt=""
            className="p-3 w-full h-full overflow-y-hidden"
          />
        ))}
      </motion.div>
    </div>
  );
};

export default Marques;
