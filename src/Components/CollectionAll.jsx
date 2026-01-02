import React, { useContext, useEffect, useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { UserContext } from "../Utils/Context";
import CollectionCard from "./CollectionCard";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Cards from "./Cards";
import Card from "./Card";
import { RiMenuUnfold3Line } from "react-icons/ri";
import { RiMenuUnfold4Line } from "react-icons/ri";
import { RiMenuFold3Line } from "react-icons/ri";
const CollectionAll = () => {
  window.document.title = "Collections - Mono";
  const { collection } = useContext(UserContext);
  const { carddata } = useContext(UserContext);
  const [menu, setMenu] = useState(true);
  const [open, setOpen] = useState(true);

  // console.log(collection);
  // console.log(open);
  // useEffect{()=>{},[]}
  useEffect(() => {}, [open]);

  return (
    <div className="collectionall">
      {/* <Navbar /> */}
      <Header />
      <div className="flex max-sm:w-100%">
        <div className="w-[20%] h-full max-sm:w-[70%] max-sm:absolute max-sm:z-20">
          <div className="sm:hidden sticky top-[10vh]">
            {open ? (
              <RiMenuUnfold3Line
                onClick={() => setOpen(!open)}
                className={`${
                  open ? "openlogo" : "closelogo"
                } w-7 h-7  bg-white absolute z-50`}
              />
            ) : (
              <RiMenuFold3Line
                onClick={() => setOpen(!open)}
                className={`${
                  open ? "openlogo" : "closelogo"
                }  bg-white opacity-50 w-7 h-7 absolute z-40`}
              />
            )}
          </div>
          <Sidebar onClick={() => setOpen(!open)} props={open ? true : false} />
        </div>
        <div className="w-[80%] h-full  max-sm:w-full min-h-fit">
          {/* <h1 className="tracking-widest font-['satoshi'] text-2xl uppercase text-center">
            Shop by collection
          </h1> */}
          <div className="w-full overflow-x-hidden  ">
            <div
              className="cards w-[100%] h-full p-10 max-sm:p-0 
              flex flex-wrap gap-5 items-start justify-center max-sm:gap-4"
            >
              {carddata.map((items, index) => (
                <div
                  className="w-[32%] max-sm:w-[200rem] h-full  max-sm:mb-5 max-sm:gap-10 max-sm:flex max-sm:items-center max-sm:justify-center"
                >
                  <Card key={index} index={index} width={1 / 6} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* <Footer /> */}
    </div>
  );
};

export default CollectionAll;
