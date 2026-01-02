import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "../Utils/Context";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { FiPlus, FiMinus } from "react-icons/fi";
import Button from "./Button";
import { IoLocationSharp } from "react-icons/io5";
import { FaFacebookSquare } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
import { FaPinterest } from "react-icons/fa";
import Card from "./Card";
import { IoIosStarOutline } from "react-icons/io";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";
const CardDetail = ({ loginUser, addincart }) => {
  window.document.title = "Collection Detail - Mono";
  const { carddata } = useContext(UserContext);
  const { id } = useParams();
  const [image, setImage] = useState(carddata[id].image);
  const [imagepop, setImagePop] = useState(carddata[id].image);
  const [bordervalue, setBorderValue] = useState("first");
  const [bordervaluepop, setBorderValuePop] = useState("first");
  const [value, setValue] = useState(1);
  const [alluser, setAllUser] = useState();

  useEffect(() => {
    window.scrollTo(0, 0);
    setImage(carddata[id].image);
    setImagePop(carddata[id].image);
    setBorderValue("first");
    setBorderValuePop("first");
    setValue(1);
  }, [id, carddata]);
  // console.log("login user = ", loginUser);
  // console.log(carddata[id]);
  // useEffect(() => {}, [id]);
  return (
    <div className="relative overflow-x-hidden">
      {/* <Navbar /> */}
      <div className="carddetail h-fit w-full relative bg-[#FBFBFB]">
        <div className="carddetailpart flex items-top w-full">
          <div className="carddetailpart1 w-full h-[150vh]">
            <img src={image} className="h-full w-full object-cover" alt="" />
          </div>

          <div className="carddetailpart2 w-full">
            <div className="header px-10 pt-10 pb-5 flex gap-3">
              <h1 className="text-sm font-['satoshi'] tracking-wider max-sm:w-[20%]">
                <Link to="/">Home</Link>
              </h1>
              <h1 className="opacity-60 py-2 border  border-opacity-60 border-black"></h1>
              <h1 className="text-sm font-['satoshi'] tracking-wider opacity-60  max-sm:w-[100%]">
                <p className="w-full text-wrap">{carddata[id].title}</p>
              </h1>
            </div>

            <div className="title px-10  pb-5 text-3xl font-['satoshi'] tracking-wider font-medium opacity-80">
              {carddata[id].title}
            </div>

            <div className="price px-10 pb-5 text-2xl font-['satoshi'] tracking-wider">
              {carddata[id].price}
            </div>

            <div className="px-10 pb-5 text-md font-['satoshi'] tracking-wider text-green-600">
              Text included.
            </div>

            <div className="star px-10 text-sm flex items-center gap-1 mix-blend-normal">
              <IoIosStarOutline className="text-sm w-5 h-5" />
              <IoIosStarOutline className="text-sm w-5 h-5" />
              <IoIosStarOutline className="text-sm w-5 h-5" />
              <IoIosStarOutline className="text-sm w-5 h-5" />
              <IoIosStarOutline className="text-sm w-5 h-5" />
            </div>

            <div className="size flex items-center gap-7 px-10 pb-5">
              <h1 className="text-md font-semibold tracking-[0.1em]">SIZE</h1>
              <div className="sizer bg-white rounded-full p-3 flex gap-1 pl-6 text-[#936D43]">
                <h2 className="border border-transparent rounded-full px-3 py-1 hover:border hover:border-[#936D43] hover:rounded-full hover:px-3 ">
                  S
                </h2>
                <h2 className="border border-transparent rounded-full px-3 py-1 hover:border hover:border-[#936D43] hover:rounded-full hover:px-3 ">
                  M
                </h2>
                <h2 className="border border-transparent rounded-full px-3 py-1 hover:border hover:border-[#936D43] hover:rounded-full hover:px-3 ">
                  L
                </h2>
                <h2 className="border border-transparent rounded-full px-3 py-1 hover:border hover:border-[#936D43] hover:rounded-full hover:px-3 ">
                  XS
                </h2>
                <h2 className="border border-transparent rounded-full px-3 py-1 hover:border hover:border-[#936D43] hover:rounded-full hover:px-3 ">
                  XL
                </h2>
              </div>
            </div>

            {carddata[id].isbutton && (
              <div className="color flex items-center gap-7 px-5 ">
                <h1 className="text-md font-semibold tracking-[0.1em] uppercase">
                  color
                </h1>
                <h1 className="flex gap-1 pb-2">
                  <h3
                    className={`p-[0.15rem] rounded-full border-${
                      bordervalue === "first" ? "black" : "transparent"
                    } border-[2px] hover:border-[2px] cursor-pointer hover:border-${
                      bordervalue === "first" ? "black" : "transparent"
                    } flex items-center justify-center`}
                    onMouseEnter={() => {
                      setImage(carddata[id].image);
                      setBorderValue("first");
                    }}
                  >
                    <h4
                      className={`${carddata[id].first} rounded-full p-[0.45rem]`}
                    ></h4>
                  </h3>
                  <h3
                    className={`p-[0.15rem] rounded-full border-${
                      bordervalue === "second" ? "black" : "transparent"
                    } border-[2px] hover:border-[2px] cursor-pointer hover:border-${
                      bordervalue === "second" ? "black" : "transparent"
                    } flex items-center justify-center`}
                    onMouseEnter={() => {
                      setImage(carddata[id].isbuttonhover);
                      setBorderValue("second");
                    }}
                  >
                    <h4
                      className={`${carddata[id].second} rounded-full p-[0.45rem]`}
                    ></h4>
                  </h3>
                </h1>
              </div>
            )}

            <hr className="w-[80%] h-[1px] mx-10 bg-zinc-300 my-5" />

            <div className="endcontent flex items-start gap-1 pt-5 px-10 flex-col p-0">
              <h1 className="quantity text-md font-semibold tracking-[0.1em]">
                Quantity
              </h1>

              <div className="quantitybutton flex items-center ">
                <button className="flex items-center px-5 py-2 border border-black gap-5">
                  <FiMinus
                    onClick={() => {
                      if (value === 1) {
                        setValue(value);
                      } else {
                        setValue(value - 1);
                      }
                    }}
                  />

                  <h1 className="px-4 text-xl">{value}</h1>
                  <FiPlus
                    onClick={() => {
                      setValue(value + 1);
                    }}
                  />
                </button>
                <Button title="ADD TO CART" />
              </div>

              <div
                onClick={() => {
                  addincart(carddata[id].id, value);
                }}
                className="shop w-1/2 h-[4em] flex justify-center items-center gap-2  bg-blue-500 text-white "
              >
                <h1 className="text-xl tracking-[0.1em]">By With</h1>
                <div className="shopsvg w-fit h-fit">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-labelledby="shop-pay-logo"
                    viewBox="0 -2 341 81"
                    height="20px"
                    width="85px"
                  >
                    <title id="shop-pay-logo">Shop Pay</title>

                    <path
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                      d="M227.297 0C220.448 0 214.896 5.47237 214.896 12.2229V67.8125C214.896 74.563 220.448 80.0354 227.297 80.0354H328.357C335.206 80.0354 340.758 74.563 340.758 67.8125V12.2229C340.758 5.47237 335.206 0 328.357 0H227.297ZM244.999 55.8917V41.8012H253.993C262.21 41.8012 266.579 37.2604 266.579 30.379C266.579 23.4976 262.21 19.3782 253.993 19.3782H239.205V55.8917H244.999ZM244.999 24.8084H252.663C257.982 24.8084 260.595 26.9617 260.595 30.5663C260.595 34.1708 258.077 36.3242 252.9 36.3242H244.999V24.8084ZM276.795 56.6407C281.212 56.6407 284.109 54.7214 285.439 51.4445C285.819 55.0959 288.052 56.9684 292.896 55.7044L292.944 51.819C290.996 52.0063 290.616 51.3041 290.616 49.2912V39.7415C290.616 34.124 286.864 30.8003 279.93 30.8003C273.09 30.8003 269.148 34.1708 269.148 39.8819H274.468C274.468 37.1668 276.415 35.5284 279.835 35.5284C283.444 35.5284 285.107 37.0732 285.059 39.7415V40.9586L278.932 41.614C272.045 42.3629 268.246 44.9376 268.246 49.4316C268.246 53.1298 270.905 56.6407 276.795 56.6407ZM277.982 52.4276C274.99 52.4276 273.803 50.836 273.803 49.2443C273.803 47.091 276.273 46.1079 281.117 45.5462L284.917 45.1249C284.679 49.2443 281.877 52.4276 277.982 52.4276ZM310.537 57.7174C308.115 63.5221 304.22 65.2541 298.141 65.2541H295.528V60.4793H298.331C301.655 60.4793 303.27 59.4494 305.028 56.5002L294.246 31.5493H300.23L307.925 49.7593L314.764 31.5493H320.606L310.537 57.7174Z"
                      fill="white"
                    ></path>

                    <path
                      d="M29.5136 35.1798C21.5797 33.4835 18.0451 32.8197 18.0451 29.8064C18.0451 26.9722 20.4371 25.5604 25.221 25.5604C29.4282 25.5604 32.5036 27.3726 34.7674 30.9232C34.9382 31.1972 35.2906 31.292 35.5789 31.1445L44.506 26.6983C44.8263 26.5402 44.9438 26.1399 44.7623 25.8343C41.0569 19.5022 34.2121 16.0358 25.1996 16.0358C13.3574 16.0358 6 21.7885 6 30.9338C6 40.648 14.9591 43.1029 22.9038 44.7992C30.8484 46.4955 34.3936 47.1592 34.3936 50.1725C34.3936 53.1858 31.8095 54.6082 26.6518 54.6082C21.8893 54.6082 18.3548 52.4589 16.2191 48.2866C16.059 47.981 15.6852 47.8546 15.3756 48.0127L6.46985 52.364C6.16017 52.5221 6.03203 52.8908 6.19221 53.2069C9.72673 60.2134 16.9773 64.1538 26.6625 64.1538C38.996 64.1538 46.4494 58.496 46.4494 49.0663C46.4494 39.6365 37.4476 36.8972 29.5136 35.2009V35.1798Z"
                      fill="white"
                    ></path>

                    <path
                      d="M77.3525 16.0358C72.291 16.0358 67.8168 17.8059 64.6026 20.9561C64.3997 21.1458 64.0687 21.0088 64.0687 20.7349V0.621625C64.0687 0.273937 63.791 0 63.4387 0H52.2692C51.9168 0 51.6391 0.273937 51.6391 0.621625V63.0476C51.6391 63.3952 51.9168 63.6692 52.2692 63.6692H63.4387C63.791 63.6692 64.0687 63.3952 64.0687 63.0476V35.6644C64.0687 30.3754 68.1798 26.319 73.7219 26.319C79.2639 26.319 83.279 30.2911 83.279 35.6644V63.0476C83.279 63.3952 83.5566 63.6692 83.909 63.6692H95.0785C95.4309 63.6692 95.7085 63.3952 95.7085 63.0476V35.6644C95.7085 24.1591 88.0628 16.0464 77.3525 16.0464V16.0358Z"
                      fill="white"
                    ></path>

                    <path
                      d="M118.389 14.2552C112.324 14.2552 106.622 16.0779 102.542 18.7224C102.265 18.9016 102.169 19.2703 102.34 19.5548L107.262 27.8466C107.444 28.1416 107.828 28.247 108.127 28.0679C111.224 26.2241 114.769 25.2653 118.389 25.2864C128.138 25.2864 135.303 32.0716 135.303 41.0377C135.303 48.6763 129.569 54.3342 122.297 54.3342C116.371 54.3342 112.26 50.9311 112.26 46.1266C112.26 43.3767 113.445 41.122 116.531 39.5311C116.851 39.3625 116.969 38.9727 116.777 38.6671L112.132 30.9126C111.982 30.6598 111.662 30.5439 111.373 30.6492C105.148 32.925 100.78 38.4037 100.78 45.7579C100.78 56.8839 109.761 65.1863 122.287 65.1863C136.916 65.1863 147.434 55.1876 147.434 40.8481C147.434 25.476 135.197 14.2446 118.368 14.2446L118.389 14.2552Z"
                      fill="white"
                    ></path>

                    <path
                      d="M180.098 15.9515C174.449 15.9515 169.409 18.006 165.725 21.6304C165.522 21.8306 165.191 21.6831 165.191 21.4092V17.0473C165.191 16.6996 164.914 16.4256 164.561 16.4256H153.68C153.328 16.4256 153.05 16.6996 153.05 17.0473V79.3784C153.05 79.7261 153.328 80 153.68 80H164.849C165.202 80 165.48 79.7261 165.48 79.3784V58.9385C165.48 58.6645 165.811 58.5276 166.013 58.7067C169.687 62.0782 174.545 64.0485 180.109 64.0485C193.211 64.0485 203.43 53.5862 203.43 39.9947C203.43 26.4032 193.2 15.941 180.109 15.941L180.098 15.9515ZM177.995 53.4914C170.541 53.4914 164.892 47.6439 164.892 39.9104C164.892 32.177 170.53 26.3295 177.995 26.3295C185.459 26.3295 191.086 32.0822 191.086 39.9104C191.086 47.7387 185.533 53.4914 177.984 53.4914H177.995Z"
                      fill="white"
                    ></path>
                  </svg>
                </div>
              </div>
            </div>

            <h1 className="payment tracking-[0.1em] underline text-sm pt-5  pl-[6em]">
              MORE PAYMENT OPTION
            </h1>

            <div className="flex items-center gap-3 pt-5 px-10">
              <div className="rounded-full bg-red-600 max-sm:w-fit animate-ping max-sm:p-1 text-red-600 p-[0.3rem] shadow shadow-red-500"></div>
              <h1 className="font-thin tracking-[0.1em] italic">
                Only 11 piese in stock!
              </h1>
            </div>

            <div className="location flex flex-col gap-3 mt-7 font-['satoshi'] text-md border border-zinc-300 w-fit mx-10">
              <p className="flex px-3 gap-2 pt-3 tracking-wider items-center opacity-90">
                <IoLocationSharp className="locationlogo text-lg" />
                Pickup available at Surat Usually ready in 24 hours
              </p>
              <h1 className="px-10 text-center underline text-xs underline-offset-[0.2rem] pb-3 uppercase tracking-wider">
                View store information
              </h1>
            </div>

            <div className="flex items-center pt-5 px-10 gap-5">
              <h1 className="text-sm uppercase font-semibold font-['satoshi'] ">
                share
              </h1>
              <div className="flex items-center gap-3">
                <FaFacebookSquare />
                <FaTwitter />
                <FaPinterest />
              </div>
            </div>

            <div className="lastcards flex flex-col items-center justify-center pt-5 px-10">
              <p className="text-2xl tracking-wider font-['satoshi'] uppercase pb-5">
                Pairs well with
              </p>
              <div className="w-fit h-full flex gap-5 items-start justify-start">
                <div className="cards w-fit h-[40rem]  flex gap-5 p-1 relative whitespace-nowrap  ">
                  {carddata.map((items, index) =>
                    index < 2 ? (
                      <Card
                        key={index}
                        props={items}
                        index={index}
                        width={1 / 4}
                      />
                    ) : null
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <Footer /> */}
    </div>
  );
};

export default CardDetail;
