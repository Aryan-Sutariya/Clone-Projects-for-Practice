import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="bg-[#dadada]/10 w-[100%] max-sm:w-[100%] h-[25vh] flex items-center justify-center flex-col max-sm:gap-2 max-sm:h-[15vh] gap-3">
      <h1 className="font-semibold text-xl opacity-65 tracking-wider max-sm:text-md max-sm:text-center">
        Products
      </h1>
      <ul className="flex items-center max-sm:gap-2 max-sm:text-sm gap-3 text-lg font-[satoshi] tracking-widest max-sm:w-[80%]">
        <Link to="/">Home</Link>
        <div className="h-4 bg-zinc-800 w-[1.5px]"></div>
        <Link to="/collection">Collections</Link>
        <div className="h-4 bg-zinc-800 w-[1.5px]"></div>
        <Link className=" opacity-55 hover:cursor-default">Products</Link>
      </ul>
    </div>
  );
};

export default Header;
