import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { FiPlus, FiMinus } from "react-icons/fi";
import Button from "./Button";
import { FaFacebookSquare } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
import { FaPinterest } from "react-icons/fa";
import { UserContext } from "../Utils/Context";
import { RxCross1 } from "react-icons/rx";
import { IoIosStarOutline } from "react-icons/io";

const Card = ({ index, width }) => {
  // console.log(index);
  const { carddata } = useContext(UserContext);
  const [value, setValue] = useState(1);

  const [image, setImage] = useState(carddata[index].image);
  const [imagepop, setImagePop] = useState(carddata[index].image);
  const [bordervalue, setBorderValue] = useState("first");
  const [bordervaluepop, setBorderValuePop] = useState("first");
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <div className={`card w-${width} shrink-0 relative`}>
      <div className={`cardimage w-full h-[80%] overflow-hidden`}>
        <Link to={`/collection/${index}`} key={index}>
          <img
            className={`w-full h-full object-cover duration-[0.3s] ease-in hover:scale-105`}
            src={image}
            onMouseEnter={() => setImage(carddata[index].hoverimage)}
            onMouseLeave={() =>
              setImage(
                bordervalue === "first"
                  ? carddata[index].image
                  : carddata[index].isbuttonhover
              )
            }
            alt=""
          />
        </Link>
        <div
          onClick={() => setIsPopupOpen(true)}
          onMouseEnter={() => {
            setImage(carddata[index].hoverimage);
            // setIsPopupOpen(true);
          }}
        >
          <button className="cardbutton absolute left-[30%] bottom-[20%] flex items-center bg-white text-center text-[#936D43] rounded-full px-4 py-2 uppercase text-xs tracking-[0.1rem] ">
            Quick View
          </button>
        </div>
      </div>

      <div className="cardbuttons py-3 pb-0 ">
        {carddata[index].isbutton === true && (
          <div className="flex gap-1 pb-2">
            <h1
              className={`h1button p-[0.15rem] rounded-full border-${
                bordervalue === "first" ? "black" : "transparent"
              } border-[2px] hover:border-[2px] cursor-pointer hover:border-${
                bordervalue === "first" ? "black" : "transparent"
              } flex items-center justify-center`}
              onMouseEnter={() => {
                setImage(carddata[index].image);
                setBorderValue("first");
              }}
            >
              <p
                className={`${carddata[index].first} rounded-full p-[0.45rem]`}
              ></p>
            </h1>
            <h1
              className={`h1button p-[0.15rem] rounded-full border-${
                bordervalue === "second" ? "black" : "transparent"
              } border-[2px] hover:border-[2px] cursor-pointer hover:border-${
                bordervalue === "second" ? "black" : "transparent"
              } flex items-center justify-center`}
              onMouseEnter={() => {
                setImage(carddata[index].isbuttonhover);
                setBorderValue("second");
              }}
            >
              <p
                className={`${carddata[index].second} rounded-full p-[0.45rem]`}
              ></p>
            </h1>
          </div>
        )}

        <h1 className="title font-semibold text-md pb-2">
          {carddata[index].title}
        </h1>
        <h1 className="price tracking-[0.1em] text-sm ">
          {carddata[index].price}
        </h1>
      </div>

      {isPopupOpen && (
        <div className="popup fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          {/* <div className="bg-white p-5 rounded-lg shadow-lg relative"> */}
          <div className="relative w-[68%] h-[87%] flex items-center justify-center bg-white">
            <div className="w-[50%] h-full">
              <img
                className="h-full w-full object-cover"
                src={imagepop}
                alt=""
              />
            </div>
            <div className="w-[50%] h-fit flex m-auto">
              <div className="w-full">
                <div className="px-5  pb-5 text-3xl font-['satoshi'] tracking-wider font-medium opacity-80">
                  {carddata[index].title}
                </div>

                <div className="px-5 pb-5 text-2xl font-['satoshi'] tracking-wider">
                  {carddata[index].price}
                </div>

                <div className="px-5 pb-5 text-md font-['satoshi'] tracking-wider text-green-600">
                  Text included.
                </div>

                <div className="star px-10 text-sm flex items-center gap-1 mix-blend-normal">
                  <IoIosStarOutline className="text-sm w-5 h-5" />
                  <IoIosStarOutline className="text-sm w-5 h-5" />
                  <IoIosStarOutline className="text-sm w-5 h-5" />
                  <IoIosStarOutline className="text-sm w-5 h-5" />
                  <IoIosStarOutline className="text-sm w-5 h-5" />
                </div>

                <div className="flex items-center gap-7 px-5 pb-5">
                  <h1 className="text-md font-semibold tracking-[0.1em]">
                    SIZE
                  </h1>
                  <div className="bg-white rounded-full p-3 flex gap-1 pl-6 text-[#936D43]">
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

                {carddata[index].isbutton && (
                  <div className="flex items-center gap-7 px-5 ">
                    <h1 className="text-md font-semibold tracking-[0.1em] uppercase">
                      color
                    </h1>
                    <h1 className="flex gap-1 pb-2">
                      <h3
                        className={`p-[0.15rem] rounded-full border-${
                          bordervaluepop === "first" ? "black" : "transparent"
                        } border-[2px] hover:border-[2px] cursor-pointer hover:border-${
                          bordervaluepop === "first" ? "black" : "transparent"
                        } flex items-center justify-center`}
                        onMouseEnter={() => {
                          setImagePop(carddata[index].image);
                          setBorderValuePop("first");
                        }}
                      >
                        <h4
                          className={`${carddata[index].first} rounded-full p-[0.45rem]`}
                        ></h4>
                      </h3>
                      <h3
                        className={`p-[0.15rem] rounded-full border-${
                          bordervaluepop === "second" ? "black" : "transparent"
                        } border-[2px] hover:border-[2px] cursor-pointer hover:border-${
                          bordervaluepop === "second" ? "black" : "transparent"
                        } flex items-center justify-center`}
                        onMouseEnter={() => {
                          setImagePop(carddata[index].isbuttonhover);
                          setBorderValuePop("second");
                        }}
                      >
                        <h4
                          className={`${carddata[index].second} rounded-full p-[0.45rem]`}
                        ></h4>
                      </h3>
                    </h1>
                  </div>
                )}

                <hr className="w-[80%] h-[1px] mx-10 bg-zinc-300 my-5" />

                <div className="flex items-start gap-1 pt-5 px-5 flex-col p-0">
                  <h1 className="text-md font-semibold tracking-[0.1em]">
                    Quantity
                  </h1>

                  <div className="flex items-center ">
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
                </div>

                <div className="flex items-center gap-3 pt-5 px-5">
                  <div className="rounded-full bg-red-600 h-2 w-2 shadow shadow-red-500 animate-ping"></div>
                  <h1 className="font-thin tracking-[0.1em] italic">
                    Only 11 piese in stock!
                  </h1>
                </div>

                <h1 className="uppercase tracking-[0.1em] underline text-sm pt-5  pl-[6em] text-[#936D43] underline-offset-4">
                  <Link to={`/collection/${index}`}>VIEW Full details </Link>
                </h1>

                <div className="flex items-center pt-5 px-5 gap-5">
                  <h1 className="text-sm uppercase font-semibold font-['satoshi'] ">
                    share
                  </h1>
                  <div className="flex items-center gap-3">
                    <FaFacebookSquare />
                    <FaTwitter />
                    <FaPinterest />
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsPopupOpen(false)}
                className="absolute top-[2%] right-[1%] text-xl font-bold"
              >
                <RxCross1 className="text-2xl" />
              </button>
            </div>
          </div>
          {/* </div> */}
        </div>
      )}
    </div>
  );
};

export default Card;
