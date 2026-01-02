import React from "react";
import Button from "./Button";
const SecondBrand = () => {
  return (
    <>
      <div className="secondbrand flex flex-col items-center ">
        <p className="tracking-[0.2em] text-2xl text-wrap p-5 ">
          TALK ABOUT YOUR BRAND
        </p>
        <div className="secondbrandcontent w-1/2 flex items-center justify-center flex-col gap-10 text-center">
          <h1 className="tracking-[0.1em] text-md ">
            Ekkatha clothing is selling premium cloths for the occasion, seasons
            and many more... they have a team of the fashion designers for the
            design cloths as per order.
          </h1>
          <h1 className="tracking-[0.1em] text-md  pb-20 text-wrap">
            Wear your dream and live in the curation to conserve your D-Day
            memory forever! We sell quality product offerings by constantly
            evolving using innovation and design.
          </h1>
        </div>
        <div className="w-full">
          <Button title="EXPLORE PRODUCTS" />
        </div>
      </div>
    </>
  );
};

export default SecondBrand;
