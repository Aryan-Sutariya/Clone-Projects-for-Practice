import React from "react";
import Button from "./Button";

const Product = () => {
  return (
    <>
      <div className="product w-full h-[60em] flex  items-center justify-around gap-4 p-10 relative">
        <div className="productfirst h-full w-1/3 relative">
          <div className="flex items-center flex-col">
            <h1 className="tracking-widest font-semibold text-md pb-4">TOPS</h1>
            <p className="text-center opacity-60 pb-4 px-4">
              Something is exhilarating about a smart fitting top when it comes
              to casual dressing. The
            </p>
          </div>

          <div className="productfirstimg w-full h-[90%] relative">
            <img
              className="w-full h-full object-cover"
              src="https://the-mono-theme.myshopify.com/cdn/shop/products/ek-katha-7th-march-20214237-485152_l_1198x1800_dcb168ec-11e5-4b7e-ac5c-d6c11ee24c4d_493x.jpg?v=1663589565"
              alt=""
            />
          </div>
        </div>

        <div className="productmiddle h-full w-1/3">
          <div className="flex items-center flex-col">
            <div className="productfirstimg w-full h-[90%] relative">
              <img
                className="w-full h-full object-cover"
                src="https://the-mono-theme.myshopify.com/cdn/shop/collections/114746-871736_l_1041x1360_c16a1eac-5f04-46de-83d4-6d30cd2cccb2_600x.webp?v=1663336748"
                alt=""
              />
            </div>
            <h1 className="tracking-widest font-semibold text-md pb-4 pt-4 font-Montserrat">
              DRESSES
            </h1>
            <p className="text-center opacity-60 pb-4 px-4">
              It is a long established fact that a reader will be distracted by
              the readable
            </p>
          </div>
        </div>

        <div className="productfirst h-full w-1/3  relative">
          <div className="flex items-center flex-col ">
            <h1 className="tracking-widest font-semibold text-md pb-4">
              JACKETS COATS
            </h1>
            <p className="text-center opacity-60 pb-4 px-4">
              Collection description will be show here.
            </p>
          </div>

          <div className="productfirstimg w-full h-[90%] relative">
            <img
              className="w-full h-full object-cover"
              src="https://the-mono-theme.myshopify.com/cdn/shop/collections/ek-katha-7th-march-20214554-669525_l_1199x1800_7a3c6428-52de-4a3c-a38e-6b50d1fd77e8_600x.webp?v=1663581404"
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="productbutton w-full">
        <Button title="VIEW ALL" />
      </div>
    </>
  );
};

export default Product;
