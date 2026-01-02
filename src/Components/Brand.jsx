import React, { useState } from "react";
import { FiPlus } from "react-icons/fi";
import { FaCirclePlus } from "react-icons/fa6";
const Brand = () => {
  const [popup, setPopup] = useState(false);
  return (
    <>
      <div className="brand w-full flex items-center justify-end gap-[5em] relative">
        <div className="brandfirst h-full relative ">
          <img
            className="w-200 h-3/2 object-cover"
            src="https://the-mono-theme.myshopify.com/cdn/shop/files/look-book-min_1c5d3925-d90c-47e6-9acd-6a636098695d.jpg?v=1663245736&width=493"
            alt=""
          />
          <div
            className="brandfirstplus  absolute top-10 right-7 rounded-full bg-black p-3 z-20"
            onClick={() => setPopup(!popup)}
          >
            <FiPlus className={`text-3xl text-white ${popup && "rotate-45"}`} />
          </div>

          {popup && (
            <div className="brandpopup absolute top-8 left-5 bg-white w-[92%] m-auto flex flex-col">
              <h1 className="brandpopuptitle p-10 uppercase tracking-[0.2rem] font-['satoshi'] text-start">
                Shop the look
              </h1>

              <div className="brandpopupcontent flex items-center px-10 py-5 justify-center border-2 border-l-0 border-r-0 border-b-0">
                <div className="brandpopupimage h-[30%] w-[30%]">
                  <img
                    className="w-full h-full object-cover"
                    src="https://the-mono-theme.myshopify.com/cdn/shop/products/19a-615231_l_300x.jpg?v=1663338066"
                    alt=""
                  />
                </div>
                <h1 className="pl-5 w-[80%]">
                  Quilted Beige Wide Pants Cotton
                </h1>
                <h2 className="whitespace-nowrap">Rs. 10,600</h2>
              </div>

              <div className="brandpopupcontent flex items-center px-10 py-5 justify-center border-2 border-l-0 border-r-0 border-b-0">
                <div className="brandpopupimage h-[30%] w-[30%]">
                  <img
                    className="w-full h-full object-cover"
                    src="https://the-mono-theme.myshopify.com/cdn/shop/products/ek-katha-28-10-202124655-183291_l_300x.jpg?v=1663393681"
                    alt=""
                  />
                </div>
                <h1 className="pl-5 w-[80%]">Ruffled Bustier in Cotton</h1>
                <h2 className="whitespace-nowrap">Rs. 3,400</h2>
              </div>

              <div className="brandpopupcontent flex items-center px-10 py-5 justify-center border-2 border-l-0 border-r-0">
                <div className="brandpopupimage h-[30%] w-[30%]">
                  <img
                    className="w-full h-full object-cover"
                    src="https://the-mono-theme.myshopify.com/cdn/shop/products/ek-katha-28-10-202124655-183291_l_300x.jpg?v=1663393681"
                    alt=""
                  />
                </div>
                <h1 className="pl-5 w-[80%]">Ruffled Bustier in Cotton</h1>
                <h2 className="whitespace-nowrap">Rs. 3,400</h2>
              </div>
            </div>
          )}
        </div>

        <div className="brandsecond p-10 pb-0">
          <div className="brandsecondcontent p-3 pt-0">
            <h1 className="tracking-[0.2em] text-3xl">HANDLING</h1>
            <p className="tracking-[0.2em] text-md text-nowrap pt-3 pb-3">
              You can this for display some useful content about your brand and
              product.
            </p>
          </div>
          <div className="w-full h-[35em] ">
            <img
              className="w-full h-full "
              src="https://the-mono-theme.myshopify.com/cdn/shop/files/look-book02-min.jpg?v=1663246293&width=823"
              alt=""
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Brand;
