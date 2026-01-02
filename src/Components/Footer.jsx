import React, { useState } from "react";
import Footertop from "./Footertop";
import { IoIosArrowDown } from "react-icons/io";
import { TbHeart, TbStackPop } from "react-icons/tb";

const Footer = () => {
  const [country, setCountry] = useState(false);
  const [language, setLanguage] = useState(false);
  const [countryvalue, setCountryValue] = useState("India (INR \u20B9)");
  const [languagevalue, setLanguageValue] = useState("English");

  const data = [
    {
      compo: "../Cart.png",
      title: "Free international shipping",
      subtitle: "On all orders over $100.00",
    },
    {
      compo: "../Refresh.png",
      title: "45 days return",
      subtitle: "Money back guarantee",
    },
    {
      compo: "../Lock.png",
      title: "Secure checkout",
      subtitle: "100% secured checkout process",
    },
  ];
  return (
    <div className="footer h-[90vh] w-full bg-red-000 flex flex-col relative ">
      <div className="footertop w-full h-[40%] flex gap-10 px-20">
        {data.map((item, index) => (
          <Footertop key={index} props={item} />
        ))}
      </div>

      <div className="footermiddle w-full h-[50%] px-[3rem] flex min-h-fit">
        <div className="footerfirst flex flex-col items-start justify-start w-2/5 gap-5 pt-[4rem]">
          <img
            className="h-[13%] w-[35%]"
            src="https://the-mono-theme.myshopify.com/cdn/shop/files/Logo_3_145x_47b2ed8f-3216-4159-b4f5-890c12320a85.png?v=1671284206&width=218"
            alt=""
          />
          <h1 className="flex flex-wrap w-1/2">
            We sell quality product offerings by constantly evolving using
            innovation and design.
          </h1>
          <div className="flex h-[1.5rem] w-[1.5rem] gap-4">
            <img src="../Twitter.png" alt="" />
            <img src="../Facebook.png" alt="" />
            <img src="../Instagram.png" alt="" />
            <img src="../Pintrest.png" alt="" />
          </div>
        </div>

        <div className="footercontent w-1/5 uppercase pt-[4rem]">
          <p className="text-sm tracking-[0.1rem] font-medium"> About us</p>
          <div className="footercontentlink flex flex-col items-start gap-3 text-sm pt-7 opacity-80">
            <h1>About US</h1>
            <h1>faQ</h1>
            <h1>CONTACT</h1>
            <h1>BLOG</h1>
          </div>
        </div>

        <div className="footercontent w-1/5 uppercase pt-[4rem]">
          <p className="text-sm tracking-[0.1rem] font-medium"> Quick buy</p>
          <div className="flex flex-col items-start gap-3 text-sm pt-7 opacity-80">
            <h1>Dresses</h1>
            <h1>Bottoms</h1>
            <h1>Tops</h1>
            <h1>Jacket coats</h1>
          </div>
        </div>

        <div className="footercontent w-1/5 uppercase pt-[4rem]">
          <p className="text-sm tracking-[0.1rem] font-medium">new arrivals</p>
          <div className="flex flex-col items-start gap-3 text-sm pt-7 opacity-80">
            <h1>Crop Pants</h1>
            <h1>Cross Yoke Dress</h1>
            <h1>Maxi Skirt</h1>
            <h1>Mustard Yellow Cape</h1>
          </div>
        </div>

        <div className="footercontent w-1/5 uppercase pt-[4rem]">
          <p className="text-sm tracking-[0.1rem] font-medium">
            Subscribe to our emails
          </p>
          <div className="flex flex-col items-start gap-3 text-sm pt-7">
            <h1 className="tracking-wider normal-case text-[15px] leading-[2rem] opacity-80">
              Share contact information, store details, and brand content with
              your customers.
            </h1>
            <input
              type="email"
              placeholder="Email"
              className="px-5 py-3 w-full tracking-wide font-medium border-2 border-[#936D43] mb-3"
            />
            <div className="flex w-full justify-center">
              <button className="uppercase px-10 py-3 bg-transparent text-[#936D43] font-semibold border border-[#936D43]  tracking-[0.2em] text-sm hover:bg-white hover:text-black transition-all text-nowrap w-full">
                SUBMIT
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="footerend w-full h-[10%] flex items-center justify-between px-[4rem]">
        <div className={`footerend1 flex gap-5`}>
          <div
            className="countryvalue flex items-center gap-2 cursor-pointer border border-black w-fit p-2"
            onClick={() => (
              setLanguage(false),
              country == false ? setCountry(true) : setCountry(false)
            )}
          >
            {countryvalue}
            <IoIosArrowDown />
          </div>
          {country && (
            <div
              // onMouseEnter={setCountry(true)}
              className="country absolute left-[4rem] bottom-[4rem] text-md text-opacity-60  bg-white border border-black h-[10rem] overflow-y-scroll w-[14%] flex items-start   px-3 gap-1 flex-col"
              onMouseLeave={() => setCountry(false)}
            >
              <h1
                onClick={() => setCountryValue("Canada(CAD \u0024)")}
                className="pt-4 opacity-60 hover:opacity-100 cursor-pointer"
              >
                Canada (CAD &#36;)
              </h1>
              <h1
                onClick={() => setCountryValue("Germany(EUR \u20AC)")}
                className="opacity-60 hover:opacity-100 cursor-pointer"
              >
                Germany (EUR &euro;)
              </h1>
              <h1
                onClick={() => setCountryValue("India (INR \u20B9)")}
                className="opacity-60 hover:opacity-100 cursor-pointer "
              >
                India (INR &#8377;)
              </h1>
              <h1
                onClick={() => setCountryValue("Japan (JPY \u00A5)")}
                className="opacity-60 hover:opacity-100 cursor-pointer"
              >
                Japan (JPY &#xa5;)
              </h1>
              <h1
                onClick={() => setCountryValue("Jordan (USD \u0024)")}
                className="opacity-60 hover:opacity-100 cursor-pointer"
              >
                Jordan (USD &#36;)
              </h1>
              <h1
                onClick={() => setCountryValue("Mexico (USD \u0024)")}
                className="opacity-60 hover:opacity-100 cursor-pointer"
              >
                Mexico (USD &#36;)
              </h1>
              <h1
                onClick={() => setCountryValue("Russia (USD \u0024)")}
                className="opacity-60 hover:opacity-100 cursor-pointer"
              >
                Russia (USD &#36;)
              </h1>
              <h1
                onClick={() => setCountryValue("United kingdom (GBP \u00A3)")}
                className="opacity-60 hover:opacity-100 cursor-pointer"
              >
                United kingdom (GBP &#163;)
              </h1>
              <h1
                onClick={() => setCountryValue("United State (USD \u0024)")}
                className="pb-3 opacity-60 hover:opacity-100 cursor-pointer"
              >
                United State (USD &#36;)
              </h1>
            </div>
          )}

          <div
            onClick={() => (
              setCountry(false),
              language == false ? setLanguage(true) : setLanguage(false)
            )}
            className="languagevalue flex items-center gap-3 border border-black w-fit p-2 cursor-pointer"
          >
            <p>{languagevalue}</p>
            <IoIosArrowDown />
          </div>
          {language && (
            <div
              className="language absolute left-[13.3rem] bottom-[4rem] text-md text-opacity-60 bg-white border border-black h-[8.5rem]  w-[7%] flex items-start   px-3 gap-1 flex-col"
              onMouseLeave={() => setLanguage(false)}
            >
              <h1
                onClick={() => setLanguageValue("English")}
                className="pt-4 opacity-60 hover:opacity-100 cursor-pointer"
              >
                English
              </h1>
              <h1
                onClick={() => setLanguageValue("Русский")}
                className="opacity-60 hover:opacity-100 cursor-pointer"
              >
                Русский
              </h1>
              <h1
                onClick={() => setLanguageValue("IEspañol")}
                className="opacity-60 hover:opacity-100 cursor-pointer "
              >
                Español
              </h1>
              <h1
                onClick={() => setLanguageValue("Français")}
                className="opacity-60 hover:opacity-100 cursor-pointer "
              >
                Français
              </h1>
            </div>
          )}
        </div>

        <div className="footerend2 text-sm opacity-70 tracking-widest">
          © 2025, The Mono Theme | Powered by Shopify
        </div>

        <div className="footerend3 w-fit flex items-center bg-blue-600 gap-2 p-2 rounded-full text-white">
          <TbHeart className="hart" />
          <h1 className="font-semibold">Follow on shop</h1>
        </div>
      </div>
    </div>
  );
};

export default Footer;
