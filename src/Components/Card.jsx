import React from "react";
import { IoIosArrowRoundForward } from "react-icons/io";
import { motion } from "motion/react";

const Card = ({ width, start, para, hover = "false", text }) => {
  return (
    <motion.div
      whileHover={{
        backgroundColor: hover === "true" && "#7443ff",
        padding: "25px",
      }}
      className={`w-1/2 bg-zinc-800 p-5 rounded-xl hover:${hover} hover:text-${text} ${width} min-h-[25rem] flex flex-col justify-between`}
    >
      <div className="w-full">
        <div className="flex w-full items-center justify-between">
          <h3> hey asdf</h3>
          <IoIosArrowRoundForward />
        </div>
        <h1 className='text-3xl font-["satoshi"] '>what ever</h1>
      </div>
      <div className="w-full">
        {start && (
          <>
            <h1 className="text-5xl font-bold tracking-tight leading-none">
              My Project
            </h1>
            <button className={`rounded-full px-4 py-1 mt-5 border `}>
              Contact Us
            </button>
          </>
        )}

        {para && (
          <p className="text-sm text-zinc-500">
            Lorem ipsum dolor sit amet consectetur adipisicing.
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default Card;
