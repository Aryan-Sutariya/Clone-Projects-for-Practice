import { motion } from "motion/react";
import React from "react";

const Ram = () => {
  return (
    <div className=" flex flex-col absolute top-0 left-0 bg-red-300 p-10">
      <div className="relative bg-purple-500 p-10 ">
        <div className=" absolute border top-0 left-0 border-sky-300 m-10bg-transparent h-[2rem] w-[5rem] z-10 pointer-events-auto overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 z-0 w-full"
            whileHover={{ y: "-40%" }}
          >
            <div className="bg-green-200 text-black">
              <span>Hello</span>
            </div>
            <div className="bg-green-200 text-black">
              <span>Hello</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Ram;
