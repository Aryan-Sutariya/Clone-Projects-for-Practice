import React from "react";

const Footertop = ({ props }) => {
  return (
    <div className="footertoppart w-1/3  flex items-center flex-col justify-center">
      <div className="footertoppartimage bg-gray-100 flex items-center justify-center h-[5rem] text-5xl rounded-full w-[5rem] ">
        <img src={props.compo} alt="" className="h-1/2 w-1/2 object-cover" />
      </div>
      <div className="footertoppartcontent pt-8">
        <h1 className="text-md uppercase tracking-[0.13rem]">{props.title}</h1>
        <h1 className="text-sm tracking-[0.1rem] text-center pt-2 opacity-60">
          {props.subtitle}
        </h1>
      </div>
    </div>
  );
};

export default Footertop;
