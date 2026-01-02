import React from "react";

const Slider = () => {
  return (
    <>
      <div className="slider h-[90%] w-full relative">
        <div className="slidercontent absolute top-1/2 left-[2%] w-[30%] flex flex-col items-start justify-center">
          <h1 className="tracking-widest font-semibold text-white p-3 uppercase">
            GIVE A NEW LOOK TO YOUR COLLETION
          </h1>
          <h1 className="text-white text-4xl tracking-widest p-3 text-nowrap uppercase">
            THE BOLDER. THE BETTER
          </h1>
          <h1 className="tracking-widest font-semibold text-white p-3 text-sm text-nowrap uppercase">
            EXPLORE OUR NEW COLLECTION FOR THIS SEASION ! LOOK DIFFERENT.
          </h1>
          <button className="w-1/2 px-5 py-3 bg-transparent text-white font-semibold border border-white mt-3 m-3 tracking-[0.2em] text-sm hover:bg-white hover:text-black transition-all">
            SHOP NOW
          </button>
        </div>
        <div className="sliderimage w-full h-full">
          <img
            className="h-full w-full"
            src="https://media.istockphoto.com/id/179141504/photo/panoramic-view-of-a-fresh-green-field.webp?a=1&b=1&s=612x612&w=0&k=20&c=y1zqcHBNJWHc_cuEeu4M423TlrRnegNvCzyacit_vVY="
            alt=""
          />
        </div>
      </div>
    </>
  );
};

export default Slider;
