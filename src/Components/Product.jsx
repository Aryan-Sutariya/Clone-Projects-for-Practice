import React from "react";
import Button from "./Button";
const Product = ({ props, mover, count }) => {
  return (
    <div className="w-full  text-white py-[3rem]  h-[18rem] ">
      <div
        onMouseEnter={() => {
          mover(count);
        }}
        onMouseLeave={()=>{mover(count)}}
        className="max-w-screen-lg mx-auto flex items-center justify-between"
      >
        <h1 className="text-6xl font-semibold capitalize">{props.title}</h1>
        <div className="w-1/3 ">
          <p className="mb-10">{props.discription}</p>
          <div className="flex gap-3 items-center">
            {props.live && <Button title="Get Started" />}
            {props.case && <Button title="Case Study" />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
