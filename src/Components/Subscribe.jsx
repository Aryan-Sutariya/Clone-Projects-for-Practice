import React from "react";
import Button from "./Button";
const Subscribe = () => {
  return (
    <div className="subscribe w-full h-[40rem]  ">
      <div className="subscribepart flex px-[10rem] py-20  gap-20">
        <div className="subscribepartimage h-[30rem] w-3/4">
          <img
            className="h-full w-full object-cover"
            src="https://the-mono-theme.myshopify.com/cdn/shop/files/STORY_1.jpg?v=1664278691&width=1200"
            alt=""
          />
        </div>
        <div className="subscribepartcontent flex flex-col tracking-[0.2rem] items-center w-3/4">
          <svg src="./save.svg"></svg>

          <h1 className="capitalize tracking-[0.2rem] font-semibold">
            STAY IN TOUCH
          </h1>
          <h1 className="text-center py-5 px-0 opacity-60 flex flex-nowrap text-sm tracking-[0.1rem]">
            We send latest news & offers information to you. we're not a fan of
            spams.
          </h1>
          <input
            type="email"
            placeholder="Email"
            className="px-5 py-3 w-2/3 tracking-normal font-medium border-2 border-[#936D43] mb-3"
          />
          <Button title="SUBSCRIBE" />
        </div>
      </div>
    </div>
  );
};

export default Subscribe;
