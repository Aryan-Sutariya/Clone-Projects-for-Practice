import React from "react";

const News = ({ props }) => {
  return (
    <>
      <div className="news w-full h-full bg-white p-4">
        <div className="w-full h-full flex flex-col items-start gap-3">

          <div className="w-full bg-red-300 min-h-1/2 max-h-1/2 h-fit overflow-hidden rounded-md ">
            <img
              className="h-fit w-full object-cover hover:scale-105 ease-in duration-200"
              src={props.url}
              alt=""
            />
          </div>

          <h1 className="pt-2 text-sm tracking-wide ">
            {props.comment == 0 ? null : `${props.comment} comments`}
          </h1>
          <h1 className="uppercase font-normal tracking-wider">
            {props.title}
          </h1>

          
          <h1 className="text-xs opacity-70">{props.date}</h1>
          <h1 className="leading-[1.6rem] opacity-65">{props.discription}</h1>
          <h1 className="uppercase  underline underline-offset-4 text-[#936D43] text-xs pt-2     tracking-[0.13rem]">
            View More
          </h1>
        </div>
      </div>
    </>
  );
};

export default News;
