import React from "react";
import Button from "./Button";
const Story = () => {
  return (
    <>
      <div className="story bg-white w-full h-[40em] p-10">
        <div className="storypart bg-zinc-100 w-full h-full rounded flex">
          <div className="storyfirst w-1/2 h-full">
            <h1 className="tracking-[0.2em] px-10 pt-10 pb-0">
              LET'S MAKE SOMTHING UNIQUE
            </h1>
            <h1 className="tracking-[0.2em] px-10 pt-5 pb-0 text-3xl">
              STAY CONFORMTABLE
            </h1>
            <h1 className="tracking-[0.16em] px-10 pt-5 pb-0 text-sm">
              Mono builds all products unique and different from others. you can
              feel comfortable. our main goal is to sell unique products to the
              customers for any seasons.
            </h1>
            <div className="inline-block  text-start p-10 pt-20">
              <Button title="OUR STORY" />
            </div>
          </div>

          <div className="storysecond w-1/2 h-full overflow-hidden">
            <img
              className="w-full h-full object-cover overflow-hidden"
              src="https://the-mono-theme.myshopify.com/cdn/shop/files/img-text-min-min.jpg?v=1663341209&width=823"
              alt=""
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Story;
