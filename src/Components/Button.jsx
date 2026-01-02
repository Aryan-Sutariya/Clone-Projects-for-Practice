import React from "react";
import styles from "./Button.module.css";
const Button = (props) => {
  return (
    <>
      {/* <div className="bg-green-400 py-3 px-10 tracking-[0.2em] border-2 w-fit border-red-400 hover:border-t-[80%]">
        {props.title}
      </div> */}
      <div className="flex w-full justify-center">
        <button className="uppercase px-10 py-3 bg-transparent text-[#936D43] font-semibold border border-[#936D43] mt-3 m-3 tracking-[0.2em] text-sm hover:bg-white hover:text-black transition-all text-nowrap">
          {props.title}
        </button>
      </div>
    </>
  );
};

export default Button;


