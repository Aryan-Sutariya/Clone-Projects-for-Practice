import React, { useContext } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { UserContext } from "../Utils/Context";
import CollectionCard from "./CollectionCard";

const Collection = () => {
  window.document.title = "Collections - Mono";
  const { collection } = useContext(UserContext);
  // console.log("collection only");

  return (
    <div className="overflow-hidden">
      {/* <Navbar /> */}
      <div className="w-full ">
        <h1 className="tracking-widest font-['satoshi'] text-2xl uppercase text-center">
          Shop by collection
        </h1>
        <div className="flex flex-wrap gap-0 gap-y-5 pt-10 w-fit justify-center gap-x-10">
          {collection.map((item, index) => (
            <CollectionCard item={item} key={index} />
          ))}
        </div>
      </div>
      {/* <Footer /> */}
    </div>
  );
};

export default Collection;
